/* Graphwalk exercise types. Each type has render(el, ex, ctx) -> handle and check(ex, answer) -> {ok, msg}.
   handle: {ready(), answer(), lock(), reveal()}. ctx: {onChange(), submit()}. Messages are Markdown. */
window.GW = window.GW || {};
{
  const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const fill = (tpl, item) => String(tpl).split('{item}').join(item);
  const showItem = (k, isEdge) => '$' + (isEdge ? GW.edgeLabel(k) : k) + '$';

  // Figures that sit above the answer area (view only).
  // When every figure is marked small: true, they share a row (four across on a laptop, two on a phone).
  // opts.draw (the teaching cards): the figures draw themselves, with buttons below them to pause, to change the speed,
  // and to skip or see it again.
  // A figure with draw: false stays still.
  GW.figures = function (el, list, opts = {}) {
    const wrap = h('div', 'figs' + (list.length && list.every(f => f.small) ? ' small' : ''));
    const row = h('div', 'gstatus again', '<span aria-live="polite"></span>'), text = row.firstChild, shows = [];
    const link = t => { const b = h('button', 'btn link', t); b.type = 'button'; return b; };
    const hold = link('Pause'), pacer = link(''), again = link('Draw it again');
    // The figures' own clock, in ms: it runs at the chosen speed, and stands still when paused.
    let speed = savedSpeed(), paused = false, at = 0, from = performance.now();
    const now = () => at + (paused ? 0 : (performance.now() - from) * SPEEDS[speed][1]);
    const set = (p, s) => {
      at = now(); from = performance.now(); paused = p; speed = s;
      hold.textContent = p ? 'Continue' : 'Pause';
      pacer.textContent = 'Speed: ' + SPEEDS[s][0];
    };
    set(false, speed);
    hold.style.visibility = 'hidden';
    const gap = Math.min(600, 1800 / list.length);
    let last = -Infinity;
    const how = opts.draw && {
      // Figures that start together go one after another, so that a second drawing reads as the next step.
      slot: () => { last = Math.max(now(), last + gap); return last; },
      now,
      go: () => set(false, speed),
      say: s => { text.className = 'say'; text.innerHTML = GW.mi(s); },
      moving: () => {
        const busy = shows.some(s => s.busy());
        again.textContent = busy ? 'Skip' : 'Draw it again';
        hold.style.visibility = busy ? '' : 'hidden';      // keeps its place, so the other buttons do not move
      }
    };
    list.forEach(f => {
      const cell = h('div');
      const box = h('div', 'fig');
      cell.appendChild(box);
      if (f.caption) cell.appendChild(h('div', 'cap', GW.mi(f.caption)));
      wrap.appendChild(cell);
      const moves = how && f.draw !== false;
      if (f.board) {
        box.className = 'boardwrap';
        const Q = f.board.queens, b = GW.board(box, f.board.n, Q);
        if (moves) shows.push(inSteps(box, Q.length, 700, k => b.paint(Q.slice(0, k)), how));
      } else if (f.net) {
        box.className = 'netwrap';
        const faces = [...GW.cubeNet(box, f.net, f.alt).children];
        if (moves) shows.push(inSteps(box, faces.length, 180, k => faces.forEach((x, j) => { x.style.visibility = j < k ? '' : 'hidden'; }), how));
      } else if (f.dist) distView(cell, box, f, moves && how);
      else if (moves) shows.push(drawn(box, f, how));
      else GW.graph(box, f.graph, {mode: 'view', small: !!f.small, label: f.alt || 'Graph drawing'});
    });
    el.appendChild(wrap);
    if (shows.length && !calm()) {
      hold.addEventListener('click', () => set(!paused, speed));
      pacer.addEventListener('click', () => { set(paused, (speed + 1) % SPEEDS.length); try { localStorage.setItem(SPEED, speed); } catch (e) { /* not saved */ } });
      again.addEventListener('click', () => { const skip = shows.some(s => s.busy()); last = -Infinity; shows.forEach(s => skip ? s.finish() : s.play()); });
      const ctl = h('div', 'ctl');
      ctl.append(hold, pacer, again);
      row.appendChild(ctl);
    }
    if (shows.length && (!calm() || text.className)) el.appendChild(row);
    return wrap;
  };

  const SPEED = 'graphwalk.speed', SPEEDS = [['normal', 1], ['slow', 0.5], ['slower', 0.25]];
  const savedSpeed = () => { try { const i = +localStorage.getItem(SPEED); return SPEEDS[i] ? i : 0; } catch (e) { return 0; } };
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Times in ms. vAll, eAll, markAll, tripAll: the most that all vertices, edges, marks or steps of one figure take together.
  const DRAW = {wait: 300, v: 220, vAll: 1300, e: 420, eAll: 3200, mark: 400, markAll: 2600, rest: 450, step: 700, tripAll: 6500, speed: 0.4};
  const pace = (n, each, all) => n ? Math.min(each, all / n) : 0;

  /* One drawing in time. paint(t) shows it as it is t ms after its start, and returns true while something still moves.
     watch() starts it when it comes into view; with reduced motion it is complete at once. */
  function timeline(box, paint, how) {
    let t0 = null, raf = 0, busy = false;      // t0: when it started (null: not yet, -Infinity: shown complete)
    const T = {
      t: () => t0 == null ? 0 : how.now() - t0,
      busy: () => busy,
      run() {
        cancelAnimationFrame(raf);
        const tick = () => {
          const more = paint(T.t()) && box.isConnected;
          if (more !== busy) { busy = more; how.moving(); }
          if (more) raf = requestAnimationFrame(tick);
        };
        tick();
      },
      play() { how.go(); t0 = calm() ? -Infinity : how.slot(); T.run(); },
      finish() { how.go(); t0 = -Infinity; T.run(); },
      watch(start) {
        if (calm()) { start(); return; }
        const seen = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { seen.disconnect(); if (t0 == null) start(); } }, {threshold: 0.4});
        seen.observe(box);
      }
    };
    return T;
  }

  // A figure made of n parts that appear one after another: show(k) shows the first k of them.
  function inSteps(box, n, each, show, how) {
    let last = -1;
    const T = timeline(box, t => {
      const k = Math.max(0, Math.min(n, Math.floor((t - DRAW.wait) / each) + 1));
      if (k !== last) show(last = k);
      return k < n;
    }, how);
    show(last = 0);
    T.watch(T.play);
    return T;
  }

  /* A graph that draws itself the way a teacher does on a board: the vertices one at a time, then the edges one at a time
     (with their weights; degrees count up), then its marks: edge classes, vertex colors and highlighted edges, in that order.
     f.walker {at, path}: then the walker stands on `at` and walks along `path`, lighting up the edges it uses. Parallel edges
     are used one after another. With stuck: true it shakes its head at the end.
     f.walker {at}: the student taps a vertex and the walker steps there, if an edge (or an arc, in its direction) leads there.
     Give onDraw to GW.graph, then call watch(). */
  function sketch(box, f, how) {
    const {graph: spec, walker: w} = f, tapping = !!w && !w.path;
    let parts = null;    // what the figure is made of, read from the svg after each time it is drawn
    let trip = null;     // the walker's last trip: {path, keys: the edges used, clock: ms since it set out, no: the vertex it could not step to, stuck}
    const part = (t, from, len) => Math.max(0, Math.min(1, (t - from) / len));
    const dress = (el, cls) => { if (el.getAttribute('class') !== cls) el.setAttribute('class', cls); };
    const T = timeline(box, paint, how);

    function onDraw(svg, P, VR, links) {
      const E = links.map(l => ({...l, labels: [], mark: -1})), edge = Object.fromEntries(E.map(e => [e.k, e])), V = [], D = [];
      for (const el of svg.children) {
        if (el.dataset.e != null) { if (el.matches('.e')) edge[el.dataset.e].line = el; else edge[el.dataset.e].labels.push(el); }
        else if (el.matches('.v')) V.push({id: String(spec.vertices[V.length].id), els: [el], mark: -1});
        else if (el.matches('.dg')) D.push(el);
        else if (V.length) V[V.length - 1].els.push(el);      // the vertex's letter, name, color number and tap area
      }
      E.forEach(e => { e.full = e.line.getAttribute('class'); e.plain = e.full.replace(/ (sel|p\d)\b/g, ''); });
      V.forEach(v => { v.full = v.els[0].getAttribute('class'); v.plain = v.full.replace(/ c\d\b/g, ''); });
      const marks = [], cls = e => (/ p(\d)\b/.exec(e.full) || [])[1];
      [...new Set(E.map(cls).filter(Boolean))].sort().forEach(c => marks.push(E.filter(e => cls(e) === c)));
      Object.keys(spec.colors || {}).forEach(id => marks.push(V.filter(v => v.id === id)));
      (spec.highlight || []).forEach(x => { const k = spec.directed ? GW.arcKey(x) : GW.edgeKey(x); marks.push(E.filter(e => e.k === k)); });
      marks.forEach((xs, i) => xs.forEach(x => { x.mark = i; }));
      if (w) svg.insertAdjacentHTML('beforeend', GW.walkerSvg(GW.walkerSize(VR)));
      const tv = pace(V.length, DRAW.v, DRAW.vAll), te = pace(E.length, DRAW.e, DRAW.eAll), tm = pace(marks.length, DRAW.mark, DRAW.markAll);
      const t1 = DRAW.wait, t2 = t1 + V.length * tv, t3 = t2 + E.length * te + (marks.length ? 250 : 0);
      parts = {V, E, D, P, VR, man: svg.querySelector('.walker'), tv, te, tm, t1, t2, t3, end: t3 + marks.length * tm};
      paint(T.t());
    }

    // The edges a walk along `path` uses, as keys: between two vertices, the first edge not used yet.
    function route(path) {
      const keys = [];
      path.slice(1).forEach((b, i) => {
        const a = path[i], es = parts.E.filter(e => (e.a === a && e.b === b) || (!spec.directed && e.a === b && e.b === a));
        if (es.length) keys.push((es.find(e => !keys.includes(e.k)) || es[0]).k);
      });
      return keys;
    }

    // Where the walker is t ms into its trip, and the edges it has used. It steps down from a vertex onto the edge, and up onto the next.
    function walk(t) {
      const {P, VR, E} = parts, {path, keys} = trip, n = path.length - 1, lit = new Set();
      for (let i = 0; i < n && t >= 0; i++) {
        const [a, b] = [P(path[i]), P(path[i + 1])], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
        const dur = Math.min(DRAW.tripAll / n, Math.max(DRAW.step, len / DRAW.speed));
        lit.add(keys[i]);
        if (t < dur) {
          const p = t / dur, q = 1 - p, up = Math.max(0, 1 - Math.min(p, q) * len / (1.5 * VR));
          const bend = / Q ([-\d.]+) ([-\d.]+)/.exec(E.find(e => e.k === keys[i]).line.getAttribute('d'));
          const at = j => bend ? q * q * a[j] + 2 * p * q * bend[j + 1] + p * p * b[j] : q * a[j] + p * b[j];
          return {x: at(0), y: at(1) - VR * up * (2 - up), sw: 4 * Math.sin(p * len / 7), busy: true, lit};
        }
        t -= dur;
      }
      const [x, y] = P(path[t < 0 ? 0 : n]), shake = (trip.no || trip.stuck) && t >= 0 && t < 480;
      return {x: x + (shake ? 4 * Math.sin(t / 480 * 6 * Math.PI) : 0), y: y - VR, sw: 0, busy: t < 0 || !!shake, lit};
    }

    function paint(t) {
      const {V, E, D, VR, man, tv, te, tm, t1, t2, t3, end} = parts, marked = x => x.mark < 0 || t >= t3 + x.mark * tm;
      const on = man ? part(t, end, 200) : 0, go = man && trip ? walk(trip.clock()) : null;
      V.forEach((v, i) => {
        const p = part(t, t1 + i * tv, tv), [dot, ...rest] = v.els;
        dress(dot, (marked(v) ? v.full : v.plain) + (trip && trip.no === v.id ? ' x' : ''));
        dot.style.opacity = p;
        dot.setAttribute('r', VR * (0.5 + p / 2));
        rest.forEach(x => { x.style.opacity = !marked(v) && x.matches('.cn,.num') ? 0 : p; });
        if (D[i]) D[i].style.opacity = p;
      });
      E.forEach((e, i) => {
        const p = part(t, t2 + i * te, te * 0.85), s = e.line.style;
        if (p > 0 && p < 1 && e.len == null) e.len = e.line.getTotalLength();
        dress(e.line, (marked(e) ? e.full : e.plain) + (go && go.lit.has(e.k) ? ' sel' : ''));
        s.visibility = p ? '' : 'hidden';
        s.strokeDasharray = p > 0 && p < 1 ? `${e.len * p} ${e.len + 9}` : '';
        s.markerEnd = p < 1 ? 'none' : '';                      // the arrowhead comes last
        e.labels.forEach(x => { x.style.opacity = p < 1 ? 0 : 1; });
        e.there = p >= 1;
      });
      // Degrees count the edges drawn so far; a loop counts twice.
      if (spec.showDeg) V.forEach((v, i) => { D[i].lastChild.textContent = E.reduce((n, e) => n + (e.there ? (e.a === v.id) + (e.b === v.id) : 0), 0); });
      if (man) man.style.opacity = on;
      if (go) GW.walkerPose(man, go.x, go.y, go.sw, go.sw !== 0);
      return t < end || (!!man && on < 1) || (!!go && go.busy);
    }

    const since = () => { const s = calm() ? -Infinity : how.now(); return () => how.now() - s; };
    const play = () => {
      const path = w && [w.at, ...(w.path || [])].map(String);
      if (w) trip = {path, keys: route(path), clock: () => T.t() - parts.end - DRAW.rest, stuck: w.stuck};
      if (tapping) how.say(`The walker is at $${w.at}$. Tap a vertex to send it there.`);
      T.play();
    };
    function tap(id) {
      const at = trip ? trip.path[trip.path.length - 1] : String(w.at), keys = route([at, id]);
      if (id === at) {
        trip = {path: [at], keys: [], clock: () => Infinity};
        how.say(`The walker is already at $${id}$.`);
      } else if (keys.length) {
        trip = {path: [at, id], keys, clock: since()};
        how.say(`The edge $${[at, id].sort().join('')}$ joins $${at}$ and $${id}$: they are adjacent, so the walker steps across.`);
      } else {
        trip = {path: [at], keys: [], clock: since(), no: id};
        how.say(`No edge joins $${at}$ and $${id}$: they are nonadjacent, so the walker stays at $${at}$.`);
      }
      T.finish();     // a tap during the drawing completes it
    }
    return {onDraw, play, tap, tapping, busy: T.busy, finish: T.finish, watch: () => T.watch(play)};
  }

  function drawn(box, f, how) {
    const s = sketch(box, f, how), w = f.walker;
    GW.graph(box, f.graph, {mode: s.tapping ? 'tap' : 'view', small: !!f.small, onTap: s.tap, onDraw: s.onDraw,
      walkOn: s.tapping ? f.graph.vertices.map(v => String(v.id)) : w ? [w.at, ...w.path].map(String) : null,
      label: (f.alt || 'Graph drawing') + (s.tapping ? '. Tap a vertex to send the walker there.' : '')});
    s.watch();
    return s;
  }

  // Distance view (figures with dist: true): tap a vertex to see its distance from every vertex, or show every eccentricity.
  function distView(cell, box, f, how) {
    const s = how && sketch(box, f, how);    // on the teaching cards the graph draws itself first
    const spec = f.graph, G = {V: spec.vertices.map(v => String(v.id)), E: spec.edges.map(GW.edgeKey)};
    const name = id => { const v = spec.vertices.find(x => String(x.id) === id); return v && v.label != null ? String(v.label) : id; };
    const called = id => (spec.vertices.find(x => String(x.id) === id) || {}).who || `$${name(id)}$`;
    const st = h('div', 'gstatus dv');
    cell.appendChild(st);
    let showing = null;
    // f.dist === 'plain': distances only (unreachable vertices show ∞), no eccentricities; for disconnected graphs.
    const plain = f.dist === 'plain';
    const g = GW.graph(box, spec, {mode: 'tap', badgeRoom: true, label: (f.alt || 'Graph drawing') + '. Tap a vertex to see its distances.', onDraw: s && s.onDraw, onTap: v => {
      if (s) s.finish();
      const d = GW.G.dists(G, v);
      if (plain) G.V.forEach(x => { if (d[x] == null) d[x] = '∞'; });
      showing = v; g.mark({sel: [v], badges: d});
      paint(plain ? `Distances from ${called(v)}.` : `Distances from ${called(v)}, so $e(${name(v)}) = ${Math.max(...Object.values(d))}$.`);
    }});
    function paint(msg) {
      st.innerHTML = `<span>${GW.mi(msg)}</span>` + (plain ? '' : `<button type="button" class="btn link">${showing === 'ecc' ? 'Clear' : 'Show every eccentricity'}</button>`);
      if (!plain) st.querySelector('button').addEventListener('click', () => {
        if (s) s.finish();
        if (showing === 'ecc') { showing = null; g.mark({}); paint('Tap a vertex to see its distance from every vertex.'); return; }
        const e = GW.G.ecc(G), vals = Object.values(e);
        showing = 'ecc'; g.mark({sel: GW.G.center(G), badges: e});
        paint(`Each vertex shows its eccentricity. $\\operatorname{rad} = ${Math.min(...vals)}$, $\\operatorname{diam} = ${Math.max(...vals)}$; the central vertices are blue.`);
      });
    }
    paint('Tap a vertex to see its distance from every vertex.');
    if (s) s.watch();
  }

  // Put an interactive canvas next to the exercise's figures when there are any (side by side on wide screens).
  // A row of small figures (a deck of cards, cube nets) keeps its row, and the canvas goes below it at full size.
  function canvas(el, ex, ctx, box) {
    const cell = h('div');
    cell.appendChild(box);
    if (ex.canvasCaption) cell.appendChild(h('div', 'cap', GW.mi(ex.canvasCaption)));
    const grid = ctx.figs && !ctx.figs.classList.contains('small') ? ctx.figs : el.appendChild(h('div', 'figs'));
    grid.appendChild(cell);
    return grid;
  }

  GW.ex = {};

  GW.ex.choice = {
    render(el, ex, ctx) {
      let pick = null, locked = false;
      const list = h('div', 'opts');
      list.setAttribute('role', 'radiogroup');
      const btns = ex.options.map((o, i) => {
        const b = h('button', 'opt' + (ex.numbered ? ' line' : ''), `<span class="k">${ex.numbered ? i + 1 : 'ABCDEF'[i]}</span><span>${GW.mi(o)}</span>`);
        b.type = 'button';
        b.setAttribute('role', 'radio');
        b.setAttribute('aria-checked', 'false');
        b.addEventListener('click', () => { if (locked) return; pick = i; btns.forEach((x, j) => x.setAttribute('aria-checked', String(j === i))); ctx.onChange(); });
        list.appendChild(b);
        return b;
      });
      if (ex.claim) el.appendChild(h('div', 'claim', GW.md(ex.claim)));
      el.appendChild(list);
      return {
        ready: () => pick !== null,
        answer: () => pick,
        lock: (on = true) => { locked = on; },
        reveal() { pick = ex.answer; btns.forEach((x, j) => x.setAttribute('aria-checked', String(j === ex.answer))); }
      };
    },
    check(ex, a) {
      const why = ex.why || {};
      return {ok: a === ex.answer, msg: why[a]};
    }
  };

  // Select every option that applies. answer: array of indices. why[i]: message when option i is wrongly selected.
  GW.ex.multi = {
    render(el, ex, ctx) {
      let picks = new Set(), locked = false;
      const list = h('div', 'opts');
      list.setAttribute('role', 'group');
      const btns = ex.options.map((o, i) => {
        const b = h('button', 'opt', `<span class="k">${'ABCDEFGH'[i]}</span><span>${GW.mi(o)}</span>`);
        b.type = 'button';
        b.setAttribute('role', 'checkbox');
        b.setAttribute('aria-checked', 'false');
        b.addEventListener('click', () => {
          if (locked) return;
          picks.has(i) ? picks.delete(i) : picks.add(i);
          b.setAttribute('aria-checked', String(picks.has(i)));
          ctx.onChange();
        });
        list.appendChild(b);
        return b;
      });
      el.appendChild(h('div', 'note', 'Select every option that applies.'));
      el.appendChild(list);
      return {
        ready: () => picks.size > 0 || ex.allowEmpty,
        answer: () => [...picks].sort((a, b) => a - b),
        lock: (on = true) => { locked = on; },
        reveal() { picks = new Set(ex.answer); btns.forEach((x, j) => x.setAttribute('aria-checked', String(picks.has(j)))); }
      };
    },
    check(ex, a) {
      const why = ex.why || {};
      const wrong = a.filter(i => !ex.answer.includes(i));
      if (wrong.length) return {ok: false, msg: why[wrong[0]]};
      if (a.length < ex.answer.length) return {ok: false, msg: ex.missing || 'At least one more option is correct.'};
      return {ok: true};
    }
  };

  // Put the steps of an argument in order. steps: [{id, text}] shown in the given order (some may be distractors);
  // answers: list of accepted id sequences; why[id]: message when a distractor step is used.
  GW.ex.order = {
    render(el, ex, ctx) {
      let placed = [], locked = false;
      const built = h('ol', 'proof');
      const bank = h('div', 'bank');
      const byId = Object.fromEntries(ex.steps.map(s => [s.id, s]));
      function paint() {
        built.innerHTML = placed.length
          ? placed.map((id, i) => `<li><button type="button" class="pstep in" data-i="${i}" aria-label="Remove step ${i + 1}">${GW.mi(byId[id].text)}</button></li>`).join('')
          : '<li class="empty">Tap the steps below in the order your argument uses them.</li>';
        bank.innerHTML = ex.steps.filter(s => !placed.includes(s.id)).map(s => `<button type="button" class="pstep" data-id="${GW.esc(s.id)}">${GW.mi(s.text)}</button>`).join('');
      }
      built.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (!b || locked) return; placed.splice(+b.dataset.i, 1); paint(); ctx.onChange(); });
      bank.addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (!b || locked) return; placed.push(b.dataset.id); paint(); ctx.onChange(); });
      if (ex.claim) el.appendChild(h('div', 'claim', GW.md(ex.claim)));
      el.appendChild(built);
      el.appendChild(h('div', 'note', ex.distractors ? 'Not every step belongs in the proof. Tap a placed step to take it back.' : 'Tap a placed step to take it back.'));
      el.appendChild(bank);
      paint();
      return {
        ready: () => placed.length > 0,
        answer: () => placed.slice(),
        lock: (on = true) => { locked = on; },
        reveal() { placed = ex.answers[0].slice(); paint(); }
      };
    },
    check(ex, a) {
      const why = ex.why || {};
      const bad = a.find(id => why[id]);
      if (bad) return {ok: false, msg: why[bad]};
      const n = ex.answers[0].length;
      if (a.length < n) return {ok: false, msg: ex.short || 'The argument is not finished yet: at least one step is missing.'};
      if (ex.answers.some(ans => ans.length === a.length && ans.every((id, i) => id === a[i]))) return {ok: true};
      return {ok: false, msg: ex.orderMsg || 'The right steps are there, but not in an order where each step follows from the ones before it.'};
    }
  };

  // Try it on your own: the student writes a proof (saved in this browser), then compares it with a model proof
  // and a checklist and rates their own work. ex.model (Markdown), ex.checklist (list), ex.feedback {full, part, none}, optional ex.placeholder.
  GW.ex.own = {
    render(el, ex, ctx) {
      let rating = null, locked = false;
      const key = 'own:' + ex.id;
      el.appendChild(h('div', 'note', 'Write your proof here. It is saved in this browser as you type.'));
      const ta = document.createElement('textarea');
      ta.className = 'ownbox';
      ta.id = 'own-' + ex.id;
      ta.rows = 9;
      ta.setAttribute('aria-label', 'Your proof');
      ta.placeholder = ex.placeholder || 'Let G be a graph of order n ≥ 2. ...';
      ta.value = GW.store.note(key);
      ta.addEventListener('input', () => GW.store.note(key, ta.value));
      el.appendChild(ta);
      const show = h('button', 'btn ghost', 'Compare with the model proof');
      show.type = 'button';
      show.style.marginTop = '12px';
      el.appendChild(show);
      const after = h('div', 'ownafter');
      after.hidden = true;
      const rates = [['full', 'My proof is complete'], ['part', 'Partly: I missed a step'], ['none', 'Not yet']];
      after.innerHTML = `<h3>Model proof</h3><div class="model prose">${GW.md(ex.model)}</div>
        <h3>Check your proof</h3><ul class="checklist">${ex.checklist.map(c => `<li>${GW.mi(c)}</li>`).join('')}</ul>
        <h3>How did you do?</h3><div class="opts" role="radiogroup">${rates.map(([k, t], i) => `<button type="button" class="opt" role="radio" aria-checked="false" data-r="${k}"><span class="k">${'ABC'[i]}</span><span>${t}</span></button>`).join('')}</div>`;
      el.appendChild(after);
      show.addEventListener('click', () => { after.hidden = false; show.hidden = true; after.scrollIntoView({behavior: 'smooth', block: 'start'}); });
      after.addEventListener('click', e => {
        const b = e.target.closest('[data-r]');
        if (!b || locked) return;
        rating = b.dataset.r;
        after.querySelectorAll('[data-r]').forEach(x => x.setAttribute('aria-checked', String(x === b)));
        ctx.onChange();
      });
      return {
        ready: () => rating !== null,
        answer: () => rating,
        lock: (on = true) => { locked = on; ta.readOnly = on; },
        reveal() { after.hidden = false; show.hidden = true; }
      };
    },
    check(ex, a) {
      const f = (ex.feedback || {})[a] || {};
      return {self: true, ok: true, miss: a === 'none', title: f.title || 'Saved', msg: f.msg};
    }
  };

  GW.ex.number = {
    render(el, ex, ctx) {
      const row = h('div', 'num');
      const id = 'n-' + ex.id;
      row.innerHTML = `<input id="${id}" inputmode="numeric" autocomplete="off" placeholder="?" aria-label="Your answer">` + (ex.unit ? `<span>${GW.mi(ex.unit)}</span>` : '');
      el.appendChild(row);
      const inp = row.querySelector('input');
      inp.addEventListener('input', () => ctx.onChange());
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); ctx.submit(); } });
      return {
        ready: () => inp.value.trim() !== '',
        answer: () => inp.value.trim(),
        lock: (on = true) => { inp.readOnly = on; },
        reveal() { inp.value = ex.answer; }
      };
    },
    check(ex, a) {
      const n = Number(String(a).replace(/\s/g, ''));
      if (!Number.isFinite(n)) return {ok: false, msg: 'Please enter a number.'};
      const wrong = ex.wrong || {};
      return {ok: n === ex.answer, msg: wrong[n]};
    }
  };

  // Build a set (or, with ordered: true, a sequence) from tiles. Tiles may repeat; answer lists values.
  // Options: lead (text before), open/close (default braces; '' for none), sep (shown between placed tiles).
  GW.ex.tiles = {
    render(el, ex, ctx) {
      let placed = [], locked = false;          // indices into ex.tiles
      const slot = h('div', 'slot');
      const bank = h('div', 'tiles');
      const label = t => GW.mi(ex.math === false ? t : '$' + t + '$');
      const open = ex.open != null ? ex.open : '{', close = ex.close != null ? ex.close : '}';
      function paint() {
        slot.innerHTML = (ex.lead ? `<span>${GW.mi(ex.lead)}</span>` : '') + (open ? `<span class="br">${GW.esc(open)}</span>` : '') +
          placed.map((ti, i) => (i && ex.sep ? `<span class="sep">${GW.esc(ex.sep)}</span>` : '') + `<button type="button" class="tile" data-i="${i}" aria-label="remove ${GW.esc(ex.tiles[ti])}">${label(ex.tiles[ti])}</button>`).join('') +
          (close ? `<span class="br">${GW.esc(close)}</span>` : '');
        const used = i => !ex.reuse && placed.includes(i);   // ex.reuse: tiles can be placed any number of times
        bank.innerHTML = ex.tiles.map((t, i) => `<button type="button" class="tile${used(i) ? ' used' : ''}" data-t="${i}" ${used(i) ? 'disabled' : ''}>${label(t)}</button>`).join('');
      }
      slot.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (!b || locked) return; placed.splice(+b.dataset.i, 1); paint(); ctx.onChange(); });
      bank.addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (!b || locked) return; placed.push(+b.dataset.t); paint(); ctx.onChange(); });
      el.appendChild(slot);
      el.appendChild(bank);
      el.appendChild(h('div', 'note', ex.ordered ? 'Tap the tiles in order; tap a placed tile to take it back.' : 'Tap a tile to place it; tap a placed tile to take it back. Order does not matter.'));
      paint();
      return {
        ready: () => placed.length > 0,
        answer: () => placed.map(i => ex.tiles[i]),
        lock: (on = true) => { locked = on; },
        reveal() {
          const free = ex.tiles.map((t, i) => i);
          placed = ex.reuse ? ex.answer.map(v => ex.tiles.indexOf(v)) : ex.answer.map(v => { const k = free.findIndex(i => ex.tiles[i] === v); return free.splice(k, 1)[0]; });
          paint();
        }
      };
    },
    check(ex, a) {
      if (ex.check) { const r = ex.check(a); return r === true ? {ok: true} : {ok: false, msg: r}; }
      // Compare as multisets first, then (if ordered) the order.
      const left = ex.answer.slice();
      const extra = [];
      for (const t of a) { const k = left.indexOf(t); if (k >= 0) left.splice(k, 1); else extra.push(t); }
      if (extra.length) return {ok: false, msg: ex.extra ? fill(ex.extra, '$' + extra[0] + '$') : undefined};
      if (left.length) return {ok: false, msg: ex.missing || 'Something is still missing.'};
      if (ex.ordered && !a.every((t, i) => t === ex.answer[i])) return {ok: false, msg: ex.orderMsg || 'The right tiles are there, but not in the right order.'};
      return {ok: true};
    }
  };

  GW.ex.pick = {
    render(el, ex, ctx) {
      const isEdge = ex.pick === 'edges';
      const box = h('div', 'fig');
      canvas(el, ex, ctx, box);
      const status = h('div', 'gstatus');
      el.appendChild(status);
      const red = isEdge && ex.pickColor === 'red';
      const g = GW.graph(box, ex.graph, {mode: isEdge ? 'edges' : 'vertices', svgClass: red ? 'pickred' : null, label: ex.alt, onChange: () => { paint(); ctx.onChange(); }});
      function paint() {
        const s = [...g.selected()];
        status.innerHTML = (red ? `<span>Red edges: <b>${s.length}</b> of ${g.edges().length}; the others are blue</span>`
          : `<span>Selected: <b>${s.length ? GW.mi(s.map(k => showItem(k, isEdge)).join(', ')) : 'none yet'}</b></span>`) +
          (s.length ? '<button type="button" class="btn link">Clear</button>' : '');
        const c = status.querySelector('button');
        if (c) c.addEventListener('click', () => g.clear());
      }
      paint();
      return {
        ready: () => g.selected().size > 0 || ex.allowEmpty,
        answer: () => [...g.selected()],
        lock: (on = true) => { g.lock(on); const c = status.querySelector('button'); if (c) c.hidden = on; },
        reveal() { g.show(ex.answer.map(x => isEdge ? GW.edgeKey(x) : String(x))); paint(); status.querySelector('button') && (status.querySelector('button').hidden = true); }
      };
    },
    check(ex, a) {
      // ex.check(selected, A, V): a custom check (for questions with many correct answers). Return true or a message.
      if (ex.check) { const V = ex.graph.vertices.map(v => String(v.id)); const r = ex.check(a, GW.G, V); return r === true ? {ok: true} : {ok: false, msg: r}; }
      const isEdge = ex.pick === 'edges';
      const want = ex.answer.map(x => isEdge ? GW.edgeKey(x) : String(x));
      const extra = a.filter(x => !want.includes(x));
      if (extra.length) {
        const own = ex.extraFor && ex.extraFor[isEdge ? GW.edgeLabel(extra[0]) : extra[0]];
        return {ok: false, msg: own || (ex.extra ? fill(ex.extra, showItem(extra[0], isEdge)) : undefined)};
      }
      if (a.length < want.length) return {ok: false, msg: ex.missing || 'You have not found them all yet.'};
      return {ok: true};
    }
  };

  // Trace a walk on a graph. ex.check(seq, g, A) returns true or a message; ex.answer is one correct walk.
  GW.ex.walk = {
    render(el, ex, ctx) {
      const box = h('div', 'fig');
      canvas(el, ex, ctx, box);
      const status = h('div', 'gstatus');
      el.appendChild(status);
      const note = h('div', 'note', ex.note ? GW.mi(ex.note) : 'Tap a vertex to start, then tap vertices one at a time along edges. Tap the last vertex again to step back.');
      el.appendChild(note);
      let warn = '';
      const g = GW.graph(box, ex.graph, {mode: 'walk', label: ex.alt,
        onChange: () => {
          warn = '';
          // ex.trail: warn as soon as an edge is used a second time (Eulerian trails use each edge once).
          const w = g.walk();
          if (ex.trail && w.length > 2) {
            const last = GW.ekey(w[w.length - 2], w[w.length - 1]);
            if (w.slice(1, -1).some((x, i) => GW.ekey(w[i], x) === last)) warn = `You have now used the edge $${last.split('|').join('')}$ twice. Each edge may be used only once: tap $${w[w.length - 1]}$ again to step back.`;
          }
          paint(); ctx.onChange();
        },
        onNote: (v, last) => { warn = ex.graph.directed ? `There is no arc from $${last}$ to $${v}$, so the walk cannot go there next.` : `$${v}$ is not adjacent to $${last}$, so the walk cannot go there next.`; paint(); }});
      function paint() {
        const w = g.walk();
        const used = new Set(w.slice(1).map((x, i) => GW.ekey(w[i], x)));
        const tally = ex.trail && w.length > 1 ? ` &nbsp;Edges used: <b>${used.size}</b> of ${g.edges().length}` : '';
        status.innerHTML = `<span>Walk: <b>${w.length ? GW.mi(w.map(x => '$' + x + '$').join(', ')) : 'tap a vertex to start'}</b>${w.length > 1 ? ` (length ${w.length - 1})` : ''}${tally}</span>` +
          (w.length ? '<span><button type="button" class="btn link" data-a="undo">Undo</button><button type="button" class="btn link" data-a="clear">Clear</button></span>' : '') +
          (warn ? `<span class="warn" role="status">${GW.mi(warn)}</span>` : '');
      }
      status.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; b.dataset.a === 'undo' ? g.undo() : g.clear(); });
      paint();
      return {
        ready: () => g.walk().length > 1,
        answer: () => ({seq: g.walk(), g: {V: g.vertices(), E: g.edges()}}),
        lock: (on = true) => { g.lock(on); status.querySelectorAll('button').forEach(b => { b.hidden = on; }); },
        reveal() { g.setWalk(ex.answer); paint(); status.querySelectorAll('button').forEach(b => { b.hidden = true; }); }
      };
    },
    check(ex, a) {
      const r = ex.check(a.seq, a.g, GW.G);
      return r === true ? {ok: true} : {ok: false, msg: r};
    }
  };

  // Color the vertices. ex.check(colors, g, A) returns true or a message; colors maps vertex id -> 1 or 2.
  GW.ex.color = {
    render(el, ex, ctx) {
      const box = h('div', 'fig');
      canvas(el, ex, ctx, box);
      const status = h('div', 'gstatus');
      el.appendChild(status);
      const kc = ex.colors || 2, many = kc > 2;
      el.appendChild(h('div', 'note', ex.note || (many
        ? `Tap a vertex to color it. Each tap moves to the next color (${GW.colorNames.slice(0, kc).map((c, i) => (i + 1) + ' ' + c).join(', ')}), and one more tap clears it. The color's number is shown on the vertex. Edges whose two ends have the same color turn red.`
        : 'Tap a vertex to color it blue; tap again for yellow, and once more to clear it.')));
      const g = GW.graph(box, ex.graph, {mode: 'color', colors: kc, conflicts: many, label: ex.alt, onChange: () => { paint(); ctx.onChange(); }});
      function paint() {
        const c = g.colors(), n = g.vertices().length, k = Object.keys(c).length;
        const clash = many ? g.edges().filter(e => { const [a, b] = e.split('|'); return c[a] && c[a] === c[b]; }).length : 0;
        status.innerHTML = `<span>Colored: <b>${k}</b> of ${n} vertices${many ? ` &nbsp;Colors used: <b>${new Set(Object.values(c)).size}</b> &nbsp;Conflicts: <b${clash ? ' style="color:var(--red)"' : ''}>${clash}</b>` : ''}</span>` + (k ? '<button type="button" class="btn link">Clear</button>' : '');
        const b = status.querySelector('button');
        if (b) b.addEventListener('click', () => g.clear());
      }
      paint();
      return {
        ready: () => Object.keys(g.colors()).length > 0,
        answer: () => ({colors: g.colors(), g: {V: g.vertices(), E: g.edges()}}),
        lock: (on = true) => { g.lock(on); const b = status.querySelector('button'); if (b) b.hidden = on; },
        reveal() { g.setColors(ex.answer); paint(); const b = status.querySelector('button'); if (b) b.hidden = true; }
      };
    },
    check(ex, a) {
      const r = (ex.check || GW.properColoring)(a.colors, a.g, GW.G, ex);
      return r === true ? {ok: true} : {ok: false, msg: r};
    }
  };
  // The default check for colorings: every vertex colored, no edge with two ends of one color.
  GW.properColoring = (c, g) => {
    const bad = g.E.find(e => { const [a, b] = e.split('|'); return c[a] && c[a] === c[b]; });
    if (bad) { const [a, b] = bad.split('|'); return `Two adjacent vertices${/^[a-z]$/i.test(a) && /^[a-z]$/i.test(b) ? `, $${a}$ and $${b}$,` : ''} have the same color (the edge is red). In a coloring, adjacent vertices get different colors.`; }
    const miss = g.V.filter(v => !c[v]);
    if (miss.length) return `No two adjacent vertices share a color so far, but ${miss.length === 1 ? 'one vertex is' : miss.length + ' vertices are'} not colored yet.`;
    return true;
  };

  // Pair the vertices of G with those of H (tap a vertex of G, then one of H). ex.G and ex.H are graph specs.
  // Accepts every bijection that preserves adjacency and nonadjacency. ex.notIdentity rejects the identity map.
  GW.ex.match = {
    render(el, ex, ctx) {
      // The two graphs always sit side by side, even on a phone, so both stay in view while pairing.
      const host = ctx.figs || el.appendChild(h('div', 'figs'));
      host.classList.add('pair');
      const mk = cap => { const cell = h('div'), box = h('div', 'fig'); cell.appendChild(box); cell.appendChild(h('div', 'cap', GW.mi(cap))); host.appendChild(cell); return box; };
      const boxG = mk(ex.capG || '$G$'), boxH = mk(ex.capH || '$H$');
      const status = h('div', 'gstatus');
      el.appendChild(status);
      el.appendChild(h('div', 'note', ex.note || 'Tap a vertex of the first graph, then the vertex of the second graph it should go to. Each vertex shows its partner in a yellow label.'));
      let pairs = {}, pend = null, locked = false;
      const lab = (spec, id) => { const v = spec.vertices.find(x => String(x.id) === id); return v && v.label != null ? String(v.label) : id; };
      const gG = GW.graph(boxG, ex.G, {mode: 'tap', label: ex.altG, onTap: v => { if (locked) return; pend = pend === v ? null : v; paint(); }});
      const gH = GW.graph(boxH, ex.H, {mode: 'tap', label: ex.altH, onTap: w => {
        if (locked) return;
        for (const k of Object.keys(pairs)) if (pairs[k] === w) delete pairs[k];
        if (pend !== null) { pairs[pend] = w; pend = null; }
        paint(); ctx.onChange();
      }});
      function paint() {
        const inv = {}; for (const k in pairs) inv[pairs[k]] = lab(ex.G, k);
        const fw = {}; for (const k in pairs) fw[k] = lab(ex.H, pairs[k]);
        gG.mark({sel: Object.keys(pairs), pend, badges: fw});
        gH.mark({sel: Object.values(pairs), badges: inv});
        const n = ex.G.vertices.length, k = Object.keys(pairs).length;
        const list = ex.G.vertices.map(v => String(v.id)).filter(id => pairs[id] != null).map(id => `$${lab(ex.G, id)} \\to ${lab(ex.H, pairs[id])}$`).join(', ');
        status.innerHTML = `<span>Paired: <b>${k}</b> of ${n}${k ? ': ' + GW.mi(list) : ''}</span>` + (k ? '<button type="button" class="btn link">Clear</button>' : '');
        const b = status.querySelector('button');
        if (b) b.addEventListener('click', () => { pairs = {}; pend = null; paint(); ctx.onChange(); });
      }
      paint();
      return {
        ready: () => Object.keys(pairs).length === ex.G.vertices.length,
        answer: () => ({pairs: Object.assign({}, pairs), G: {V: ex.G.vertices.map(v => String(v.id)), E: ex.G.edges.map(GW.edgeKey)}, H: {V: ex.H.vertices.map(v => String(v.id)), E: ex.H.edges.map(GW.edgeKey)}}),
        lock: (on = true) => { locked = on; const b = status.querySelector('button'); if (b) b.hidden = on; },
        reveal() { pairs = Object.assign({}, ex.answer); pend = null; paint(); const b = status.querySelector('button'); if (b) b.hidden = true; }
      };
    },
    check(ex, a) {
      const {pairs, G, H} = a, A = GW.G;
      const lab = (spec, id) => { const v = spec.vertices.find(x => String(x.id) === id); return v && v.label != null ? String(v.label) : id; };
      const miss = G.V.find(v => pairs[v] == null);
      if (miss) return {ok: false, msg: `Vertex $${lab(ex.G, miss)}$ has no partner yet.`};
      for (let i = 0; i < G.V.length; i++) for (let j = i + 1; j < G.V.length; j++) {
        const u = G.V[i], v = G.V[j], fu = pairs[u], fv = pairs[v];
        const a1 = A.adj(G, u, v), a2 = A.adj(H, fu, fv);
        const names = `$${lab(ex.G, u)}$ and $${lab(ex.G, v)}$`, imgs = `$${lab(ex.H, fu)}$ and $${lab(ex.H, fv)}$`;
        if (a1 && !a2) return {ok: false, msg: `${names} are adjacent, but their partners ${imgs} are not. An isomorphism must send adjacent vertices to adjacent vertices.`};
        if (!a1 && a2) return {ok: false, msg: `${names} are not adjacent, but their partners ${imgs} are. An isomorphism must also send nonadjacent vertices to nonadjacent vertices.`};
      }
      if (ex.notIdentity && G.V.every(v => pairs[v] === v)) return {ok: false, msg: 'That pairs every vertex with itself: it is the identity. Find a different one.'};
      return {ok: true};
    }
  };

  // One run of Kruskal's or Prim's algorithm (ties broken by edge name): a list of edge keys.
  GW.mst = function (V, E, W, algorithm, start) {
    const order = E.slice().sort((x, y) => W[x] - W[y] || (x < y ? -1 : 1));
    const out = [];
    if (algorithm === 'prim') {
      const S = new Set([String(start)]);
      while (S.size < V.length) {
        const k = order.find(e => { const [p, q] = e.split('|'); return S.has(p) !== S.has(q); });
        if (!k) break;
        out.push(k); k.split('|').forEach(x => S.add(x));
      }
    } else {
      const root = {}; const find = x => root[x] == null || root[x] === x ? x : (root[x] = find(root[x]));
      for (const k of order) { const [p, q] = k.split('|').map(find); if (p !== q) { root[p] = q; out.push(k); } }
    }
    return out;
  };

  // Run Kruskal's or Prim's algorithm by hand: tap the edges in the order the algorithm adds them.
  // ex.algorithm: 'kruskal' or 'prim' (with ex.start); ex.graph.weights holds the weights. Every order the
  // algorithm allows, ties included, is accepted; a wrong step is answered with the reason it is wrong.
  GW.ex.trace = {
    render(el, ex, ctx) {
      const box = h('div', 'fig');
      canvas(el, ex, ctx, box);
      const status = h('div', 'gstatus');
      el.appendChild(status);
      el.appendChild(h('div', 'note', ex.note || 'Tap the edges in the order the algorithm adds them. Tap an edge again to take it back.'));
      const W = Object.fromEntries(Object.entries(ex.graph.weights).map(([e, w]) => [GW.edgeKey(e), w]));
      const g = GW.graph(box, ex.graph, {mode: 'edges', label: ex.alt, onChange: () => { paint(); ctx.onChange(); }});
      function paint() {
        const s = [...g.selected()], tot = s.reduce((t, k) => t + W[k], 0);
        status.innerHTML = `<span>Order: <b>${s.length ? GW.mi(s.map((k, i) => `${i + 1}.\\ ${GW.edgeLabel(k)}`).map(x => '$' + x + '$').join(', ')) : 'none yet'}</b>${s.length ? ` &nbsp;Total weight: <b>${tot}</b>` : ''}</span>` +
          (s.length ? '<button type="button" class="btn link">Clear</button>' : '');
        const c = status.querySelector('button');
        if (c) c.addEventListener('click', () => g.clear());
      }
      paint();
      return {
        ready: () => g.selected().size > 0,
        answer: () => ({seq: [...g.selected()], V: g.vertices(), E: g.edges()}),
        lock: (on = true) => { g.lock(on); const c = status.querySelector('button'); if (c) c.hidden = on; },
        reveal() { g.show(GW.mst(g.vertices(), g.edges(), W, ex.algorithm, ex.start)); paint(); const c = status.querySelector('button'); if (c) c.hidden = true; }
      };
    },
    check(ex, a) {
      const {seq, V, E} = a;
      const W = Object.fromEntries(Object.entries(ex.graph.weights).map(([e, w]) => [GW.edgeKey(e), w]));
      const lab = k => '$' + GW.edgeLabel(k) + '$';
      const no = msg => ({ok: false, msg});
      if (ex.algorithm === 'prim') {
        const S = new Set([String(ex.start)]);
        const cross = e => { const [p, q] = e.split('|'); return S.has(p) !== S.has(q); };
        for (let i = 0; i < seq.length; i++) {
          const k = seq[i], [x, y] = k.split('|');
          if (!cross(k)) return no(S.has(x) && S.has(y)
            ? `Step ${i + 1}: both ends of ${lab(k)} are already in the tree, so this edge would close a cycle.`
            : `Step ${i + 1}: ${lab(k)} does not touch the tree grown so far from $${ex.start}$. Prim's algorithm always adds an edge with exactly one end in the tree.`);
          const avail = E.filter(cross), best = Math.min(...avail.map(e => W[e]));
          if (W[k] > best) return no(`Step ${i + 1}: ${lab(k)} has weight ${W[k]}, but ${lab(avail.find(e => W[e] === best))} also joins the tree to a new vertex and has weight ${best}. Prim's algorithm takes the lightest such edge.`);
          S.add(x); S.add(y);
        }
      } else {
        const root = {}; const find = x => root[x] == null || root[x] === x ? x : (root[x] = find(root[x]));
        const chosen = [];
        for (let i = 0; i < seq.length; i++) {
          const k = seq[i], [x, y] = k.split('|');
          if (find(x) === find(y)) return no(`Step ${i + 1}: ${lab(k)} would close a cycle with the edges chosen before it, so Kruskal's algorithm skips it.`);
          const avail = E.filter(e => !chosen.includes(e) && (([p, q]) => find(p) !== find(q))(e.split('|'))), best = Math.min(...avail.map(e => W[e]));
          if (W[k] > best) return no(`Step ${i + 1}: ${lab(k)} has weight ${W[k]}, but ${lab(avail.find(e => W[e] === best))} has weight ${best} and closes no cycle. Kruskal's algorithm takes the lightest edge that closes no cycle.`);
          root[find(x)] = find(y); chosen.push(k);
        }
      }
      if (seq.length < V.length - 1) return no(`Every step so far is right, but the algorithm is not finished: a spanning tree of this graph has ${V.length - 1} edges, and you have chosen ${seq.length}.`);
      return {ok: true};
    }
  };

  const vlabel = (spec, id) => { const v = spec.vertices.find(x => String(x.id) === String(id)); return v && v.label ? String(v.label) : String(id); };

  // Delete vertices (or, with ex.cut: 'edges', edges) and watch the components of what remains.
  // ex.keep: vertices that cannot be deleted. ex.check(removed, A, G) returns true or a message (G is the whole graph).
  GW.ex.cut = {
    render(el, ex, ctx) {
      const what = ex.cut === 'edges' ? 'edges' : 'vertices';
      const box = h('div', 'fig');
      canvas(el, ex, ctx, box);
      const status = h('div', 'gstatus');
      el.appendChild(status);
      el.appendChild(h('div', 'note', ex.note || (what === 'edges'
        ? 'Tap an edge to delete it; tap it again to put it back. Each component of what remains gets its own shade.'
        : 'Tap a vertex to delete it, with its edges; tap it again to put it back. Each component of what remains gets its own shade.')));
      const g = GW.graph(box, ex.graph, {mode: 'remove', removeWhat: what, keep: ex.keep, label: ex.alt, onChange: () => { paint(); ctx.onChange(); }});
      const full = () => ({V: g.vertices(), E: g.edges()});
      const rest = () => { const S = g.selected(), G = full(); return what === 'edges' ? {V: G.V, E: G.E.filter(k => !S.has(k))} : {V: G.V.filter(v => !S.has(v)), E: G.E.filter(k => !k.split('|').some(x => S.has(x)))}; };
      function paint() {
        const S = [...g.selected()], c = GW.G.components(rest());
        const names = S.map(k => '$' + (what === 'edges' ? GW.edgeLabel(k) : vlabel(ex.graph, k)) + '$').join(', ');
        status.innerHTML = `<span>Deleted: <b>${S.length ? GW.mi(names) : 'nothing yet'}</b> &nbsp;Components: <b>${c}</b></span>` + (S.length ? '<button type="button" class="btn link">Clear</button>' : '');
        const b = status.querySelector('button');
        if (b) b.addEventListener('click', () => g.clear());
      }
      paint();
      return {
        ready: () => g.selected().size > 0,
        answer: () => ({removed: [...g.selected()], G: full()}),
        lock: (on = true) => { g.lock(on); const b = status.querySelector('button'); if (b) b.hidden = on; },
        reveal() { g.show(ex.answer.map(x => what === 'edges' ? GW.edgeKey(x) : String(x))); paint(); const b = status.querySelector('button'); if (b) b.hidden = true; }
      };
    },
    check(ex, a) { const r = ex.check(a.removed, GW.G, a.G); return r === true ? {ok: true} : {ok: false, msg: r}; }
  };

  // Draw several u-v paths (ex.u to ex.v), one after another; each finished path gets its own color.
  // ex.count paths are asked for. They must be internally disjoint, or with ex.edgeDisjoint, share no edge.
  GW.ex.paths = {
    render(el, ex, ctx) {
      const u = String(ex.u), v = String(ex.v), L = id => vlabel(ex.graph, id);
      const box = h('div', 'fig');
      canvas(el, ex, ctx, box);
      const status = h('div', 'gstatus');
      el.appendChild(status);
      el.appendChild(h('div', 'note', ex.note || GW.mi(`Tap the vertices of a path from $${L(u)}$ to $${L(v)}$, one after another (tap the last vertex again to step back). When the path reaches $${L(v)}$, it is finished, and you can start the next one at $${L(u)}$.`)));
      let done = [], msg = '', locked = false;
      const g = GW.graph(box, ex.graph, {mode: 'walk', label: ex.alt,
        onNote: (id, last) => { msg = `$${L(id)}$ is not adjacent to $${L(last)}$.`; paint(); },
        onChange: () => {
          const w = g.walk();
          msg = '';
          if (w.length === 1 && w[0] !== u) { g.setWalk([]); msg = `Each path starts at $${L(u)}$.`; }
          else if (w.length > 1 && w[w.length - 1] === v) { done.push(w.slice()); g.setWalk([]); g.setPaths(done); }
          paint(); ctx.onChange();
        }});
      function paint() {
        const w = g.walk();
        const rows = done.map((p, i) => `<span><span class="sw p${i % 4 + 1}"></span>Path ${i + 1}: ${GW.mi('$' + p.map(L).join(', ') + '$')}</span>`);
        if (w.length) rows.push(`<span><span class="sw"></span>Drawing: ${GW.mi('$' + w.map(L).join(', ') + '$')}</span>`);
        status.innerHTML = `<span class="pathlist"><span>Finished paths: <b>${done.length}</b> of ${ex.count}</span>${rows.join('')}${msg ? `<span class="warn">${GW.mi(msg)}</span>` : ''}</span>` +
          (done.length || w.length ? '<button type="button" class="btn link">Undo path</button>' : '');
        const b = status.querySelector('button');
        if (b) b.addEventListener('click', () => {
          if (locked) return;
          if (g.walk().length) g.setWalk([]); else { done.pop(); g.setPaths(done); }
          msg = ''; paint(); ctx.onChange();
        });
      }
      paint();
      return {
        ready: () => done.length > 0,
        answer: () => done.map(p => p.slice()),
        lock: (on = true) => { locked = on; g.lock(on); const b = status.querySelector('button'); if (b) b.hidden = on; },
        reveal() { done = ex.answer.map(p => p.map(String)); g.setWalk([]); g.setPaths(done); msg = ''; paint(); const b = status.querySelector('button'); if (b) b.hidden = true; }
      };
    },
    check(ex, a) {
      const L = id => '$' + vlabel(ex.graph, id) + '$', u = String(ex.u), v = String(ex.v);
      for (let i = 0; i < a.length; i++) {
        const p = a[i], rep = p.find((x, j) => p.indexOf(x) !== j);
        if (rep) return {ok: false, msg: `Path ${i + 1} visits ${L(rep)} twice, so it is not a path. Take a vertex back and choose another way.`};
        if (p[0] !== u || p[p.length - 1] !== v) return {ok: false, msg: `Path ${i + 1} must run from ${L(u)} to ${L(v)}.`};
      }
      for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) {
        if (a[i].join() === a[j].join()) return {ok: false, msg: `Paths ${i + 1} and ${j + 1} are the same path.`};
        if (ex.edgeDisjoint) {
          const Ei = new Set(a[i].slice(1).map((x, k) => GW.ekey(a[i][k], x)));
          const sh = a[j].slice(1).map((x, k) => GW.ekey(a[j][k], x)).find(e => Ei.has(e));
          if (sh) return {ok: false, msg: `Paths ${i + 1} and ${j + 1} both use the edge $${sh.split('|').map(c => vlabel(ex.graph, c)).join('')}$. Edge-disjoint paths share no edge.`};
        } else {
          const inner = a[i].slice(1, -1), sh = a[j].slice(1, -1).find(x => inner.includes(x));
          if (sh) return {ok: false, msg: `Paths ${i + 1} and ${j + 1} both pass through ${L(sh)}. Internally disjoint paths may share only ${L(u)} and ${L(v)}.`};
        }
      }
      if (a.length < ex.count) return {ok: false, msg: `So far so good: your ${a.length === 1 ? 'path is fine' : a.length + ' paths are ' + (ex.edgeDisjoint ? 'edge-disjoint' : 'internally disjoint')}. You need ${ex.count}.`};
      return {ok: true};
    }
  };

  // Give every edge a direction: tap an edge to direct it, tap again to reverse it.
  // ex.check(D, GW.D) gets the digraph {V, A} and returns true or a message. ex.answer lists arcs for "Show solution".
  GW.ex.orient = {
    render(el, ex, ctx) {
      const box = h('div', 'fig');
      canvas(el, ex, ctx, box);
      const status = h('div', 'gstatus');
      el.appendChild(status);
      el.appendChild(h('div', 'note', ex.note || 'Tap an edge to give it a direction; tap it again to reverse it. Edges without a direction yet are dashed.'));
      const g = GW.graph(box, ex.graph, {mode: 'orient', label: ex.alt, onChange: () => { paint(); ctx.onChange(); }});
      const m = g.edges().length;
      function paint() {
        const k = g.orientation().length;
        status.innerHTML = `<span>Directed: <b>${k}</b> of ${m} edges</span>` + (k ? '<button type="button" class="btn link">Clear</button>' : '');
        const b = status.querySelector('button');
        if (b) b.addEventListener('click', () => g.clear());
      }
      paint();
      return {
        ready: () => g.orientation().length === m,
        answer: () => ({V: g.vertices(), A: g.orientation()}),
        lock: (on = true) => { g.lock(on); const b = status.querySelector('button'); if (b) b.hidden = on; },
        reveal() { g.setOrientation(ex.answer.map(GW.arcKey)); paint(); const b = status.querySelector('button'); if (b) b.hidden = true; }
      };
    },
    check(ex, a) { const r = ex.check(a, GW.D); return r === true ? {ok: true} : {ok: false, msg: r}; }
  };

  // Paint the edges in ex.colors colors (tap an edge to cycle its color). Ready when every edge is painted.
  // ex.check(classes, g, A) gets classes {1: [edge keys], 2: [...], ...} and returns true or a message.
  // ex.answer: one list of edges per color, for "Show solution".
  const swatch = (i, extra = '') => `<svg class="swl pat ${extra}" width="30" height="10" aria-hidden="true"><path class="e p${i}" d="M3 5 H27"/></svg>`;
  GW.ex.paint = {
    render(el, ex, ctx) {
      const rb = ex.palette === 'rb', k = rb ? 2 : ex.colors || 2, names = rb ? GW.redBlue : GW.paintNames.slice(0, k);
      const box = h('div', 'fig');
      canvas(el, ex, ctx, box);
      const status = h('div', 'gstatus');
      el.appendChild(status);
      el.appendChild(h('div', 'note', ex.note || `Tap an edge to paint it ${names[0]}; tap again for ${names.slice(1).join(', then ')}; one more tap clears it. Each color also has its own line pattern.`));
      const g = GW.graph(box, ex.graph, {mode: 'paint', colors: k, svgClass: rb ? 'rb' : null, label: ex.alt, onChange: () => { paint(); ctx.onChange(); }});
      const m = g.edges().length;
      const classes = () => { const p = g.painting(), c = {}; for (let i = 1; i <= k; i++) c[i] = Object.keys(p).filter(e => p[e] === i); return c; };
      function paint() {
        const c = classes(), n = Object.keys(g.painting()).length;
        status.innerHTML = `<span>Painted: <b>${n}</b> of ${m} edges<span class="paintlist">${names.map((nm, i) => `<span>${swatch(i + 1, rb ? 'rb' : '')}${nm} <b>${c[i + 1].length}</b></span>`).join('')}</span></span>` +
          (n ? '<button type="button" class="btn link">Clear</button>' : '');
        const b = status.querySelector('button');
        if (b) b.addEventListener('click', () => g.clear());
      }
      paint();
      return {
        ready: () => Object.keys(g.painting()).length === m,
        answer: () => ({classes: classes(), g: {V: g.vertices(), E: g.edges()}}),
        lock: (on = true) => { g.lock(on); const b = status.querySelector('button'); if (b) b.hidden = on; },
        reveal() { const p = {}; ex.answer.forEach((list, i) => list.forEach(e => { p[GW.edgeKey(e)] = i + 1; })); g.setPainting(p); paint(); const b = status.querySelector('button'); if (b) b.hidden = true; }
      };
    },
    check(ex, a) { const r = ex.check(a.classes, a.g, GW.G); return r === true ? {ok: true} : {ok: false, msg: r}; }
  };

  // Number the vertices: tap a vertex, then a number from 0 to ex.max (default: the size of the graph).
  // The edge labels |f(u) - f(v)| appear as the numbers go in. Ready when every vertex has a number.
  // By default the check asks for a graceful labeling; ex.check(nums, g) may replace it. ex.answer: {vertex: number}.
  GW.gracefulCheck = (nums, g) => {
    const m = g.E.length, lab = g.E.map(k => { const [a, b] = k.split('|'); return Math.abs(nums[a] - nums[b]); });
    const dup = lab.find((d, i) => lab.indexOf(d) !== i);
    if (dup != null) return `The edge label ${dup} appears on two edges (marked in red). In a graceful labeling the ${m} edge labels are all different.`;
    const miss = [...Array(m)].map((_, i) => i + 1).filter(d => !lab.includes(d));
    if (miss.length) return `The edge labels are all different, but ${miss.join(', ')} ${miss.length > 1 ? 'are' : 'is'} missing.`;
    return true;
  };
  GW.ex.label = {
    render(el, ex, ctx) {
      const box = h('div', 'fig');
      canvas(el, ex, ctx, box);
      const status = h('div', 'gstatus');
      el.appendChild(status);
      const pad = h('div', 'numpad');
      el.appendChild(pad);
      el.appendChild(h('div', 'note', ex.note || 'Tap a vertex (it gets a yellow ring), then tap its number. The next vertex without a number is ringed for you. A number already in use moves to the ringed vertex.'));
      let locked = false;
      const g = GW.graph(box, ex.graph, {mode: 'label', label: ex.alt, onChange: () => { paint(); ctx.onChange(); }});
      const V = g.vertices(), E = g.edges(), max = ex.max != null ? ex.max : E.length;
      g.setPending(V[0]);
      pad.addEventListener('click', e => {
        const b = e.target.closest('[data-n]');
        if (!b || locked || g.pending() == null) return;
        const v = g.pending();
        g.setNumber(v, b.dataset.n === '' ? null : +b.dataset.n);
        const nums = g.numbers(), next = V.find(x => nums[x] == null && x !== v);
        if (b.dataset.n !== '') g.setPending(next == null ? null : next);
        paint(); ctx.onChange();
      });
      function paint() {
        const nums = g.numbers(), pend = g.pending(), n = Object.keys(nums).length;
        const used = new Set(Object.entries(nums).filter(([v]) => v !== pend).map(([, x]) => x));
        pad.innerHTML = [...Array(max + 1)].map((_, i) => `<button type="button" class="tile${used.has(i) ? ' used' : ''}" data-n="${i}" ${pend == null ? 'disabled' : ''} aria-label="number ${i}${used.has(i) ? ', in use' : ''}">${i}</button>`).join('') +
          `<button type="button" class="tile clr" data-n="" ${pend == null || nums[pend] == null ? 'disabled' : ''}>Erase</button>`;
        const lab = E.filter(k => k.split('|').every(x => nums[x] != null)).map(k => { const [a, b] = k.split('|'); return Math.abs(nums[a] - nums[b]); }).sort((x, y) => x - y);
        const dups = new Set(lab.filter((d, i) => lab.indexOf(d) !== i));
        status.innerHTML = `<span>Numbered: <b>${n}</b> of ${V.length} vertices${lab.length ? ` &nbsp;Edge labels: <b>${lab.map(d => dups.has(d) ? `<span style="color:var(--red)">${d}</span>` : d).join(', ')}</b>` : ''}</span>` +
          (n ? '<button type="button" class="btn link">Clear</button>' : '');
        const c = status.querySelector('button');
        if (c) c.addEventListener('click', () => { if (locked) return; g.clear(); g.setPending(V[0]); paint(); ctx.onChange(); });
      }
      paint();
      return {
        ready: () => Object.keys(g.numbers()).length === V.length,
        answer: () => ({nums: g.numbers(), g: {V, E}}),
        lock: (on = true) => { locked = on; g.lock(on); if (on) g.setPending(null); paint(); const c = status.querySelector('button'); if (c) c.hidden = on; pad.hidden = on; },
        reveal() { g.setNumbers(ex.answer); paint(); const c = status.querySelector('button'); if (c) c.hidden = true; pad.hidden = true; }
      };
    },
    check(ex, a) { const r = (ex.check || GW.gracefulCheck)(a.nums, a.g); return r === true ? {ok: true} : {ok: false, msg: r}; }
  };

  // Drag the vertices until no two edges cross. Ready once a vertex has been moved. The check needs no crossings,
  // no edge through a vertex and no two vertices on top of each other. ex.answer: {vertex: [x, y]} for a plane drawing.
  GW.ex.drag = {
    render(el, ex, ctx) {
      const box = h('div', 'fig');
      canvas(el, ex, ctx, box);
      const status = h('div', 'gstatus');
      el.appendChild(status);
      el.appendChild(h('div', 'note', ex.note || 'Drag the vertices with the mouse or your finger. Edges that cross are red. With a keyboard, Tab to a vertex and use the arrow keys (hold Shift for bigger steps).'));
      let locked = false;
      const g = GW.graph(box, ex.graph, {mode: 'drag', label: ex.alt, onMove: () => paint(), onChange: () => { paint(); ctx.onChange(); }});
      function paint() {
        const p = g.problems(), n = p.cross.length;
        status.innerHTML = `<span>Crossings: <b${n ? ' style="color:var(--red)"' : ''}>${n}</b>${p.through.length ? ` &nbsp;An edge runs through a vertex.` : ''}${p.close.length ? ` &nbsp;Two vertices touch.` : ''}</span>` +
          (g.moved() && !locked ? '<button type="button" class="btn link">Start again</button>' : '');
        const b = status.querySelector('button');
        if (b) b.addEventListener('click', () => g.clear());
      }
      paint();
      return {
        ready: () => g.moved(),
        answer: () => g.problems(),
        lock: (on = true) => { locked = on; g.lock(on); paint(); },
        reveal() { g.setPositions(ex.answer); paint(); }
      };
    },
    check(ex, p) {
      const L = k => '$' + GW.edgeLabel(k) + '$';
      if (p.cross.length) return {ok: false, msg: p.cross.length === 1 ? `The edges ${L(p.cross[0][0])} and ${L(p.cross[0][1])} still cross.` : `${p.cross.length} pairs of edges still cross (they are drawn in red).`};
      if (p.through.length) return {ok: false, msg: `The edge ${L(p.through[0][1])} runs through a vertex it does not belong to. Move that vertex off the edge.`};
      if (p.close.length) return {ok: false, msg: 'Two vertices are on top of each other. Move them apart, so the drawing can be read.'};
      return {ok: true};
    }
  };

  // Take a minor: contract edges, or delete vertices and edges. Ready after one step.
  // ex.check(cur, A, steps) gets the current graph {V, E}; ex.answer: edges of the starting graph to contract, for "Show solution".
  GW.ex.contract = {
    render(el, ex, ctx) {
      const tools = h('div', 'seg');
      tools.innerHTML = '<button type="button" data-a="contract" aria-pressed="true">Contract an edge</button><button type="button" data-a="delete" aria-pressed="false">Delete</button>';
      const box = h('div', 'fig');
      el.appendChild(tools);
      canvas(el, ex, ctx, box);
      const status = h('div', 'gstatus');
      el.appendChild(status);
      el.appendChild(h('div', 'note', ex.note || 'Contract: tap an edge to merge its two ends into one vertex. Delete: tap a vertex or an edge to remove it.'));
      let locked = false;
      const g = GW.graph(box, ex.graph, {mode: 'contract', label: ex.alt, onChange: () => { paint(); ctx.onChange(); }});
      tools.addEventListener('click', e => {
        const b = e.target.closest('[data-a]');
        if (!b || locked) return;
        tools.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        g.setAction(b.dataset.a);
      });
      function paint() {
        const c = g.current(), n = g.steps();
        status.innerHTML = `<span>Now: <b>${c.V.length}</b> vertices, <b>${c.E.length}</b> edges</span>` +
          (n && !locked ? '<span><button type="button" class="btn link" data-u="1">Undo</button> <button type="button" class="btn link" data-u="0">Start again</button></span>' : '');
        status.querySelectorAll('[data-u]').forEach(b => b.addEventListener('click', () => b.dataset.u === '1' ? g.undo() : g.clear()));
      }
      paint();
      return {
        ready: () => g.steps() > 0,
        answer: () => ({cur: g.current(), steps: g.steps()}),
        lock: (on = true) => { locked = on; g.lock(on); tools.hidden = on; paint(); },
        reveal() { g.clear(); g.contractAll(ex.answer); locked = true; paint(); }
      };
    },
    check(ex, a) { const r = ex.check(a.cur, GW.G, a.steps); return r === true ? {ok: true} : {ok: false, msg: r}; }
  };

  // Choose a locating set W: tap vertices to put them into W (in the order tapped). The code r(v|W) of every vertex
  // is listed, and vertices that share a code turn red. Accepts every locating set with ex.size vertices (default loc(G)).
  GW.ex.locate = {
    render(el, ex, ctx) {
      const box = h('div', 'fig');
      canvas(el, ex, ctx, box);
      const status = h('div', 'gstatus');
      el.appendChild(status);
      const list = h('div', 'codes');
      list.setAttribute('aria-live', 'polite');
      el.appendChild(list);
      el.appendChild(h('div', 'note', GW.mi(ex.note || 'Tap a vertex to put it into $W$, and tap it again to take it out; $W$ is ordered by when you tapped. The codes are listed below the graph, and vertices with the same code turn red.')));
      const G = {V: ex.graph.vertices.map(v => String(v.id)), E: ex.graph.edges.map(GW.edgeKey)};
      const name = id => { const v = ex.graph.vertices.find(x => String(x.id) === id); return v && v.label != null ? String(v.label) : id; };
      let locked = false;
      const g = GW.graph(box, ex.graph, {mode: 'vertices', label: ex.alt, onChange: () => { paint(); ctx.onChange(); }});
      function paint() {
        const W = [...g.selected()], c = GW.G.codes(G, W), groups = {};
        G.V.forEach(v => { const k = c[v].join(','); (groups[k] = groups[k] || []).push(v); });
        const dup = new Set(W.length ? G.V.filter(v => groups[c[v].join(',')].length > 1) : []);
        g.flag(dup);
        const nd = new Set(G.V.filter(v => dup.has(v)).map(v => c[v].join(','))).size;
        status.innerHTML = `<span>${GW.mi(W.length ? `$W = (${W.map(name).join(', ')})$` : '$W$ is empty')}${W.length ? ` &nbsp;Shared codes: <b${nd ? ' style="color:var(--red)"' : ''}>${nd}</b>` : ''}</span>` +
          (W.length && !locked ? '<button type="button" class="btn link">Clear</button>' : '');
        const b = status.querySelector('button');
        if (b) b.addEventListener('click', () => g.clear());
        list.innerHTML = W.length ? G.V.map(v => `<span class="${dup.has(v) ? 'dup' : W.includes(v) ? 'inw' : ''}">${GW.mi('$' + name(v) + '$')}&nbsp;(${c[v].join(', ')})</span>`).join('') : '';
      }
      paint();
      return {
        ready: () => g.selected().size > 0,
        answer: () => ({W: [...g.selected()], g: G}),
        lock: (on = true) => { locked = on; g.lock(on); paint(); },
        reveal() { g.show(ex.answer.map(String)); locked = true; paint(); }
      };
    },
    check(ex, a) {
      if (ex.check) { const r = ex.check(a.W, a.g, GW.G); return r === true ? {ok: true} : {ok: false, msg: r}; }
      const name = id => { const v = ex.graph.vertices.find(x => String(x.id) === id); return v && v.label != null ? String(v.label) : id; };
      const cl = GW.G.clash(a.g, a.W);
      if (cl) return {ok: false, msg: `$${name(cl[0])}$ and $${name(cl[1])}$ have the same code, (${GW.G.codes(a.g, a.W)[cl[0]].join(', ')}), so this $W$ does not tell them apart.`};
      const k = ex.size || GW.G.loc(a.g);
      if (a.W.length > k) return {ok: false, msg: `Every vertex has its own code, so this $W$ is a locating set. But it has ${a.W.length} vertices, and there is a locating set with ${k}. Find a smaller one.`};
      return {ok: true};
    }
  };

  // Choose a set S of vertices: dominated vertices are shaded, undominated ones keep a red ring.
  // Accepts any dominating set with at most ex.size vertices (default γ(G)); ex.check(S, g, A) can replace this.
  GW.ex.dominate = {
    render(el, ex, ctx) {
      const box = h('div', 'fig');
      canvas(el, ex, ctx, box);
      const status = h('div', 'gstatus');
      status.setAttribute('aria-live', 'polite');
      el.appendChild(status);
      el.appendChild(h('div', 'note', GW.mi(ex.note || 'Tap a vertex to put it into $S$, and tap it again to take it out. Vertices that $S$ dominates are shaded; the others keep a red ring.')));
      const G = {V: ex.graph.vertices.map(v => String(v.id)), E: ex.graph.edges.map(GW.edgeKey)};
      const name = id => { const v = ex.graph.vertices.find(x => String(x.id) === id); return v && v.label != null ? String(v.label) : id; };
      let locked = false;
      const g = GW.graph(box, ex.graph, {mode: 'vertices', label: ex.alt, onChange: () => { paint(); ctx.onChange(); }});
      function paint() {
        const S = [...g.selected()], und = S.length ? GW.G.undominated(G, S) : [];
        g.shade(S.length ? G.V.filter(v => !und.includes(v) && !S.includes(v)) : []);
        g.flag(und);
        status.innerHTML = `<span>${GW.mi(S.length ? `$S = \\{${S.map(name).join(', ')}\\}$` : '$S$ is empty')}${S.length ? ` &nbsp;Not dominated: <b${und.length ? ' style="color:var(--red)"' : ''}>${und.length}</b>` : ''}</span>` +
          (S.length && !locked ? '<button type="button" class="btn link">Clear</button>' : '');
        const b = status.querySelector('button');
        if (b) b.addEventListener('click', () => g.clear());
      }
      paint();
      return {
        ready: () => g.selected().size > 0,
        answer: () => ({S: [...g.selected()], g: G}),
        lock: (on = true) => { locked = on; g.lock(on); paint(); },
        reveal() { g.show(ex.answer.map(String)); locked = true; paint(); }
      };
    },
    check(ex, a) {
      if (ex.check) { const r = ex.check(a.S, a.g, GW.G); return r === true ? {ok: true} : {ok: false, msg: r}; }
      const name = id => { const v = ex.graph.vertices.find(x => String(x.id) === id); return v && v.label != null ? String(v.label) : id; };
      const und = GW.G.undominated(a.g, a.S);
      if (und.length) return {ok: false, msg: `$${name(und[0])}$ is not dominated: neither it nor any of its neighbors is in $S$.`};
      const k = ex.size || GW.G.gamma(a.g);
      if (a.S.length > k) return {ok: false, msg: `$S$ dominates the graph, but it has ${a.S.length} vertices, and there is a dominating set with ${k}. Find a smaller one.`};
      return {ok: true};
    }
  };

  // Queens on an n x n board. Squares are named a1 to h8 (files a, b, ..., ranks 1 to n from the bottom).
  GW.queens = {
    sq: (n, f, r) => String.fromCharCode(97 + f) + (r + 1),
    parse: s => [s.charCodeAt(0) - 97, +s.slice(1) - 1],
    attacks: (a, b) => { const [f1, r1] = GW.queens.parse(a), [f2, r2] = GW.queens.parse(b); return f1 === f2 || r1 === r2 || Math.abs(f1 - f2) === Math.abs(r1 - r2); },
    uncovered(n, Q) { const out = []; for (let r = n - 1; r >= 0; r--) for (let f = 0; f < n; f++) { const s = GW.queens.sq(n, f, r); if (!Q.some(q => GW.queens.attacks(q, s))) out.push(s); } return out; }
  };
  const QUEEN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18h16l1.5-10-5 4L12 5l-4.5 7-5-4z"/><rect x="4" y="19" width="16" height="2.5" rx="1"/></svg>';
  // Draw a board in el. Q: squares with queens. onTap(square) makes it interactive.
  GW.board = function (el, n, Q, onTap) {
    const b = h('div', 'board');
    b.style.gridTemplateColumns = `repeat(${n}, 1fr)`;
    b.setAttribute('role', onTap ? 'group' : 'img');
    if (!onTap) b.setAttribute('aria-label', `A ${n} by ${n} chessboard with queens on ${Q.join(', ')}`);
    el.appendChild(b);
    function paint(Q) {
      const cov = new Set();
      for (let r = 0; r < n; r++) for (let f = 0; f < n; f++) { const s = GW.queens.sq(n, f, r); if (Q.some(q => GW.queens.attacks(q, s))) cov.add(s); }
      let html = '';
      for (let r = n - 1; r >= 0; r--) for (let f = 0; f < n; f++) {
        const s = GW.queens.sq(n, f, r), q = Q.includes(s), dark = (f + r) % 2 === 0;
        const cls = 'sq' + (dark ? ' dk' : '') + (q ? ' q' : cov.has(s) ? ' cov' : Q.length ? ' open' : '');
        const lab = `${s}, ${q ? 'queen' : cov.has(s) ? 'attacked' : 'not attacked'}`;
        html += onTap ? `<button type="button" class="${cls}" data-s="${s}" aria-label="${lab}">${q ? QUEEN : ''}</button>` : `<span class="${cls}">${q ? QUEEN : ''}</span>`;
      }
      b.innerHTML = html;
    }
    if (onTap) b.addEventListener('click', e => { const t = e.target.closest('[data-s]'); if (t) onTap(t.dataset.s); });
    paint(Q);
    return {paint, el: b};
  };

  // Place queens so that every square is occupied or attacked. ex.n: board size; ex.queens: number allowed.
  GW.ex.board = {
    render(el, ex, ctx) {
      let Q = [], locked = false;
      const wrap = h('div', 'boardwrap');
      el.appendChild(wrap);
      const status = h('div', 'gstatus');
      status.setAttribute('aria-live', 'polite');
      el.appendChild(status);
      el.appendChild(h('div', 'note', ex.note || 'Tap a square to place a queen, and tap it again to remove it. Squares a queen attacks are shaded.'));
      const bd = GW.board(wrap, ex.n, Q, s => { if (locked) return; Q.includes(s) ? Q.splice(Q.indexOf(s), 1) : Q.push(s); paint(); ctx.onChange(); });
      function paint() {
        bd.paint(Q);
        const left = GW.queens.uncovered(ex.n, Q).length;
        status.innerHTML = `<span>Queens: <b>${Q.length}</b> &nbsp;Squares not covered: <b${left && Q.length ? ' style="color:var(--red)"' : ''}>${left}</b></span>` + (Q.length && !locked ? '<button type="button" class="btn link">Clear</button>' : '');
        const c = status.querySelector('button');
        if (c) c.addEventListener('click', () => { Q = []; paint(); ctx.onChange(); });
      }
      paint();
      return {
        ready: () => Q.length > 0,
        answer: () => Q.slice(),
        lock: (on = true) => { locked = on; paint(); },
        reveal() { Q = ex.answer.slice(); locked = true; paint(); }
      };
    },
    check(ex, Q) {
      const left = GW.queens.uncovered(ex.n, Q);
      if (left.length) return {ok: false, msg: `${left.length === 1 ? 'One square is' : left.length + ' squares are'} not covered${left.length ? `, for example ${left[0]}` : ''}. Every square must hold a queen or be attacked by one.`};
      if (Q.length > ex.queens) return {ok: false, msg: `Every square is covered, but you used ${Q.length} queens. It can be done with ${ex.queens}.`};
      return {ok: true};
    }
  };

  // A cube drawn as a flat net: f = {top, left, front, right, back, bottom}, each a color letter R, G, B or W.
  // Opposite faces: top and bottom, left and right, front and back.
  const CUBE = {R: 'red', G: 'green', B: 'blue', W: 'white'};
  GW.cubeNet = function (el, f, alt) {
    const cell = (k, pos) => `<span class="face c${f[k]}" style="grid-area:${pos}" title="${CUBE[f[k]]}">${f[k]}</span>`;
    const d = h('div', 'net');
    d.setAttribute('role', 'img');
    d.setAttribute('aria-label', alt || `Cube net: top ${CUBE[f.top]}, left ${CUBE[f.left]}, front ${CUBE[f.front]}, right ${CUBE[f.right]}, back ${CUBE[f.back]}, bottom ${CUBE[f.bottom]}`);
    d.innerHTML = cell('top', '1/2') + cell('left', '2/1') + cell('front', '2/2') + cell('right', '2/3') + cell('back', '2/4') + cell('bottom', '3/2');
    el.appendChild(d);
    return d;
  };

  // Lights Out: tapping a vertex switches it and its neighbors. ex.start: vertices lit at the start (default all).
  // Accepted when every light is off (ex.check(on, presses, g) can replace this). ex.answer: vertices to press.
  GW.ex.lights = {
    render(el, ex, ctx) {
      const box = h('div', 'fig');
      canvas(el, ex, ctx, box);
      const status = h('div', 'gstatus');
      status.setAttribute('aria-live', 'polite');
      el.appendChild(status);
      el.appendChild(h('div', 'note', ex.note || 'Tap a vertex to press it: it switches itself and each of its neighbors (on becomes off, off becomes on). Lit vertices are yellow.'));
      const G = {V: ex.graph.vertices.map(v => String(v.id)), E: ex.graph.edges.map(GW.edgeKey)};
      const start = (ex.start || G.V).map(String);
      let on = new Set(start), presses = [], locked = false;
      const press = v => { [v].concat(GW.G.nbrs(G, v)).forEach(x => on.has(x) ? on.delete(x) : on.add(x)); presses.push(v); };
      const g = GW.graph(box, ex.graph, {mode: 'tap', label: ex.alt, onTap: v => { if (locked) return; press(v); paint(); ctx.onChange(); }});
      function paint() {
        g.setColors(Object.fromEntries([...on].map(v => [v, 2])));
        status.innerHTML = `<span>Lights on: <b>${on.size}</b> of ${G.V.length} &nbsp;Presses: <b>${presses.length}</b></span>` + (presses.length && !locked ? '<button type="button" class="btn link">Start again</button>' : '');
        const b = status.querySelector('button');
        if (b) b.addEventListener('click', () => { on = new Set(start); presses = []; paint(); ctx.onChange(); });
      }
      paint();
      return {
        ready: () => presses.length > 0,
        answer: () => ({on: [...on], presses: presses.slice(), g: G}),
        lock: (on2 = true) => { locked = on2; paint(); },
        reveal() { on = new Set(start); presses = []; ex.answer.forEach(v => press(String(v))); locked = true; paint(); }
      };
    },
    check(ex, a) {
      if (ex.check) { const r = ex.check(a.on, a.presses, a.g, GW.G); return r === true ? {ok: true} : {ok: false, msg: r}; }
      if (a.on.length) return {ok: false, msg: `${a.on.length === 1 ? 'One light is' : a.on.length + ' lights are'} still on. Remember that pressing a vertex twice undoes the first press.`};
      return {ok: true};
    }
  };

  // Paint some edges of a multigraph in ex.colors colors (default 2); edges may stay unpainted.
  // ex.check(classes, g, A) gets {1: [i, ...], 2: [...]} with i the index of the edge in ex.graph.edges.
  GW.ex.factors = {
    render(el, ex, ctx) {
      const k = ex.colors || 2, names = ex.names || GW.paintNames.slice(0, k);
      const box = h('div', 'fig');
      canvas(el, ex, ctx, box);
      const status = h('div', 'gstatus');
      el.appendChild(status);
      el.appendChild(h('div', 'note', ex.note || `Tap an edge to paint it ${names[0]}; tap again for ${names.slice(1).join(', then ')}; one more tap clears it.`));
      const g = GW.graph(box, ex.graph, {mode: 'paint', colors: k, label: ex.alt, onChange: () => { paint(); ctx.onChange(); }});
      const classes = () => { const p = g.painting(), c = {}; for (let i = 1; i <= k; i++) c[i] = Object.keys(p).filter(e => p[e] === i).map(e => +e.slice(1)).sort((x, y) => x - y); return c; };
      function paint() {
        const c = classes(), n = Object.keys(g.painting()).length;
        status.innerHTML = `<span>Painted: <b>${n}</b> of ${ex.graph.edges.length} edges<span class="paintlist">${names.map((nm, i) => `<span>${swatch(i + 1)}${nm} <b>${c[i + 1].length}</b></span>`).join('')}</span></span>` +
          (n ? '<button type="button" class="btn link">Clear</button>' : '');
        const b = status.querySelector('button');
        if (b) b.addEventListener('click', () => g.clear());
      }
      paint();
      return {
        ready: () => Object.keys(g.painting()).length > 0,
        answer: () => classes(),
        lock: (on = true) => { g.lock(on); const b = status.querySelector('button'); if (b) b.hidden = on; },
        reveal() { const p = {}; ex.answer.forEach((list, i) => list.forEach(j => { p['m' + j] = i + 1; })); g.setPaintKeys(p); paint(); const b = status.querySelector('button'); if (b) b.hidden = true; }
      };
    },
    check(ex, a) { const r = ex.check(a, GW.G); return r === true ? {ok: true} : {ok: false, msg: r}; }
  };

  GW.ex.build = {
    render(el, ex, ctx) {
      const box = h('div', 'fig');
      const grid = canvas(el, ex, ctx, box);
      // ex.showComplement: a second drawing beside the canvas shows the complement of the student's graph as it grows.
      let comp = null;
      if (ex.showComplement) {
        const cell = h('div'), cbox = h('div', 'fig');
        cell.appendChild(cbox);
        cell.appendChild(h('div', 'cap', GW.mi(ex.complementCaption || 'Its complement')));
        grid.appendChild(cell);
        grid.classList.add('pair');
        comp = GW.graph(cbox, Object.assign({}, ex.graph, {edges: []}), {mode: 'view', label: 'The complement of your graph'});
      }
      const status = h('div', 'gstatus');
      el.appendChild(status);
      el.appendChild(h('div', 'note', ex.graph.directed
        ? 'Tap the vertex where an arc starts, then the vertex where it ends. Tap the same two again (or tap the arc) to remove it.'
        : 'Tap one vertex, then another, to add the edge between them. Tap the same two again (or tap the edge) to remove it.'));
      const g = GW.graph(box, ex.graph, {mode: 'build', label: ex.alt, onChange: () => { paint(); ctx.onChange(); }});
      function paint() {
        if (comp) {
          const V = g.vertices(), have = new Set(g.edges()), ce = [];
          for (let i = 0; i < V.length; i++) for (let j = i + 1; j < V.length; j++) { const k = GW.ekey(V[i], V[j]); if (!have.has(k)) ce.push(k); }
          comp.setAdded(ce);
        }
        const m = g.edges().length;
        const unit = ex.graph.directed ? (m === 1 ? 'arc' : 'arcs') : (m === 1 ? 'edge' : 'edges');
        status.innerHTML = `<span>Size so far: <b>${m}</b> ${unit}</span>` + (g.added().size ? '<button type="button" class="btn link">Clear</button>' : '');
        const c = status.querySelector('button');
        if (c) c.addEventListener('click', () => g.clear());
      }
      paint();
      return {
        ready: () => g.added().size > 0 || ex.allowEmpty,
        answer: () => ({V: g.vertices(), E: g.edges()}),
        lock: (on = true) => { g.lock(on); const c = status.querySelector('button'); if (c) c.hidden = on; },
        reveal() { g.setAdded(ex.answer.map(ex.graph.directed ? GW.arcKey : GW.edgeKey)); paint(); const c = status.querySelector('button'); if (c) c.hidden = true; }
      };
    },
    check(ex, a) {
      const r = ex.check(a, GW.G);
      return r === true ? {ok: true} : {ok: false, msg: r};
    }
  };
}

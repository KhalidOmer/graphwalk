/* Graphwalk app: home page (the course line), lesson player and review. Routes: #home, #lesson-1-1, #review. */
{
  const app = document.getElementById('app');
  const S = GW.store;
  // Inside Claude, saving a file goes through the page's "downloads" capability; elsewhere this is null.
  const downloads = window.claude && window.claude.use ? window.claude.use('downloads').catch(() => null) : Promise.resolve(null);
  const C = GW.course;
  const allLessons = C.units.flatMap(u => (u.lessons || []).map(l => ({...l, unit: u})));
  const written = l => !!GW.lessons[l.id];
  // Optional lessons (optional: true in course.js) are on the map but are skipped by "Continue" and left out of the counts.
  const core = l => !l.optional;
  const nextLesson = () => allLessons.find(l => core(l) && written(l) && !S.isDone(l.id)) || null;
  const logo = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 24 L16 8 L26 22 Z" fill="none" stroke="var(--ahead)" stroke-width="3" stroke-linejoin="round"/><path d="M6 24 L16 8 L26 22" fill="none" stroke="var(--cobalt)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6" cy="24" r="4" fill="var(--cobalt)"/><circle cx="16" cy="8" r="4" fill="var(--cobalt)"/><circle cx="26" cy="22" r="4.2" fill="var(--vfill)" stroke="var(--cobalt)" stroke-width="2.4"/></svg>`;

  // Each unit's state for the course graph: done, here (next stop), part (started), open or later (not written),
  // with f, the share of its lessons finished and d and t, the counts.
  function unitStates() {
    const nxt = nextLesson(), here = nxt ? nxt.unit.n : null;
    return C.units.map(u => {
      const ls = u.lessons || [], req = ls.filter(core);
      const d = req.filter(l => S.isDone(l.id)).length;
      return {s: req.length && d === req.length ? 'done' : u.n === here ? 'here' : d ? 'part' : ls.some(written) ? 'open' : 'later', f: req.length ? d / req.length : 0, d, t: req.length};
    });
  }

  function topBar() {
    const m = S.get();
    return `<header class="top"><a class="brand" href="#home">${logo}Graphwalk</a>
      <span class="chip"><b>${m.xp}</b> points</span>
      <span class="chip hide-s"><b>${S.streak()}</b>-day streak</span>
      <a class="chip" href="#review">Review <b>${m.missed.length}</b></a></header>`;
  }

  /* ---------- home ---------- */
  function home() {
    document.title = 'Graphwalk';
    const m = S.get();
    const nxt = nextLesson();
    const doneCount = allLessons.filter(l => core(l) && S.isDone(l.id)).length;
    const writtenCount = allLessons.filter(l => core(l) && written(l)).length;
    const here = nxt ? nxt.unit.n : null;

    const unitState = unitStates();

    // The headline speaks to the student: what Graphwalk is on a first visit, then where they are.
    const fresh = !doneCount && !m.xp;
    const streak = S.streak();
    const lessonsLine = `${doneCount} of ${writtenCount} ${writtenCount === 1 ? 'lesson' : 'lessons'} finished<span class="only-s">${streak ? `, ${streak}-day streak` : ''}</span>`;
    const intro = fresh
      ? `<h1>Learn graph theory by working on the graphs</h1>
         <p>One section of the book at a time: a few short ideas, then exercises you solve on the drawings themselves, by tapping vertices, picking edges and building your own. Every answer is checked as you go.</p>`
      : nxt
        ? `<h1>${GW.esc(nxt.unit.title)}</h1><p>You are on unit ${nxt.unit.n} of ${C.units.length}, with ${lessonsLine}.</p>`
        : `<h1>You have walked the whole course</h1><p>${lessonsLine}. New lessons are added one unit at a time.</p>`;

    const stations = C.units.map(u => {
      const ls = u.lessons || [], req = ls.filter(core);
      const d = req.filter(l => S.isDone(l.id)).length;
      // Colour the line only as far as the student has walked without gaps (optional lessons do not count).
      let walked = 0; while (walked < req.length && S.isDone(req[walked].id)) walked++;
      const fill = req.length ? Math.round(100 * walked / req.length) : 0;
      const cls = ['st', u.n === here ? 'here' : '', req.length && d === req.length ? 'walked' : '', ls.some(written) ? '' : 'later'].join(' ');
      const numbered = req.filter(l => l.sec);
      const first = numbered.length ? numbered[0].sec : '', last = numbered.length ? numbered[numbered.length - 1].sec : '';
      const secs = !numbered.length ? '' : first === last ? `, Section ${first}` : `, Sections ${first} to ${last}`;
      const stops = ls.length ? `<ol class="stops">${ls.map(l => {
        if (!written(l)) return `<li class="stop locked"><div><span>${l.sec ? l.sec + ' ' : ''}${GW.esc(l.title)}</span><span class="s">Not written yet</span></div></li>`;
        const done = S.isDone(l.id);
        const isNext = nxt && nxt.id === l.id;
        const status = done ? (GW.lessons[l.id].selfStudy ? 'Done' : `Done, ${m.done[l.id].pts}&nbsp;pts`) : isNext ? 'Next stop' : 'Open';
        return `<li class="stop ${done ? 'done' : ''} ${isNext ? 'here' : ''}${l.optional ? ' optional' : ''}"><a href="#lesson-${l.id}"><span class="t">${l.sec ? l.sec + ' ' : ''}${GW.esc(l.title)}${l.optional ? ' <span class="tag">Optional</span>' : ''}</span><span class="s">${status}</span></a></li>`;
      }).join('')}</ol>` : '';
      return `<li class="${cls}" id="unit-${u.n}" style="--fill:${fill}%"><span class="ring" aria-hidden="true">${u.n}</span>
        <div class="head"><h3>${GW.esc(u.title)}</h3><div class="ref">Chapter ${u.n}${secs}</div>
        <p class="ref">${GW.esc(u.about)}</p></div>${stops}</li>`;
    }).join('');

    const nextCard = nxt
      ? `<div class="next"><div class="lab">Next stop: ${nxt.sec ? 'Section ' + nxt.sec : 'end of Unit ' + nxt.unit.n}</div><h3>${GW.esc(nxt.title)}</h3>
          <p>${GW.lessons[nxt.id].blurb ? GW.esc(GW.lessons[nxt.id].blurb) : `${GW.lessons[nxt.id].ideas.length} short ideas, then ${GW.lessons[nxt.id].exercises.length} exercises.`}</p>
          <a class="btn" href="#lesson-${nxt.id}">${S.isDone(nxt.id) ? 'Go again' : doneCount ? 'Continue' : 'Start learning'}</a></div>`
      : `<div class="next"><div class="lab">All caught up</div><h3>You have finished every lesson written so far.</h3><p>New lessons are added one unit at a time.</p></div>`;

    const rev = m.missed.length
      ? `<ul class="revlist">${m.missed.slice(0, 5).map(x => { const L = GW.lessons[x.l]; const e = L && L.exercises.find(y => y.id === x.e); return e ? `<li><span>${L.sec ? 'Section ' + L.sec : GW.esc(L.title)}: ${GW.esc(e.name || 'exercise')}</span></li>` : ''; }).join('')}</ul>
         <p style="margin-top:10px"><a class="btn ghost" href="#review">Practice ${m.missed.length === 1 ? 'it' : 'them'} again</a></p>`
      : `<p>Nothing to review. Exercises you miss are saved here so you can try them again later.</p>`;

    app.innerHTML = topBar() + `
      <main class="home">
        <div class="intro">${intro}
          <div class="cg" role="group" aria-label="The course as a graph: one vertex for each unit, ${doneCount} of ${writtenCount} lessons finished"></div>
          <p class="cg-cap">${fresh ? `The course: ${C.units.length} units, one vertex each. Your walk through it will be drawn in brown.` : `Each vertex is a unit; its ring fills as you finish its lessons. Select one to jump to it.`}</p></div>
        <aside class="side">
          ${nextCard}
          <div class="box${m.missed.length ? '' : ' empty'}"><h3>Review</h3>${rev}</div>
          <div class="box how"${fresh ? '' : ' hidden'}><h3>How it works</h3><ul>
            <li>Each lesson follows one section of the book.</li>
            <li>Wrong answers cost nothing: try again, or ask for a hint.</li>
            <li>A first-try answer with no hints earns 10 points; any other correct answer earns 5.</li>
          </ul></div>
        </aside>
        <ol class="line" aria-label="Course map">${stations}</ol>
      </main>
      <footer class="foot" id="about">
        <section><h3>About Graphwalk</h3>
          <p>Interactive lessons in graph theory, created by Khalid Hassan. They follow the sections of Gary Chartrand and Ping Zhang, <i>A First Course in Graph Theory</i> (Dover, 2012), and are meant to be used alongside it. Not affiliated with or endorsed by the authors or the publisher. Inspired by <a href="https://learntoprove.org">learntoprove.org</a>.</p>
          <p>Written with Claude, an AI model made by Anthropic, under the author's direction; the mathematics is being reviewed by the author.</p></section>
        <section><h3>Your progress</h3>
          <p>Saved in this browser only. To take it to another browser or keep a copy, save it to a file.</p>
          <div class="acts-list">
            <button type="button" class="btn link" id="export">Save progress to a file</button>
            <button type="button" class="btn link" id="import">Load progress from a file</button>
            <button type="button" class="btn link" id="reset">Reset my progress</button>
          </div>
          <input type="file" id="importfile" accept=".json,application/json" hidden>
          <p class="ref" id="ionote" role="status"></p></section>
        <section><h3>Source and license</h3>
          <p>Found a mistake? <a href="https://github.com/KhalidOmer/graphwalk/issues">Report it on GitHub</a>.</p>
          <p>Lessons: <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>. Code: MIT.</p>
          <p>Source: <a href="https://github.com/KhalidOmer/graphwalk">github.com/KhalidOmer/graphwalk</a></p></section>
      </footer>`;

    courseGraph(app.querySelector('.cg'), unitState);

    const note = msg => { document.getElementById('ionote').textContent = msg; };
    document.getElementById('export').addEventListener('click', async () => {
      const t = new Date(), today = [t.getFullYear(), String(t.getMonth() + 1).padStart(2, '0'), String(t.getDate()).padStart(2, '0')].join('-');   // local date
      const filename = `graphwalk-progress-${today}.json`, data = S.exportText();
      const dl = await downloads;
      if (!dl) {   // outside Claude (for example GitHub Pages): an ordinary browser download
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([data], {type: 'application/json'}));
        a.download = filename; a.click(); URL.revokeObjectURL(a.href);
        return note('Progress saved to ' + filename + '.');
      }
      try { await dl.save({filename, data}); note('Progress saved to ' + filename + '.'); }
      catch (e) { note(e && e.code === 'declined' ? 'Not saved.' : 'This page cannot save files here. Open it in a browser on a computer and try again.'); }
    });
    const file = document.getElementById('importfile');
    document.getElementById('import').addEventListener('click', () => file.click());
    file.addEventListener('change', async () => {
      if (!file.files[0]) return;
      try { const n = S.importText(await file.files[0].text()); home(); note(`Progress loaded from the file (${n} finished ${n === 1 ? 'lesson' : 'lessons'}), merged with this browser's.`); }
      catch (e) { note('That file is not a Graphwalk progress file.'); }
    });

    const r = document.getElementById('reset');
    r.addEventListener('click', () => {
      if (r.dataset.armed) { S.reset(); home(); return; }
      r.dataset.armed = '1';
      r.textContent = 'Tap again to erase all progress';
    });
  }

  /* The course drawn as a graph, a strip of triangles like the logo: unit i is joined to units i+1 and i+2.
     The zigzag i to i+1 is the route; the part already walked is brown. Each unit's ring fills as its lessons are
     finished, and the next stop has a yellow halo. On a phone the strip folds into two rows (units 1-7, then 8-13). */
  // opts.still: a picture only (no links to the units); opts.grow {i, from}: unit i's ring fills from the share `from`
  // (the finish screen); opts.label: the text by the next stop.
  let cgObserver = null;
  function courseGraph(box, state, opts = {}) {
    if (cgObserver) cgObserver.disconnect();
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    box.appendChild(svg);
    const n = state.length;
    const word = {done: 'finished', here: 'next stop', part: 'started', open: 'not started', later: 'not written yet'};
    const draw = () => {
      const W = box.clientWidth;
      if (!W) return;
      const narrow = W < 560, rows = narrow ? 2 : 1, k = Math.ceil(n / rows);
      const r = narrow ? 15 : 22, dy = narrow ? 50 : 72, px = r + 8, gap = 2 * r + 46;
      const step = (W - 2 * px) / (k - 1);
      const strip = i => Math.floor(i / k);
      const P = i => {
        const s = strip(i), j = i - s * k, col = s % 2 ? k - 1 - j : j;
        return [px + col * step, 32 + r + s * (dy + gap) + (j % 2 ? dy : 0)];
      };
      const H = 32 + r + (rows - 1) * (dy + gap) + dy + r + 32;
      box.style.height = H + 'px';
      svg.classList.toggle('big', !narrow);
      const st = i => state[i].s;
      const walked = i => st(i) === 'done' && ['done', 'here', 'part'].includes(st(i + 1));
      let out = '';
      for (let i = 0; i + 2 < n; i++) if (strip(i) === strip(i + 2)) { const [a, b] = [P(i), P(i + 2)]; out += `<line class="rail" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`; }
      for (let i = 0; i + 1 < n; i++) { const [a, b] = [P(i), P(i + 1)]; out += `<line class="zig${walked(i) ? ' on' : ''}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`; }
      C.units.forEach((u, i) => {
        const [x, y] = P(i), {s, f} = state[i], c = 2 * Math.PI * r;
        const part = s !== 'done' && f > 0 ? `, ${Math.round(100 * f)}% of its lessons finished` : '';
        const grow = opts.grow && opts.grow.i === i;
        const link = opts.still ? 'aria-hidden="true"' : `tabindex="0" role="link" aria-label="Unit ${u.n}, ${GW.esc(u.title)}, ${word[s]}${part}"`;
        out += `<g class="u ${s}${grow && s === 'done' ? ' pop' : ''}" data-n="${u.n}" ${link}><title>${GW.esc(u.title)}</title>
          ${s === 'here' ? `<circle class="halo" cx="${x}" cy="${y}" r="${r + 8}"/>` : ''}<circle class="b" cx="${x}" cy="${y}" r="${r}"/>
          ${part ? `<circle class="arc${grow ? ' grow' : ''}" cx="${x}" cy="${y}" r="${r}" stroke-dasharray="${(f * c).toFixed(1)} ${c.toFixed(1)}"${grow ? ` style="--from:${(opts.grow.from * c).toFixed(1)}px"` : ''} transform="rotate(-90 ${x} ${y})"/>` : ''}
          <text x="${x}" y="${y + 1}">${u.n}</text></g>`;
      });
      const h = state.findIndex(u => u.s === 'here');
      if (h >= 0) {
        const [x, y] = P(h), below = (h - strip(h) * k) % 2, anchor = x < W * 0.15 ? 'start' : x > W * 0.85 ? 'end' : 'middle';
        out += `<text class="lab" text-anchor="${anchor}" x="${anchor === 'start' ? x - r : anchor === 'end' ? x + r : x}" y="${below ? y + r + 26 : y - r - 16}">${GW.esc(opts.label || 'You are here')}</text>`;
      }
      svg.innerHTML = out;
    };
    const jump = g => { const li = document.getElementById('unit-' + g.dataset.n); if (li) li.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}); };
    if (!opts.still) {
      svg.addEventListener('click', e => { const g = e.target.closest('.u'); if (g) jump(g); });
      svg.addEventListener('keydown', e => { const g = e.target.closest('.u'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); jump(g); } });
    }
    // Redraw only when the width changes (drawing sets the height), so the finish screen's animation plays once.
    let lastW = 0;
    cgObserver = new ResizeObserver(() => { if (box.clientWidth !== lastW) { lastW = box.clientWidth; draw(); } });
    cgObserver.observe(box);
  }

  /* ---------- lesson and review player ---------- */
  function player(cfg) {
    // cfg: {title, steps:[{kind:'idea',idea}|{kind:'ex',ex,lessonId}], onDone(stats)}
    const steps = cfg.steps.concat([{kind: 'done'}]);
    const nIdeas = steps.filter(s => s.kind === 'idea').length;
    const nEx = steps.filter(s => s.kind === 'ex').length;
    let i = 0, pts = 0, firstTry = 0;
    const marks = [];

    app.innerHTML = `<div class="lesson">
      <div class="lbar"><a class="x" href="#home" aria-label="Leave the lesson">&times;</a><div class="prog" role="progressbar" aria-label="Lesson progress"><i></i></div><span class="step"></span><span class="chip"><b id="pts">0</b> pts</span></div>
      <div class="scroller"><div class="stage" tabindex="-1"></div></div>
      <div class="abar"><div class="fb" aria-live="polite"><div class="in"></div></div><div class="acts"></div></div>
    </div>`;
    const stage = app.querySelector('.stage');
    const scroller = app.querySelector('.scroller');
    const fb = app.querySelector('.fb');
    const acts = app.querySelector('.acts');
    const bar = app.querySelector('.prog i');
    const stepEl = app.querySelector('.lbar .step');   // "Idea 2 of 4", "Practice 3 of 7": where the student is in the lesson

    const btn = (label, cls, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn ' + cls; b.textContent = label; b.addEventListener('click', fn); return b; };
    const feedback = (kind, title, body) => {
      fb.className = 'fb show ' + kind;
      fb.querySelector('.in').innerHTML = `<strong>${title}</strong>${body ? GW.md(body) : ''}`;
    };
    const hideFeedback = () => { fb.className = 'fb'; };

    function go(n) {
      i = n;
      hideFeedback();
      acts.innerHTML = '';
      stage.innerHTML = '';
      bar.style.width = Math.round(100 * i / (steps.length - 1)) + '%';
      bar.parentElement.setAttribute('aria-valuenow', String(Math.round(100 * i / (steps.length - 1))));
      const s = steps[i];
      if (s.kind === 'idea') idea(s);
      else if (s.kind === 'ex') exercise(s);
      else finish();
      scroller.scrollTop = 0;
      stage.focus({preventScroll: true});
    }

    function idea(s) {
      const k = steps.slice(0, i + 1).filter(x => x.kind === 'idea').length;
      stepEl.textContent = `Idea ${k} of ${nIdeas}`;
      stage.innerHTML = `<h2>${GW.mi(s.idea.title)}</h2><div class="prose">${GW.md(s.idea.body)}</div>`;
      if (s.idea.figures) GW.figures(stage, s.idea.figures);
      if (s.idea.after) stage.insertAdjacentHTML('beforeend', `<div class="prose">${GW.md(s.idea.after)}</div>`);
      stage.insertAdjacentHTML('beforeend', `<div class="dots" aria-hidden="true">${Array.from({length: nIdeas}, (_, j) => `<i class="${j === k - 1 ? 'on' : ''}"></i>`).join('')}</div>`);
      if (i > 0) acts.appendChild(btn('Back', 'ghost', () => go(i - 1)));
      const firstEx = steps.findIndex(x => x.kind === 'ex');
      if (k < nIdeas && firstEx > 0) acts.appendChild(btn('Skip to practice', 'link', () => go(firstEx)));
      const sp = document.createElement('span'); sp.className = 'grow'; acts.appendChild(sp);
      acts.appendChild(btn(k < nIdeas ? 'Next' : 'Start practice', 'primary', () => go(i + 1)));
    }

    function exercise(s) {
      const ex = s.ex;
      const T = GW.ex[ex.type];
      const k = steps.slice(0, i + 1).filter(x => x.kind === 'ex').length;
      let tries = 0, hints = 0, settled = false;
      const kindLabel = ex.type === 'own' ? 'Try it on your own' : `${cfg.review ? 'Review' : 'Practice'} ${k} of ${nEx}`;
      stepEl.textContent = ex.type === 'own' ? 'On your own' : kindLabel;
      stage.innerHTML = `${ex.type === 'own' ? `<span class="kind">${kindLabel}</span>` : ''}<div class="prose">${GW.md(ex.prompt)}</div>`;
      const figGrid = ex.figures ? GW.figures(stage, ex.figures) : null;
      const area = document.createElement('div');
      stage.appendChild(area);
      const hintBox = document.createElement('div');
      hintBox.className = 'hints';
      stage.appendChild(hintBox);

      const hintBtn = btn('Hint', 'ghost', () => {
        if (hints >= (ex.hints || []).length) return;
        hintBox.insertAdjacentHTML('beforeend', `<div class="hint">${GW.md(ex.hints[hints])}</div>`);
        hints++;
        hintBtn.textContent = hints < ex.hints.length ? 'Another hint' : 'No more hints';
        hintBtn.disabled = hints >= ex.hints.length;
      });
      if (!(ex.hints || []).length) hintBtn.hidden = true;
      const sp = document.createElement('span'); sp.className = 'grow';
      let onMain = () => check();
      const checkLabel = ex.checkLabel || 'Check';
      const main = btn(checkLabel, 'primary', () => onMain());
      acts.append(hintBtn, sp, main);

      let waiting = false;
      const handle = T.render(area, ex, {figs: figGrid, onChange: () => { if (!settled && !waiting) main.disabled = !handle.ready(); }, submit: () => { if (!main.disabled) main.click(); }});
      main.disabled = !handle.ready();

      function settle(gained) {
        settled = true;
        handle.lock(true);
        hintBtn.hidden = true;
        pts += gained;
        app.querySelector('#pts').textContent = pts;
        acts.querySelectorAll('.link').forEach(x => x.remove());
        main.textContent = 'Continue';
        main.disabled = false;
        onMain = () => go(i + 1);
        setTimeout(() => main.focus(), 0);
      }

      function check() {
        const r = T.check(ex, handle.answer());
        if (r.self) {
          // Self-assessed work: no points; "not yet" goes to the review list, anything else clears it.
          marks.push(r.miss ? 'later' : 'clean');
          if (r.miss) S.miss(s.lessonId, ex.id); else S.unmiss(s.lessonId, ex.id);
          feedback('ok', r.title, r.msg);
          settle(0);
          return;
        }
        if (r.ok) {
          const clean = tries === 0 && hints === 0;
          if (clean) firstTry++;
          marks.push(clean ? 'clean' : 'later');
          if (cfg.review || clean) S.unmiss(s.lessonId, ex.id);
          const gained = cfg.review ? 5 : clean ? 10 : 5;
          feedback('ok', clean ? 'Correct' : 'Correct, well done for sticking with it', ex.explain);
          settle(gained);
          return;
        }
        tries++;
        if (tries === 1 && !cfg.review) S.miss(s.lessonId, ex.id);
        feedback('no', 'Not quite', r.msg || 'Look again and try once more.');
        handle.lock(true);
        waiting = true;
        main.textContent = 'Try again';
        main.disabled = false;
        onMain = () => {
          hideFeedback();
          handle.lock(false);
          waiting = false;
          main.textContent = checkLabel;
          main.disabled = !handle.ready();
          onMain = () => check();
        };
        if (tries >= 2 && !acts.querySelector('.link')) {
          const show = btn('Show solution', 'link', () => {
            handle.lock(false);
            handle.reveal();
            marks.push('shown');
            feedback('ok', 'Solution', ex.explain);
            settle(0);
          });
          acts.insertBefore(show, sp);
        }
      }
    }

    function finish() {
      stepEl.textContent = '';
      const best = nEx * (cfg.review ? 5 : 10);
      cfg.onDone && cfg.onDone(pts);
      if (cfg.selfStudy) {
        stage.innerHTML = `<div class="done"><h2>${GW.esc(cfg.doneTitle || 'Done')}</h2>
          <p class="ref" style="margin-top:10px">Your draft is saved in this browser, so you can come back and improve it.</p><div class="row"></div></div>`;
        const row0 = stage.querySelector('.row');
        const a0 = document.createElement('a'); a0.className = 'btn primary'; a0.href = '#home'; a0.textContent = 'Back to the course map';
        row0.appendChild(a0);
        bar.style.width = '100%';
        return;
      }
      const trail = marks.map(k => `<i class="${k}"></i>`).join('<b></b>');
      // After a lesson, the course graph shows this lesson's step: its unit's ring fills from where it was.
      const g = cfg.graph ? cfg.graph() : null;
      const where = g ? (() => { const u = C.units[g.grow.i], st = g.state[g.grow.i];
        return st.s === 'done' ? `Unit ${u.n}, ${GW.esc(u.title)}, is finished.` : `Unit ${u.n}, ${GW.esc(u.title)}: ${st.d} of ${st.t} lessons finished.`; })() : '';
      stage.innerHTML = `<div class="done">
        <h2>${GW.esc(cfg.doneTitle || 'Lesson complete')}</h2>
        <p class="score"><b>${pts}</b> of ${best} points. ${firstTry} of ${nEx} answered on the first try without hints.</p>
        ${g ? `<div class="cg fin"></div><p class="ref">${where}</p>` : ''}
        <div class="trail" aria-hidden="true">${trail}</div>
        <p class="legend">Each stop is one exercise. Filled: first try with no hints. Open: solved after a retry or a hint. Dashed: solution shown.</p>
        <div class="row"></div></div>`;
      if (g) courseGraph(stage.querySelector('.cg'), g.state, {still: true, grow: g.grow, label: 'Next'});
      const row = stage.querySelector('.row');
      const a = document.createElement('a'); a.className = 'btn ghost'; a.href = '#home'; a.textContent = 'Back to the course map';
      row.appendChild(a);
      if (!cfg.review && S.get().missed.length) { const v = document.createElement('a'); v.className = 'btn ghost'; v.href = '#review'; v.textContent = 'Practice the ones you missed'; row.appendChild(v); }
      if (cfg.next) { const b = document.createElement('a'); b.className = 'btn primary'; b.href = '#lesson-' + cfg.next.id; b.textContent = 'Next: ' + (cfg.next.sec ? cfg.next.sec + ' ' : '') + cfg.next.title; row.appendChild(b); }
      bar.style.width = '100%';
    }

    go(0);
  }

  function lesson(id) {
    const L = Object.hasOwn(GW.lessons, id) && GW.lessons[id];
    if (!L) { location.hash = 'home'; return; }
    document.title = 'Graphwalk ' + (L.sec || L.title);
    const idx = allLessons.findIndex(l => l.id === id);
    const after = allLessons.slice(idx + 1).find(l => core(l) && written(l));
    const ui = idx >= 0 ? C.units.indexOf(allLessons[idx].unit) : -1;
    let from = 0;
    player({
      steps: L.ideas.map(idea => ({kind: 'idea', idea})).concat(L.exercises.map(ex => ({kind: 'ex', ex, lessonId: id}))),
      onDone: pts => { if (ui >= 0) from = unitStates()[ui].f; S.finish(id, pts); },
      graph: ui >= 0 ? () => ({state: unitStates(), grow: {i: ui, from}}) : null,
      next: after || null,
      selfStudy: !!L.selfStudy,
      doneTitle: L.doneTitle || `Section ${L.sec} complete`
    });
  }

  function review() {
    document.title = 'Graphwalk review';
    const items = S.get().missed.map(x => { const L = GW.lessons[x.l]; const ex = L && L.exercises.find(e => e.id === x.e); return ex ? {kind: 'ex', ex, lessonId: x.l} : null; }).filter(Boolean).slice(0, 12);
    if (!items.length) {
      app.innerHTML = topBar() + `<main class="home" style="grid-template-columns:minmax(0,1fr)"><div class="intro"><h1>Review</h1><p>Nothing to review right now. Exercises you miss in a lesson are saved here.</p><p><a class="btn primary" href="#home">Back to the course map</a></p></div></main>`;
      return;
    }
    player({steps: items, review: true, onDone: pts => S.addPoints(pts), doneTitle: 'Review finished'});
  }

  function route() {
    const h = location.hash.replace(/^#/, '');
    window.scrollTo(0, 0);
    if (h.startsWith('lesson-')) lesson(h.slice(7));
    else if (h === 'review') review();
    else home();
  }
  window.addEventListener('hashchange', route);
  route();
}

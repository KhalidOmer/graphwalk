/* Graphwalk app: home page (the course map and its unit card), lesson player, reviews and word list. Routes: #home, #lesson-1-1, #review, #daily, #words. */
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

  // Each unit has its own color (light, dark) for its vertex, its stretch of the route, its lessons and its celebrations.
  // Blue is the app's color for buttons and the walked route, so no unit has a color close to it. Numbers on a unit color are white or ink, whichever reads at 4.5:1.
  const UNIT_COLORS = [['#4f7d2b', '#9cc46a'], ['#1d6e78', '#6cc0c7'], ['#7c4392', '#d6a8ea'], ['#b23a4c', '#f2909c'], ['#d39a12', '#ecbf4f'],
    ['#6b4433', '#c8a695'], ['#b84f14', '#f0955a'], ['#367d63', '#7cc7a9'], ['#a33d78', '#ec8fc2'], ['#b07a3c', '#d9a066'],
    ['#5b4a9e', '#ada0ea'], ['#736e1a', '#cfc86a'], ['#2e7d9a', '#7cc4de']];
  const lum = h => { const f = c => (c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; const [r, g, b] = [1, 3, 5].map(k => f(parseInt(h.slice(k, k + 2), 16))); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const unitVars = i => { const [l, d] = UNIT_COLORS[i % UNIT_COLORS.length]; return `--u:light-dark(${l},${d});--u-on:light-dark(${1.05 / (lum(l) + 0.05) >= 4.5 ? '#ffffff' : '#1a140e'},#0d1116)`; };
  const isDark = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; };
  const unitHex = i => UNIT_COLORS[i % UNIT_COLORS.length][isDark() ? 1 : 0];
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ease = p => p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;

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
    return `<header class="top"><a class="brand" href="#home">${logo}<span>Graphwalk</span></a>
      <span class="chip"><b>${m.xp}</b> <span class="hide-s">points</span><span class="only-s">pts</span></span>
      <span class="chip hide-s"><b>${S.streak()}</b>-day streak</span>
      <a class="chip" href="#words">Words</a>
      <a class="chip" href="#review">Review <b>${m.missed.length}</b></a></header>`;
  }

  // Set by "Save and leave" in a lesson; the home page shows it once, at the top.
  let savedNote = '';
  const tick = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9"/><path d="M5.5 10.4l3 3 6-6.6"/></svg>';

  // The place kept in a lesson the student left before the end, if the lesson still has the same number of steps.
  const halfOf = id => { const p = S.half(id), L = GW.lessons[id]; return p && L && p.of === L.ideas.length + L.exercises.length ? p : null; };
  const placeName = (L, p) => p.i < L.ideas.length ? `idea ${p.i + 1} of ${L.ideas.length}` : p.i < p.of ? `practice ${p.i - L.ideas.length + 1} of ${L.exercises.length}` : '';

  /* ---------- home ---------- */
  function home() {
    document.title = 'Graphwalk';
    const m = S.get();
    const nxt = nextLesson();
    const doneCount = allLessons.filter(l => core(l) && S.isDone(l.id)).length;
    const writtenCount = allLessons.filter(l => core(l) && written(l)).length;
    const here = nxt ? nxt.unit.n : null;
    // The big button goes on with the lesson the student left last, or else to the next stop.
    const leftId = Object.keys(m.half).reverse().find(id => !S.isDone(id) && halfOf(id));
    const left = leftId ? halfOf(leftId) : null;
    const go = left ? allLessons.find(l => l.id === leftId) : nxt;

    const unitState = unitStates();
    const got = unitState.filter(u => u.s === 'done').length;

    // The headline speaks to the student: what Graphwalk is on a first visit, then where they are.
    const fresh = !doneCount && !m.xp && !left;
    const streak = S.streak();
    const lessonsLine = `${doneCount} of ${writtenCount} ${writtenCount === 1 ? 'lesson' : 'lessons'} finished<span class="only-s">${streak ? `, ${streak}-day streak` : ''}</span>`;
    const intro = fresh
      ? `<h1>Learn graph theory by working on the graphs</h1>
         <p>One section of the book at a time: a few short ideas, then exercises you solve on the drawings themselves, by tapping vertices, picking edges and building your own. Every answer is checked as you go.</p>`
      : nxt
        ? `<p class="kick" style="${unitVars(C.units.indexOf(nxt.unit))}">Unit ${nxt.unit.n} of ${C.units.length}</p><h1>${GW.esc(nxt.unit.title)}</h1><p>${lessonsLine}.</p>`
        : `<h1>You have walked the whole course</h1><p>${lessonsLine}. The daily review keeps it fresh.</p>`;

    // The card under the map: one unit, how much of it is finished, its lessons, and what you can do after it.
    const stand = here ? C.units.findIndex(u => u.n === here) : doneCount ? C.units.length - 1 : 0;
    const showUnit = i => {
      const u = C.units[i], ls = u.lessons || [], {d, t} = unitState[i], secs = ls.filter(l => core(l) && l.sec).map(l => l.sec);
      const range = !secs.length ? '' : secs[0] === secs[secs.length - 1] ? `, Section ${secs[0]}` : `, Sections ${secs[0]} to ${secs[secs.length - 1]}`;
      const lessons = ls.map(l => {
        const name = `<span class="t">${l.sec ? l.sec + ' ' : ''}${GW.esc(l.title)}</span>`;
        if (!written(l)) return `<li class="later"><div><i></i>${name}<span class="s">Not written yet</span></div></li>`;
        const done = S.isDone(l.id), isNext = nxt && nxt.id === l.id;
        const status = done ? (GW.lessons[l.id].selfStudy ? 'Done' : `Done, ${m.done[l.id].pts}&nbsp;pts`) : halfOf(l.id) ? 'Started' : isNext ? 'Next' : l.optional ? 'Optional' : 'Open';
        return `<li class="${done ? 'done' : isNext ? 'now' : ''}"><a href="#lesson-${l.id}"><i>${done ? tick : ''}</i>${name}<span class="s">${status}</span></a></li>`;
      }).join('');
      const card = app.querySelector('.unit');
      card.style.cssText = unitVars(i);
      card.querySelector('.uh').innerHTML = `<span class="n" aria-hidden="true">${u.n}</span><div><h2><span class="sr">Unit ${u.n}: </span>${GW.esc(u.title)}</h2><p>${t && d === t ? `All ${t} lessons finished` : `${d} of ${t} ${t === 1 ? 'lesson' : 'lessons'} finished`}</p></div>`;
      card.querySelector('.ub').innerHTML = `<div class="ubar" aria-hidden="true"><i style="width:${t ? 100 * d / t : 0}%"></i></div>
        <p class="ref">Chapter ${u.n}${range}</p>
        <div class="uc"><section class="can"><h3>${t && d === t ? 'Now you can' : 'After this unit, you can'}</h3><ul>${u.can.map(x => `<li>${GW.esc(x)}</li>`).join('')}</ul></section>
          <section><h3>Lessons</h3><ul class="ls">${lessons}</ul></section></div>`;
    };

    const GL = go && GW.lessons[go.id], at = left && placeName(GL, left);
    const nextCard = go
      ? `<div class="next" style="${unitVars(C.units.indexOf(go.unit))}"><div class="nh"><span class="n">${go.sec || go.unit.n}</span><div><div class="lab">${left ? 'Where you left off' : 'Next stop'}</div><h2>${GW.esc(go.title)}</h2></div></div>
          <p>${left ? (left.pts ? `${left.pts} points so far in this lesson.` : 'Your place is saved.') : GL.blurb ? GW.esc(GL.blurb) : `${GL.ideas.length} short ideas, then ${GL.exercises.length} exercises.`}</p>
          <a class="btn primary" href="#lesson-${go.id}">${left ? (at ? `Continue at ${at}` : 'See your result') : doneCount ? 'Continue' : 'Start learning'}</a></div>`
      : `<div class="next"><div class="lab">Course complete</div><h2>You have finished every lesson.</h2><p>Five questions a day keep it fresh.</p>${dailyState().state === 'done' ? '' : '<a class="btn primary" href="#daily">Go to today\'s review</a>'}</div>`;

    const rev = dailyBox() + (m.missed.length
      ? `<h2>Exercises you missed</h2><ul class="revlist">${m.missed.slice(0, 5).map(x => { const L = GW.lessons[x.l]; const e = L && L.exercises.find(y => y.id === x.e); return e ? `<li><span>${L.sec ? 'Section ' + L.sec : GW.esc(L.title)}: ${GW.esc(e.name || 'exercise')}</span></li>` : ''; }).join('')}</ul>
         <p style="margin-top:10px"><a class="btn ghost" href="#review">Practice ${m.missed.length === 1 ? 'it' : 'them'} again</a></p>`
      : '');

    const saved = savedNote; savedNote = '';
    app.innerHTML = topBar() + `
      <main class="home">
        <div class="left">
          <div class="intro">${saved ? `<p class="saved" role="status">${tick}<span>${saved}</span></p>` : ''}${intro}</div>
          <div class="plate">
            <div class="cg" role="group" aria-label="The course map: ${C.units.length} units, ${doneCount} of ${writtenCount} lessons finished"></div>
            <section class="unit" id="unit" aria-label="The unit chosen on the map"><p class="tip">Select a stop on the map to see its lessons and what you will learn.</p><div class="uh" aria-live="polite"></div><div class="ub"></div></section>
          </div>
        </div>
        <aside class="side">
          ${nextCard}
          <div class="box${m.missed.length || doneCount ? '' : ' empty'}">${rev}</div>
          <div class="box stamps"><h2>Stamps</h2><p>${got ? `${got} of ${C.units.length} collected.` : 'None yet.'} ${got === C.units.length ? 'The whole set: well walked.' : 'Finish every lesson of a unit to collect its stamp.'}</p>
            <ul aria-label="Your stamps">${unitState.map((u, i) => `<li>${stampSvg(i, u.s === 'done')}<span aria-hidden="true">${C.units[i].n}</span></li>`).join('')}</ul></div>
          <div class="box how"${fresh ? '' : ' hidden'}><h2>How it works</h2><ul>
            <li>Each lesson follows one section of the book.</li>
            <li>Wrong answers cost nothing: try again, or ask for a hint.</li>
            <li>A first-try answer with no hints earns 10 points; any other correct answer earns 5.</li>
            <li>Tap "Save and leave" whenever you like: next time, the lesson opens where you stopped.</li>
          </ul></div>
        </aside>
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

    // The walker stands on the next stop; with everything finished, at the end of the course. The card opens on the unit
    // of the lesson the big button goes on with.
    const sel = go ? C.units.indexOf(go.unit) : stand;
    courseGraph(app.querySelector('.cg'), unitState, {walker: {at: stand, from: stand, flag: true}, sel, pick: showUnit});
    showUnit(sel);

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

  /* The course drawn as a graph: the zigzag from unit i to unit i+1 is the route, and the part already walked is yellow.
     Each unit's ring fills in the unit's color as its lessons are finished, and a finished unit is filled with its color.
     The next stop is yellow and the walker stands on it. On a phone the strip folds into two rows (units 1-7, then 8-13). */
  // opts.still: a picture only; opts.sel, opts.pick(i): the unit chosen at first, and what to do when another is chosen; opts.grow {i, from}: unit i's ring fills from the share `from`
  // (the finish screen); opts.label: the text by the next stop; opts.walker {at, from, cheer}: the walker walks from
  // unit `from` to unit `at` along the route, or with cheer, hops on the spot when the two are the same; with flag,
  // it holds a flag in the color of unit `at` (the home page).
  // The walker stands on the next stop; with every lesson finished, on the last unit.
  /* The course map is drawn as a small town: a street grid, parks, the Pregel river with a bridge where the route
     crosses it (Königsberg), and a landmark by three units: pines (4 Trees), brick houses (9 Planarity), lamps
     (13 Domination). A dashed footpath leads from unit 3 to a signpost, with a turn-off to each of the units whose lessons only build on units 1-3; it is a
     hint only (every unit stays open as before) and turns from faint to brown once unit 3 is finished. */
  const SHORTCUTS = [5, 7, 8, 10, 11, 12];   // units 6, 8, 9, 11, 12, 13
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const centre = (...q) => [q.reduce((t, p) => t + p[0], 0) / q.length, q.reduce((t, p) => t + p[1], 0) / q.length];
  const pine = ([x, y], s) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})"><rect x="-1" y="-3" width="2" height="4" fill="#6b4a2e"/><path d="M0 -17 L6 -7 H3.5 L7 -2 H-7 L-3.5 -7 H-6 Z" fill="#2f6b4a"/><path d="M0 -17 L6 -7 H3.5 L7 -2 H0 Z" fill="#23573b"/></g>`;
  const house = ([x, y], s, roof) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})"><rect x="-7" y="-10" width="14" height="11" fill="#d0603f"/><path d="M-8.5 -9.5 L0 -16 L8.5 -9.5Z" fill="${roof}"/><rect x="-5.1" y="-7" width="3.2" height="3.4" fill="#fbe7c3"/><rect x="1.9" y="-7" width="3.2" height="3.4" fill="#fbe7c3"/><rect x="-1.6" y="-3" width="3.2" height="4" fill="#7a2f1f"/></g>`;
  const lamp = ([x, y], s) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})"><circle cy="-17" r="8" fill="#ffe27a" opacity=".55"/><rect x="-.9" y="-16" width="1.8" height="17" fill="#24324a"/><path d="M-3.5 -16 H3.5 L2.5 -20 H-2.5Z" fill="#24324a"/><circle cy="-17.5" r="1.8" fill="#ffd23f"/></g>`;
  const balloon = ([x, y]) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><clipPath id="gw-balloon"><path d="M0 -14 C 11 -14, 13 -1, 3 9 H-3 C -13 -1, -11 -14, 0 -14Z"/></clipPath><g clip-path="url(#gw-balloon)">${['#e2553f', '#f5cf5a', '#2e7d9a', '#4f7d2b', '#7c4392'].map((c, i) => `<rect x="${-13 + i * 5.2}" y="-15" width="5.3" height="26" fill="${c}"/>`).join('')}</g><path d="M-3 9 L-2.5 14 M3 9 L2.5 14" stroke="#8a5a33" stroke-width=".7"/><rect x="-3" y="14" width="6" height="4.5" rx="1" fill="#8a5a33"/></g>`;
  // Under the roads: the ground, parks, the river and its bridges, and the shortcuts.
  function town(P, W, H, k, step, r, narrow, open, bus) {
    const tri = i => centre(P(i), P(i + 1), P(i + 2));
    let out = `<defs><pattern id="gw-streets" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(14)"><rect class="land" width="26" height="26"/><path class="grid" d="M0 0 H26 M0 0 V26"/></pattern></defs>
      <rect width="${W}" height="${H}" fill="url(#gw-streets)"/>`;
    [0, 9].forEach(i => { const [x, y] = tri(i); out += `<ellipse class="park" cx="${x}" cy="${y}" rx="${step * 0.8}" ry="${r * 1.1}"/>`; });
    // The river runs top to bottom through the middle of the route from unit 6 to unit 7 (and, on a phone, 8 to 9).
    const cross = (narrow ? [5, 7] : [5]).map(i => mid(P(i), P(i + 1))), x0 = cross[0][0];
    const xb = narrow ? x0 : x0 + step * 0.35;   // where the footpath crosses the river
    const pts = [[x0 - step * 0.35, -10], ...cross, ...(narrow ? [] : [[xb, bus]]), [xb + (narrow ? step * 0.35 : 2), H + 10]];
    const d = pts.slice(1).reduce((t, b, j) => { const a = pts[j], m = (a[1] + b[1]) / 2; return `${t} C ${a[0]} ${m} ${b[0]} ${m} ${b[0]} ${b[1]}`; }, `M ${pts[0][0]} ${pts[0][1]}`);
    const w = narrow ? 14 : 18;
    out += `<path class="bank" d="${d}" stroke-width="${w + 12}"/><path class="river" d="${d}" stroke-width="${w}"/>
      <text class="rname" transform="translate(${narrow ? `${P(6)[0] + 9} ${mid(P(6), P(7))[1]}) rotate(90` : `${xb + 18} ${bus + 23}`})"${narrow ? ' text-anchor="middle"' : ''}>Pregel River</text>
      <rect class="deck" x="${xb - w / 2 - 7}" y="${bus - 6}" width="${w + 14}" height="12" rx="2"/>`;
    (narrow ? [5, 7] : [5]).forEach(i => { const [a, b] = [P(i), P(i + 1)], [x, y] = mid(a, b), deg = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, L = w + 16;
      out += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${deg.toFixed(1)})"><rect class="deck" x="${-L / 2}" y="-8" width="${L}" height="16" rx="2"/><path class="rails" d="M${-L / 2} -6.5 H${L / 2} M${-L / 2} 6.5 H${L / 2}"/></g>`; });
    // The shortcuts: down from unit 3 to the signpost, along the footpath, and up or down to each unit.
    const [hx, hy] = P(2), ends = SHORTCUTS.map(P), xs = ends.map(p => p[0]), x1 = Math.min(hx, ...xs), x2 = Math.max(...xs), q = 9;
    const ways = [`M${hx} ${hy} V${bus}`, `M${x1 < hx ? x1 + q : hx} ${bus} H${x2 - q}`, ...ends.map(([x, y]) => {
      const turn = x < hx ? 1 : -1;
      return Math.abs(x - hx) < 1 ? `M${hx} ${bus} V${y}` : `M${x + turn * q} ${bus} Q${x} ${bus} ${x} ${bus + (y < bus ? -q : q)} V${y}`; })];
    const cls = open ? ' open' : '';
    out += ways.map(d => `<path class="way${cls}" d="${d}"/>`).join('') + ways.map(d => `<path class="short${cls}" d="${d}"/>`).join('')
      + `<g class="sign${cls}" transform="translate(${hx} ${bus})"><circle r="8"/><rect x="-.9" y="-15" width="1.8" height="15"/><path d="M1 -14 H9 L12 -11.5 L9 -9 H1Z M-1 -8 H-9 L-12 -5.5 L-9 -3 H-1Z"/></g>`
      + balloon([P(0)[0] + (narrow ? 2 : 14), bus - (narrow ? 0 : 20)]);
    return out;
  }
  // Over the roads, under the stops: the landmarks.
  function townTop(P, narrow) {
    const s = narrow ? 0.8 : 1, at = (q, dx, dy) => [q[0] + dx * s, q[1] + dy * s];
    const trees = centre(P(3), P(4), P(5)), homes = centre(P(8), P(9), P(10)), lights = centre(P(10), P(11), P(12));
    return [[-14, 4], [0, 0], [14, 4], [-7, 14], [7, 14]].map(([dx, dy]) => pine(at(trees, dx, dy), s)).join('')
      + [[-16, 8, '#2e5e7a'], [0, 4, '#7a2f1f'], [16, 8, '#3d5a3a']].map(([dx, dy, c]) => house(at(homes, dx, dy), s, c)).join('')
      + [[-12, 10], [12, 10]].map(([dx, dy]) => lamp(at(lights, dx, dy), s)).join('');
  }
  const walkerAt = st => { const h = st.findIndex(u => u.s === 'here'); return h >= 0 ? h : st.length - 1; };
  const WALK = {delay: 1350, edge: 560, cheer: 900};   // ms: after the ring fills, per edge walked, two hops on the spot
  let cgObserver = null, cgFrame = 0;
  function courseGraph(box, state, opts = {}) {
    if (cgObserver) cgObserver.disconnect();
    cancelAnimationFrame(cgFrame);
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    box.appendChild(svg);
    const n = state.length;
    const word = {done: 'finished', here: 'next stop', part: 'started', open: 'not started', later: 'not written yet'};
    const wk = opts.walker;
    const path = wk ? Array.from({length: Math.abs(wk.at - wk.from) + 1}, (_, j) => wk.from + Math.sign(wk.at - wk.from) * j) : [];
    const moves = wk && !calm() && (path.length > 1 || wk.cheer);
    const end = !moves ? 0 : WALK.delay + (path.length > 1 ? WALK.edge * (path.length - 1) : WALK.cheer);
    let geo = null, walker = null, t0 = 0;

    // Puts the walker where it is t ms after the graph appeared; returns true once it has arrived.
    const place = t => {
      const {P, r} = geo, feet = i => { const [x, y] = P(i); return [x, y - r - 5]; };
      let [x, y] = feet(path[path.length - 1]), sw = 0, go = false;
      if (moves && t < end) {
        const u = (t - WALK.delay) / (path.length > 1 ? WALK.edge : WALK.cheer);
        if (u <= 0) [x, y] = feet(path[0]);
        else if (path.length > 1) {
          const e = Math.floor(u), p = u - e, [ax, ay] = feet(path[e]), [bx, by] = feet(path[e + 1]);
          x = ax + (bx - ax) * p; y = ay + (by - ay) * p - 1.2 * r * Math.sin(Math.PI * p);
          sw = 4 * Math.sin(p * Math.PI * 4); go = true;
        } else { y -= 0.7 * r * Math.abs(Math.sin(u * 2 * Math.PI)); go = true; }
      }
      GW.walkerPose(walker, x, y, sw, go);
      return !moves || t >= end;
    };
    const tick = now => { if (!box.isConnected) return; if (!place(now - t0)) cgFrame = requestAnimationFrame(tick); };

    const draw = () => {
      const W = box.clientWidth;
      if (!W) return;
      const narrow = W < 560, rows = narrow ? 2 : 1, k = Math.ceil(n / rows);
      const r = narrow ? 15 : 17, dy = narrow ? 48 : 74, px = r + 14, gap = 84;
      const step = (W - 2 * px) / (k - 1);
      const strip = i => Math.floor(i / k);
      // Room above the top row for the walker, when it stands or walks there.
      const ws = narrow ? 0.8 : 0.95, top = path.some(i => i < k && i % 2 === 0) ? Math.ceil(10 + 44 * ws) : 32;
      const P = i => {
        const s = strip(i), j = i - s * k, col = s % 2 ? k - 1 - j : j;
        return [px + col * step, top + r + s * (dy + gap) + (j % 2 ? dy : 0)];
      };
      const low = top + r + dy, bus = low + (narrow ? gap / 2 : 57);   // bus: the height of the footpath
      const H = narrow ? low + gap + dy + r + 32 : bus + 33;
      box.style.height = H + 'px';
      svg.classList.toggle('big', !narrow);
      const st = i => state[i].s;
      const walked = i => st(i) === 'done' && ['done', 'here', 'part'].includes(st(i + 1));
      let out = town(P, W, H, k, step, r, narrow, st(2) === 'done', bus);
      for (let i = 0; i + 1 < n; i++) { const [a, b] = [P(i), P(i + 1)]; out += `<line class="edge" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/><line class="zig${walked(i) ? ' on' : ''}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`; }
      out += townTop(P, narrow);
      C.units.forEach((u, i) => {
        const [x, y] = P(i), {s, f} = state[i], R = r + 5, c = 2 * Math.PI * R;
        const part = s !== 'done' && f > 0 ? `, ${Math.round(100 * f)}% of its lessons finished` : '';
        const grow = opts.grow && opts.grow.i === i, pop = grow && s === 'done';
        const link = opts.still ? 'aria-hidden="true"' : `tabindex="0" role="button" aria-controls="unit" aria-pressed="${i === sel}" aria-label="Unit ${u.n}, ${GW.esc(u.title)}, ${word[s]}${part}"`;
        // A unit finished just now: its ring fills all the way round, then it bursts into its color.
        const arc = part || pop ? `<circle class="arc${grow ? ' grow' : ''}" cx="${x}" cy="${y}" r="${R}" stroke-dasharray="${((pop ? 1 : f) * c).toFixed(1)} ${c.toFixed(1)}"${grow ? ` style="--from:${(opts.grow.from * c).toFixed(1)}px"` : ''} transform="rotate(-90 ${x} ${y})"/>` : '';
        out += `<g class="u ${s}${pop ? ' pop' : ''}${i === sel ? ' sel' : ''}" data-n="${u.n}" style="${unitVars(i)}" ${link}><title>${GW.esc(u.title)}</title>
          ${opts.still ? '' : `<circle class="hit" cx="${x}" cy="${y}" r="22"/><circle class="pick" cx="${x}" cy="${y}" r="${r + 9}"/>`}${s === 'here' || part || pop ? `<circle class="halo" cx="${x}" cy="${y}" r="${R}"/>` : ''}${pop ? `<circle class="burst" cx="${x}" cy="${y}" r="${r}"/>` : ''}<circle class="b" cx="${x}" cy="${y}" r="${r}"/>
          ${arc}<text x="${x}" y="${y + 1}">${u.n}</text></g>`;
      });
      const h = state.findIndex(u => u.s === 'here');
      if (h >= 0) {
        const [x, y] = P(h), below = (h - strip(h) * k) % 2, text = GW.esc(opts.label || 'You are here');
        if (wk && !below) {
          // The walker stands above this unit, so the label goes beside it: on its left, away from the flag, where there is room.
          const right = x < 130;
          out += `<text class="lab" text-anchor="${right ? 'start' : 'end'}" x="${right ? x + 25 * ws : x - 13 * ws}" y="${y - r - 5 - (strip(h) ? 5 : 18 * ws)}">${text}</text>`;
        } else {
          const anchor = x < W * 0.15 ? 'start' : x > W * 0.85 ? 'end' : 'middle';
          out += `<text class="lab" text-anchor="${anchor}" x="${anchor === 'start' ? x - r : anchor === 'end' ? x + r : x}" y="${below ? y + r + 20 : y - r - 16}">${text}</text>`;
        }
      }
      if (wk) out += GW.walkerSvg(ws, wk.flag ? `<g style="${unitVars(wk.at)}"><line class="pole" x1="10" y1="-12" x2="10" y2="-45"/><path class="flag" d="M10 -45 L23 -40.5 L10 -36 Z"/></g>` : '');
      svg.innerHTML = out;
      geo = {P, r};
      if (!wk) return;
      walker = svg.querySelector('.walker');
      if (!t0) { t0 = performance.now(); if (moves) cgFrame = requestAnimationFrame(tick); }
      place(performance.now() - t0);
    };
    let sel = opts.sel;
    const choose = g => {
      sel = C.units.findIndex(u => String(u.n) === g.dataset.n);
      svg.querySelectorAll('.u').forEach(x => { x.classList.toggle('sel', x === g); x.setAttribute('aria-pressed', x === g); });
      opts.pick(sel);
    };
    if (!opts.still) {
      svg.addEventListener('click', e => { const g = e.target.closest('.u'); if (g) choose(g); });
      svg.addEventListener('keydown', e => { const g = e.target.closest('.u'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); choose(g); } });
    }
    // Redraw only when the width changes (drawing sets the height), so the finish screen's animation plays once.
    let lastW = 0;
    cgObserver = new ResizeObserver(() => { if (box.clientWidth !== lastW) { lastW = box.clientWidth; draw(); } });
    cgObserver.observe(box);
  }

  /* Stamps: one for each unit, a small graph about its topic, collected when all of the unit's lessons are finished.
     v: vertices, e: edges, dash: dashed edges, thin: faint edges, thick: bold edges, big: large vertices,
     hollow and dot: vertices drawn as rings (dot: with a dot inside), rings: dashed circles about the middle, arrows. */
  const ringPts = (n, r, a0 = -90) => Array.from({length: n}, (_, k) => { const a = (a0 + 360 * k / n) * Math.PI / 180; return [+(r * Math.cos(a)).toFixed(1), +(r * Math.sin(a)).toFixed(1)]; });
  const cyc = (n, o = 0) => Array.from({length: n}, (_, k) => [o + k, o + (k + 1) % n]);
  const STAMPS = [
    {v: [[0, 0], ...ringPts(5, 16)], e: [...cyc(5, 1), [0, 1], [0, 2], [0, 3], [0, 4], [0, 5]]},                       // 1 Introduction: a wheel
    {v: [[0, 0], ...ringPts(6, 16)], e: [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6]], big: [0]},                    // 2 Degrees: a vertex of degree 6
    {v: [[-16, -7], [-5, -7], [-5, 7], [-16, 7], [5, -7], [16, -7], [5, 7], [16, 7]], e: [...cyc(4), [4, 5], [5, 6], [6, 7], [7, 4]]}, // 3 Isomorphic: one 4-cycle, two drawings
    {v: [[0, -14], [-9, -2], [9, -2], [-15, 10], [-4, 10], [4, 10], [15, 10]], e: [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]]}, // 4 Trees
    {v: [[-16, -8], [-16, 8], [-6, 0], [6, 0], [16, -8], [16, 8]], e: [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3]], thick: [[2, 3]]}, // 5 Connectivity: a bridge
    {v: [[-10, 14], [10, 14], [10, -1], [-10, -1], [0, -15]], e: [...cyc(4), [0, 2], [1, 3], [3, 4], [4, 2]]},          // 6 Traversability: one stroke
    {v: ringPts(3, 15), e: cyc(3), arrows: true},                                                                         // 7 Digraphs
    {v: [[-13, -9], [0, -9], [13, -9], [-13, 9], [0, 9], [13, 9]], thin: [[0, 1], [1, 2], [3, 4], [4, 5], [0, 4], [2, 4]], thick: [[0, 3], [1, 4], [2, 5]]}, // 8 Matchings
    {v: [[-14, -14], [14, -14], [14, 14], [-14, 14], [-6, -6], [6, -6], [6, 6], [-6, 6]], e: [...cyc(4), ...cyc(4, 4), [0, 4], [1, 5], [2, 6], [3, 7]]}, // 9 Planarity: the cube, flat
    {v: [[0, -15], [-12, 0], [12, 0], [0, 15]], e: [[0, 1], [0, 2], [1, 2], [3, 1], [3, 2]], big: [0, 1, 2, 3], hollow: [1], dot: [2]}, // 10 Coloring: three colors
    {v: ringPts(5, 16), e: cyc(5), dash: [[0, 2], [2, 4], [4, 1], [1, 3], [3, 0]]},                                     // 11 Ramsey: K5 with no one-color triangle
    {v: [[0, 0], ...ringPts(3, 9), ...ringPts(3, 17)], e: [[0, 1], [0, 2], [0, 3], [1, 4], [2, 5], [3, 6]], rings: [9, 17], big: [0]}, // 12 Distance: the center
    {v: [[-7, 0], [7, 0], [-15, -10], [-17, 6], [-7, 15], [15, -10], [17, 6], [7, 15]], e: [[0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [1, 6], [1, 7]], big: [0, 1], hollow: [2, 3, 4, 5, 6, 7]} // 13 Domination
  ];
  const TILT = [-8, 5, -3, 7, -6, 4, -9, 6, -4, 8, -5, 3, -7];
  // A stamp's drawing, for a viewBox of -32 -32 64 64. got: collected (in the unit's color) or not yet (a faint outline).
  function stampArt(i, got) {
    const s = STAMPS[i], P = s.v, has = (list, k) => (list || []).includes(k);
    const line = ([a, b], cls) => `<line class="${cls}" x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}"/>`;
    const arrow = ([a, b]) => { const [x, y] = [P[a][0] + 0.6 * (P[b][0] - P[a][0]), P[a][1] + 0.6 * (P[b][1] - P[a][1])], d = Math.atan2(P[b][1] - P[a][1], P[b][0] - P[a][0]) * 180 / Math.PI;
      return `<path class="sa" d="M4 0 L-3 -3.6 L-3 3.6 Z" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${d.toFixed(0)})"/>`; };
    return `<g${got ? ` transform="rotate(${TILT[i]})"` : ''}><circle class="sd" r="29"/><circle class="sr" r="25"/>
      ${(s.rings || []).map(r => `<circle class="sg" r="${r}"/>`).join('')}${(s.thin || []).map(e => line(e, 'se thin')).join('')}
      ${(s.e || []).map(e => line(e, 'se')).join('')}${(s.dash || []).map(e => line(e, 'se dash')).join('')}${(s.thick || []).map(e => line(e, 'se thick')).join('')}
      ${s.arrows ? s.e.map(arrow).join('') : ''}
      ${P.map(([x, y], k) => `<circle class="sv${has(s.hollow, k) || has(s.dot, k) ? ' h' : ''}" cx="${x}" cy="${y}" r="${has(s.big, k) ? 4.2 : 2.8}"/>${has(s.dot, k) ? `<circle class="sv" cx="${x}" cy="${y}" r="1.6"/>` : ''}`).join('')}</g>`;
  }
  const stampSvg = (i, got) => `<svg class="stamp${got ? '' : ' no'}" viewBox="-32 -32 64 64" role="img" aria-label="Unit ${C.units[i].n}, ${GW.esc(C.units[i].title)}: ${got ? 'stamp collected' : 'not collected yet'}" style="${unitVars(i)}">${stampArt(i, got)}</svg>`;

  /* Celebrations, bigger for bigger moments: 0 first lesson, 1 unit finished, 2 halfway, 3 the whole course.
     Confetti of tiny graphs (an edge, a triangle, a square, a star, K4) in the unit colors bursts from `from`, an element.
     It lasts about three seconds; a click, a key or leaving the page ends it at once. Off when motion is reduced. */
  const confettiShapes = [
    [[[-5, 0], [5, 0]], [[0, 1]]],
    [[[0, -5.5], [-5, 3], [5, 3]], [[0, 1], [1, 2], [2, 0]]],
    [[[-4, -4], [4, -4], [4, 4], [-4, 4]], [[0, 1], [1, 2], [2, 3], [3, 0]]],
    [[[0, 0], [0, -6], [5.2, 3], [-5.2, 3]], [[0, 1], [0, 2], [0, 3]]],
    [[[-4, -4], [4, -4], [4, 4], [-4, 4]], [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2], [1, 3]]]
  ];
  function celebrate(level, from) {
    if (calm() || !from || !from.isConnected) return;
    const cv = document.createElement('canvas'), dpr = Math.min(2, devicePixelRatio || 1);
    const W = innerWidth, H = innerHeight;
    cv.className = 'party'; cv.setAttribute('aria-hidden', 'true');
    cv.width = W * dpr; cv.height = H * dpr;
    document.body.appendChild(cv);
    const g = cv.getContext('2d'); g.scale(dpr, dpr);
    const colors = UNIT_COLORS.map((_, i) => unitHex(i));
    const b = from.getBoundingClientRect(), ox = b.left + b.width / 2, oy = b.top + b.height / 2;
    const v0 = Math.min(1.25, Math.max(0.8, H / 800));
    const bits = [];
    const add = (x, y, a, v, delay) => bits.push({x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, rot: Math.random() * 6.3, vr: (Math.random() - 0.5) * 0.3,
      shape: confettiShapes[Math.floor(Math.random() * confettiShapes.length)], color: colors[Math.floor(Math.random() * colors.length)], size: 1.1 + Math.random() * 0.8, delay});
    for (let j = 0; j < [36, 70, 90, 120][level]; j++) add(ox, oy, -Math.PI * (0.1 + 0.8 * Math.random()), v0 * (5 + Math.random() * (6 + 2 * level)), 0);
    if (level >= 2) for (let j = 0; j < (level === 3 ? 110 : 60); j++) add(Math.random() * W, -20, Math.PI * (0.35 + 0.3 * Math.random()), 1 + Math.random() * 3, 350 + Math.random() * 900);
    const t0 = performance.now(), life = level >= 2 ? 4200 : 3200;
    let last = t0, stopAt = 0, frame = 0;
    const stop = () => { if (!stopAt) stopAt = performance.now(); };
    const off = () => { cancelAnimationFrame(frame); cv.remove(); removeEventListener('pointerdown', stop); removeEventListener('keydown', stop); removeEventListener('hashchange', off); };
    addEventListener('pointerdown', stop); addEventListener('keydown', stop); addEventListener('hashchange', off);
    const tick = now => {
      const dt = Math.min(3, (now - last) / 16.7), age = now - t0;
      last = now;
      const fade = stopAt ? 1 - (now - stopAt) / 250 : Math.min(1, (life - age) / 600);
      if (fade <= 0) { off(); return; }
      g.clearRect(0, 0, W, H);
      g.globalAlpha = fade; g.lineWidth = 1.8; g.lineCap = 'round';
      let live = 0;
      for (const p of bits) {
        if (age < p.delay) { live++; continue; }
        p.vy += 0.17 * dt; p.vx *= 0.99 ** dt; p.vy *= 0.995 ** dt;
        p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
        if (p.y > H + 30) continue;
        live++;
        const [pts, edges] = p.shape, c = Math.cos(p.rot) * p.size, s = Math.sin(p.rot) * p.size;
        const q = pts.map(([x, y]) => [p.x + x * c - y * s, p.y + x * s + y * c]);
        g.strokeStyle = g.fillStyle = p.color;
        g.beginPath(); for (const [i, j] of edges) { g.moveTo(...q[i]); g.lineTo(...q[j]); } g.stroke();
        for (const [x, y] of q) { g.beginPath(); g.arc(x, y, 1.6 * p.size, 0, 6.3); g.fill(); }
      }
      if (!live) { off(); return; }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  }

  /* ---------- lesson and review player ---------- */
  function player(cfg) {
    // cfg: {steps: [{kind: 'idea', idea} | {kind: 'ex', ex, lessonId}], review: 5 points an answer instead of 10, daily: a review in
    //   which missed exercises are noted, at: the place to go on from, keep(place): called at every step and answer,
    //   restart(): start over, onAnswer(step, points), onDone(points), ...}
    const steps = cfg.steps.concat([{kind: 'done'}]);
    const nIdeas = steps.filter(s => s.kind === 'idea').length;
    const nEx = steps.filter(s => s.kind === 'ex').length;
    const at = cfg.at || {i: 0, pts: 0, firstTry: 0, run: 0, bestRun: 0, marks: [], used: false};
    let {i, pts, firstTry, run, bestRun} = at;   // run: first tries in a row, without hints
    const marks = at.marks.slice();
    // used: the student has already had a hint or a wrong answer in the exercise they go on with
    let last = null;   // the place kept last, which "Save and leave" saves for certain
    const keep = (i, used = false) => { last = {i, of: steps.length - 1, pts, firstTry, run, bestRun, marks: marks.slice(), used}; if (cfg.keep) cfg.keep(last); };

    app.innerHTML = `<div class="lesson"${cfg.unit >= 0 ? ` style="${unitVars(cfg.unit)}"` : ''}>
      <div class="lbar"><a class="leave" href="#home"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 2.5h10v15l-5-3.6-5 3.6z"/></svg>Save and leave</a><div class="prog" role="progressbar" aria-label="Lesson progress"><i></i></div><span class="step"></span><span class="chip"><b id="pts">${pts}</b> pts</span><button type="button" class="look" hidden>Ideas</button></div>
      <div class="scroller"><div class="stage" tabindex="-1"></div></div>
      <div class="abar"><div class="fb" aria-live="polite"><div class="in"></div></div><div class="acts"></div></div>
    </div>`;
    const stage = app.querySelector('.stage');
    const scroller = app.querySelector('.scroller');
    const fb = app.querySelector('.fb');
    const acts = app.querySelector('.acts');
    const bar = app.querySelector('.prog i');
    const stepEl = app.querySelector('.lbar .step');   // "Idea 2 of 4", "Practice 3 of 7": where the student is in the lesson
    // Everything is saved after each step and answer already; the button says so, and makes sure of it.
    const leave = app.querySelector('.leave');
    leave.addEventListener('click', () => { if (last && cfg.keep) cfg.keep(last, true); savedNote = cfg.savedNote && last ? cfg.savedNote(last) : ''; });
    const look = app.querySelector('.look');           // during practice: the ideas of the exercise's lesson, and any word of the course
    look.addEventListener('click', () => ideas(steps[i].lessonId));

    const btn = (label, cls, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn ' + cls; b.textContent = label; b.addEventListener('click', fn); return b; };
    const feedback = (kind, title, body) => {
      fb.className = 'fb show ' + kind;
      fb.querySelector('.in').innerHTML = `<strong>${title}</strong>${body ? GW.md(body) : ''}`;
    };
    const hideFeedback = () => { fb.className = 'fb'; };

    function go(n, used = false) {
      i = n;
      if (steps[i].kind !== 'done') keep(i, used);
      look.hidden = steps[i].kind !== 'ex';
      if (!look.hidden) look.textContent = GW.lessons[steps[i].lessonId].ideas.length ? 'Ideas' : 'Words';
      hideFeedback();
      stage.classList.remove('yay');
      acts.innerHTML = '';
      stage.innerHTML = '';
      bar.style.width = Math.round(100 * i / (steps.length - 1)) + '%';
      bar.parentElement.setAttribute('aria-valuenow', String(Math.round(100 * i / (steps.length - 1))));
      const s = steps[i];
      if (s.kind === 'idea') idea(s);
      else if (s.kind === 'ex') exercise(s, used);
      else finish();
      scroller.scrollTop = 0;
      stage.focus({preventScroll: true});
    }

    function idea(s) {
      const k = steps.slice(0, i + 1).filter(x => x.kind === 'idea').length;
      stepEl.textContent = `Idea ${k} of ${nIdeas}`;
      stage.innerHTML = `<h2>${GW.mi(s.idea.title)}</h2>`;
      ideaBody(stage, s.idea, true);
      if (i > 0) acts.appendChild(btn('Back', 'ghost', () => go(i - 1)));
      const firstEx = steps.findIndex(x => x.kind === 'ex');
      if (k < nIdeas && firstEx > 0) acts.appendChild(btn('Skip to practice', 'link', () => go(firstEx)));
      const sp = document.createElement('span'); sp.className = 'grow'; acts.appendChild(sp);
      acts.appendChild(btn(k < nIdeas ? 'Next' : 'Start practice', 'primary', () => go(i + 1)));
    }

    function exercise(s, used) {
      const ex = s.ex;
      const T = GW.ex[ex.type];
      const k = steps.slice(0, i + 1).filter(x => x.kind === 'ex').length;
      let tries = 0, hints = 0, settled = false;
      const kindLabel = ex.type === 'own' ? 'Try it on your own' : `${cfg.review ? 'Review' : 'Practice'} ${k} of ${nEx}`;
      stepEl.textContent = ex.type === 'own' ? 'On your own' : kindLabel;
      const L = GW.lessons[s.lessonId];
      const from = cfg.review ? (L.sec ? `Section ${L.sec}, ${GW.esc(L.title)}` : GW.esc(L.title)) : ex.type === 'own' ? kindLabel : '';
      stage.innerHTML = `${from ? `<span class="kind">${from}</span>` : ''}<div class="prose">${GW.md(ex.prompt)}</div>`;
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
        keep(i, true);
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
        if (cfg.onAnswer) cfg.onAnswer(s, gained);
        keep(i + 1);   // answered: leaving now comes back to the next one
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
          const clean = tries === 0 && hints === 0 && !used;
          if (clean) firstTry++;
          run = clean ? run + 1 : 0; bestRun = Math.max(bestRun, run);
          marks.push(clean ? 'clean' : 'later');
          if ((cfg.review && !cfg.daily) || clean) S.unmiss(s.lessonId, ex.id);
          const gained = cfg.review ? 5 : clean ? 10 : 5;
          feedback('ok', clean ? `Correct${run >= 3 ? `<span class="roll">On a roll: ${run} in a row</span>` : ''}` : 'Correct, well done for sticking with it', ex.explain);
          stage.classList.add('yay');   // the graph just solved glows for a moment
          settle(gained);
          return;
        }
        tries++;
        if (tries === 1 && (!cfg.review || cfg.daily)) S.miss(s.lessonId, ex.id);
        keep(i, true);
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
            marks.push('shown'); run = 0;
            feedback('ok', 'Solution', ex.explain);
            settle(0);
          });
          acts.insertBefore(show, sp);
        }
      }
    }

    function finish() {
      stepEl.textContent = '';
      leave.hidden = true;   // the finish screen has its own way back
      const best = nEx * (cfg.review ? 5 : 10);
      cfg.onDone && cfg.onDone(pts);
      const ms = cfg.milestone ? cfg.milestone() : null;
      // After a lesson, the course graph shows this lesson's step: its unit's ring fills from where it was, and the walker
      // walks on or hops on the spot.
      const g = cfg.graph ? cfg.graph() : null;
      const where = g ? (() => { const u = C.units[g.grow.i], st = g.state[g.grow.i];
        return st.s === 'done' ? `Unit ${u.n}, ${GW.esc(u.title)}, is finished.` : `Unit ${u.n}, ${GW.esc(u.title)}: ${st.d} of ${st.t} lessons finished.`; })() : '';
      const graph = g ? `<div class="cg fin"></div><p class="ref">${where}</p>` : '';
      // A write-it-yourself lesson's title says "Unit N complete": true only once the unit's other lessons are done too,
      // and then the unit's banner says it already.
      const unitDone = g && g.state[g.grow.i].s === 'done';
      const title = cfg.selfStudy && g && !unitDone ? 'Done' : cfg.doneTitle || (cfg.selfStudy ? 'Done' : 'Lesson complete');
      const top = `${ms ? banner(ms, !!g) : ''}${cfg.selfStudy && ms && ms.level >= 1 ? '' : `<h2${ms ? ' class="sub"' : ''}>${GW.esc(title)}</h2>`}`;
      if (cfg.selfStudy) {
        stage.innerHTML = `<div class="done">${top}
          <p class="ref" style="margin-top:10px">Your draft is saved in this browser, so you can come back and improve it.</p>${graph}<div class="row"></div></div>`;
      } else {
        // Three or more first tries in a row are ringed in yellow, with the links between them.
        const roll = marks.map((k, j) => { if (k !== 'clean') return false; let a = j, b = j; while (marks[a - 1] === 'clean') a--; while (marks[b + 1] === 'clean') b++; return b - a >= 2; });
        const trail = marks.map((k, j) => `${j ? `<b${roll[j] && roll[j - 1] ? ' class="roll"' : ''}></b>` : ''}<i class="${k}${roll[j] ? ' roll' : ''}"></i>`).join('');
        stage.innerHTML = `<div class="done">${top}
          <p class="score"><b>${pts}</b> of ${best} points. ${firstTry} of ${nEx} answered on the first try without hints${bestRun >= 3 ? `, ${bestRun} of them in a row` : ''}.</p>
          ${graph}${cfg.doneText ? `<p class="ref">${cfg.doneText()}</p>` : ''}
          <div class="trail" aria-hidden="true">${trail}</div>
          <p class="legend">Each stop is one exercise. Filled: first try with no hints. Open: solved after a retry or a hint. Dashed: solution shown.${roll.some(Boolean) ? ' Ringed in yellow: three or more first tries in a row.' : ''}</p>
          <div class="row"></div></div>`;
      }
      if (g) courseGraph(stage.querySelector('.cg'), g.state, {still: true, grow: g.grow, walker: g.walker, label: 'Next'});
      // With a course graph, the confetti waits for the unit's ring to fill, then bursts from the unit.
      if (ms) setTimeout(() => celebrate(ms.level, g ? stage.querySelector(`.cg .u[data-n="${C.units[g.grow.i].n}"] .b`) : stage.querySelector('.ms svg')), g ? WALK.delay : 200);
      const row = stage.querySelector('.row');
      const a = document.createElement('a'); a.className = 'btn ghost'; a.href = '#home'; a.textContent = 'Back to the course map';
      row.appendChild(a);
      if (!cfg.review && S.get().missed.length) { const v = document.createElement('a'); v.className = 'btn ghost'; v.href = '#review'; v.textContent = 'Practice the ones you missed'; row.appendChild(v); }
      if (cfg.next) { const b = document.createElement('a'); b.className = 'btn primary'; b.href = '#lesson-' + cfg.next.id; b.textContent = 'Next: ' + (cfg.next.sec ? cfg.next.sec + ' ' : '') + cfg.next.title; row.appendChild(b); }
      else if (!row.querySelector('.primary')) a.className = 'btn primary';
      bar.style.width = '100%';
    }

    go(i, at.used);
    if (cfg.at && cfg.restart && i > 0 && steps[i].kind !== 'done') {
      stage.insertAdjacentHTML('afterbegin', '<p class="back"><span>Welcome back. You left off here.</span></p>');
      stage.querySelector('.back').appendChild(btn('Start over', 'link', cfg.restart));
    }
  }

  function lesson(id) {
    const L = Object.hasOwn(GW.lessons, id) && GW.lessons[id];
    if (!L) { location.hash = 'home'; return; }
    document.title = 'Graphwalk ' + (L.sec || L.title);
    const idx = allLessons.findIndex(l => l.id === id);
    const after = allLessons.slice(idx + 1).find(l => core(l) && written(l));
    const ui = idx >= 0 ? C.units.indexOf(allLessons[idx].unit) : -1;
    let from = 0, before = null;
    player({
      steps: L.ideas.map(idea => ({kind: 'idea', idea})).concat(L.exercises.map(ex => ({kind: 'ex', ex, lessonId: id}))),
      unit: ui,
      at: halfOf(id),
      // Reading the ideas of a finished lesson again keeps no place; answering its exercises again does.
      // force: the student tapped "Save and leave", so even a finished lesson read again keeps its place.
      keep: (p, force) => { if (p.i > 0 && (force || !S.isDone(id) || p.marks.length)) S.keep(id, p); else S.drop(id); },
      savedNote: p => p.i > 0 ? `Saved. ${L.sec ? 'Section ' + L.sec : 'This lesson'} will open again at ${placeName(L, p) || 'its result'}${p.pts ? `, with your ${p.pts} points` : ''}.` : '',
      restart: () => { S.drop(id); lesson(id); },
      onDone: pts => {
        before = {st: unitStates(), core: coreDone(), any: Object.keys(S.get().done).length, nxt: nextLesson()};
        if (ui >= 0) from = before.st[ui].f;
        S.finish(id, pts);
      },
      // The walker walks on from where it stood, or hops for joy if it stays on the same unit.
      graph: ui >= 0 ? () => { const st = unitStates(); return {state: st, grow: {i: ui, from}, walker: {from: walkerAt(before.st), at: walkerAt(st), cheer: true}}; } : null,
      milestone: () => milestone(before, ui),
      next: after || null,
      selfStudy: !!L.selfStudy,
      doneTitle: L.doneTitle || `Section ${L.sec} complete`
    });
  }

  /* The moments worth a celebration, from the progress before and after a lesson; the biggest one wins.
     Repeating a lesson changes nothing, so it never celebrates twice. */
  const totalCore = allLessons.filter(core).length;
  const coreDone = () => allLessons.filter(l => core(l) && S.isDone(l.id)).length;
  function milestone(b, ui) {
    const st = unitStates(), done = coreDone(), u = ui >= 0 ? C.units[ui] : null, nxt = nextLesson();
    const unitDone = u && b.st[ui].s !== 'done' && st[ui].s === 'done';
    const next = nxt && nxt.unit !== u ? ` Next stop: unit ${nxt.unit.n}, ${GW.esc(nxt.unit.title)}.` : '';
    if (b.nxt && !nxt) return {level: 3, i: ui, eyebrow: 'Course complete', title: 'You have walked the whole course', text: `All ${totalCore} lessons are finished, and every unit is lit up in its color.`};
    if (b.core < totalCore / 2 && done >= totalCore / 2) return {level: 2, i: ui, eyebrow: 'Halfway', title: 'Halfway through the course', text: `${done} of ${totalCore} lessons finished${unitDone ? `, and unit ${u.n}, ${GW.esc(u.title)}, is complete` : ''}.${next}`};
    if (unitDone) return {level: 1, i: ui, eyebrow: `Unit ${u.n} complete`, title: GW.esc(u.title), text: `All ${st[ui].t} of its lessons are finished, and its stamp is in your collection.${next}`};
    if (!b.any) return {level: 0, i: ui, eyebrow: 'Your first step', title: 'The walk has begun', text: 'You finished your first lesson. Each lesson moves you along the course graph, and a unit lights up in its own color once all its lessons are finished.'};
    return null;
  }
  // The banner at the top of the finish screen. Its badge: the walker for a first step, the unit's stamp for a unit, and the walker inside a ring of all the unit colors (the finished ones lit) for halfway and the whole course.
  function banner(ms, afterRing) {
    const st = unitStates(), c = 2 * Math.PI * 25, seg = c / st.length;
    const walker = `<g transform="translate(0 22)">${GW.walkerArt}</g>`;
    const badge = ms.level === 1
      ? stampArt(ms.i, true)
      : ms.level === 0 ? `<circle r="31" class="plain"/>${walker}`
      : `<circle r="31" class="plain"/>${st.map((u, i) => `<circle r="25" class="seg" style="stroke:${u.s === 'done' ? unitHex(i) : 'var(--ahead)'}" stroke-dasharray="${(seg - 2.5).toFixed(2)} ${(c - seg + 2.5).toFixed(2)}" stroke-dashoffset="${(-i * seg).toFixed(2)}" transform="rotate(-90)"/>`).join('')}<g transform="translate(0 16) scale(.74)">${GW.walkerArt}</g>`;
    return `<div class="ms lv${ms.level}" style="${ms.i >= 0 ? unitVars(ms.i) + ';' : ''}--d:${afterRing ? WALK.delay / 1000 : 0.2}s">
      <svg${ms.level === 1 ? ' class="stamp"' : ''} viewBox="-32 -32 64 64" aria-hidden="true">${badge}</svg>
      <div><span class="eb">${ms.eyebrow}</span><h2>${ms.title}</h2><p>${ms.text}</p></div></div>`;
  }

  function review() {
    document.title = 'Graphwalk review';
    const items = S.get().missed.map(x => { const L = GW.lessons[x.l]; const ex = L && L.exercises.find(e => e.id === x.e); return ex ? {kind: 'ex', ex, lessonId: x.l} : null; }).filter(Boolean).slice(0, 12);
    if (!items.length) {
      app.innerHTML = topBar() + `<main class="home" style="grid-template-columns:minmax(0,1fr)"><div class="intro"><h1>Review</h1><p>You have no missed exercises right now. The ones you miss are saved here.</p>${dailyBox()}<p><a class="btn ghost" href="#home">Back to the course map</a></p></div></main>`;
      return;
    }
    player({steps: items, review: true, onAnswer: (s, pts) => S.addPoints(pts), doneTitle: 'Review finished',
      savedNote: () => 'Saved. Your points are kept, and the exercises you have not solved yet are still in Review.'});
  }

  /* ---------- daily review: five exercises from lessons finished on earlier days ---------- */
  // The pool: every exercise of those lessons, except proofs to write and exercises that continue the one before (follows: true).
  const dailyPool = () => allLessons.filter(l => written(l) && S.isDone(l.id) && S.get().done[l.id].date < S.today())
    .map(l => ({id: l.id, ex: GW.lessons[l.id].exercises.filter(x => x.type !== 'own' && !x.follows)})).filter(l => l.ex.length);
  // Up to two exercises the student missed, then the lessons not seen for longest, one exercise from each in turn.
  function pickDaily() {
    const {done, seen, missed} = S.get(), out = [];
    const last = (l, e) => seen[l + '/' + e] || '';
    const by = f => (a, b) => f(a) < f(b) ? -1 : f(a) > f(b) ? 1 : 0;
    const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
    const lessons = shuffle(dailyPool()).map(l => ({id: l.id, ex: shuffle(l.ex).sort(by(x => last(l.id, x.id))), last: [done[l.id].date, ...l.ex.map(x => last(l.id, x.id))].sort().pop()})).sort(by(l => l.last));
    const add = (l, x) => { out.push({l: l.id, e: x.id}); l.ex = l.ex.filter(y => y !== x); l.used = (l.used || 0) + 1; };
    for (const m of shuffle(missed)) { const l = lessons.find(l => l.id === m.l), x = l && l.ex.find(x => x.id === m.e); if (x && out.length < 2) add(l, x); }
    while (out.length < 5) {
      const left = lessons.filter(l => l.ex.length);
      if (!left.length) break;
      const l = left.sort((a, b) => (a.used || 0) - (b.used || 0))[0];   // a stable sort, so equal ones stay oldest first
      add(l, l.ex[0]);
    }
    return shuffle(out);
  }
  const dailySteps = items => items.map(x => { const L = GW.lessons[x.l], ex = L && L.exercises.find(e => e.id === x.e); return ex && {kind: 'ex', ex, lessonId: x.l}; });
  // none: no finished lesson yet; wait: the first set comes tomorrow; ready, started (n of t answered) or done.
  function dailyState() {
    const d = S.daily();
    if (d && d.items.length && dailySteps(d.items).every(Boolean)) return {state: !d.at || !d.at.i ? 'ready' : d.at.i >= d.at.of ? 'done' : 'started', n: d.at ? d.at.i : 0, t: d.items.length, d};
    const t = Math.min(5, dailyPool().reduce((n, l) => n + l.ex.length, 0));
    return {state: t ? 'ready' : Object.keys(S.get().done).length ? 'wait' : 'none', t};
  }
  function dailyBox() {
    const {state, n, t} = dailyState();
    const text = {none: 'Once you have finished a lesson, a few of its questions come back here, five a day, so that it stays with you.',
      wait: 'From tomorrow, five questions a day from the lessons you have finished, so that they stay with you.',
      ready: `${t === 5 ? 'Five questions' : 'A few questions'} from lessons you have finished, so that they stay with you.`,
      started: `${n} of ${t} questions answered.`, done: 'Done for today. Tomorrow there will be new questions.'}[state];
    return `<h2>Daily review</h2><p>${text}</p>${state === 'ready' || state === 'started' ? `<p><a class="btn ghost" href="#daily">${state === 'ready' ? 'Start today\'s review' : 'Continue'}</a></p>` : ''}`;
  }
  function daily() {
    document.title = 'Graphwalk daily review';
    let {state, d} = dailyState();
    if (state === 'none' || state === 'wait') { location.hash = 'home'; return; }
    if (!d) { S.setDaily(pickDaily()); d = S.daily(); }
    player({
      steps: dailySteps(d.items), review: true, daily: true,
      at: d.at, keep: p => S.keepDaily(p),
      savedNote: p => p.i > 0 ? `Saved. Today's review will go on at question ${p.i + 1} of ${p.of}.` : '',
      onAnswer: (s, pts) => { S.addPoints(pts); S.saw(s.lessonId, s.ex.id); },
      doneText: () => { const n = S.streak(); return `${n > 1 ? `You have practiced ${n} days in a row. ` : ''}Tomorrow there will be new questions.`; },
      doneTitle: 'Today\'s review is done'
    });
  }

  /* ---------- ideas and words, in a panel over the page ---------- */
  function ideaBody(el, idea, draw) {
    el.insertAdjacentHTML('beforeend', `<div class="prose">${GW.md(idea.body)}</div>`);
    if (idea.figures) GW.figures(el, idea.figures, {draw});
    if (idea.after) el.insertAdjacentHTML('beforeend', `<div class="prose">${GW.md(idea.after)}</div>`);
  }
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const words = GW.words.map(([t, l, k, d]) => ({t, l, k, d, name: plain(t), text: plain(d)})).sort((a, b) => a.name < b.name ? -1 : 1);
  // Words whose name starts with q, then those with q anywhere in the name, then those whose definition mentions it.
  function findWords(q) {
    q = plain(q);
    if (!q) return words;
    const rank = w => w.name.startsWith(q) ? 0 : (' ' + w.name).includes(' ' + q) ? 1 : w.name.includes(q) ? 2 : q.length > 2 && (' ' + w.text).includes(' ' + q) ? 3 : 4;
    return words.map(w => [rank(w), w]).filter(p => p[0] < 4).sort((a, b) => a[0] - b[0]).map(p => p[1]);
  }
  const wordRow = w => w.html = w.html || `<div class="word"><dt>${GW.mi(w.t)}</dt><dd>${GW.mi(w.d)}<button type="button" class="btn link" data-l="${w.l}" data-k="${w.k}">${GW.lessons[w.l].sec}: ${GW.mi(GW.lessons[w.l].ideas[w.k - 1].title)}</button></dd></div>`;
  const noWord = q => `<p class="ref">No word matches “${GW.esc(q.trim())}”. Try a shorter part of it.</p>`;
  const onWord = e => { const b = e.target.closest('[data-l]'); if (b) ideas(b.dataset.l, +b.dataset.k); };

  const panel = document.createElement('dialog');
  panel.className = 'panel';
  document.body.appendChild(panel);
  panel.addEventListener('click', e => { if (e.target === panel) panel.close(); });   // a tap beside the panel closes it
  // The ideas of a lesson, each one opening under its title (the k-th open from the start), with a search over all the words above them.
  function ideas(id, k = 0) {
    const L = GW.lessons[id], ui = C.units.indexOf(allLessons.find(l => l.id === id).unit);
    panel.style.cssText = unitVars(ui);
    panel.innerHTML = `<div class="in"><header><h2>${L.ideas.length ? `Ideas of Section ${L.sec}` : 'Look up a word'}</h2><button type="button" class="x" aria-label="Close">&times;</button></header>
      <input type="search" class="find" placeholder="Look up any word of the course" aria-label="Look up any word of the course" autocomplete="off">
      <div class="res" hidden></div>
      <div class="cards">${L.ideas.map((x, j) => `<details${j + 1 === k ? ' open' : ''}><summary>${GW.mi(x.title)}</summary><div class="body"></div></details>`).join('')}</div></div>`;
    if (!panel.open) panel.showModal();
    panel.querySelector('.x').addEventListener('click', () => panel.close());
    panel.querySelectorAll('details').forEach((d, j) => {
      const fill = () => { const b = d.querySelector('.body'); if (d.open && !b.firstChild) ideaBody(b, L.ideas[j], false); };
      d.addEventListener('toggle', fill); fill();
    });
    const q = panel.querySelector('.find'), res = panel.querySelector('.res'), cards = panel.querySelector('.cards');
    q.addEventListener('input', () => {
      const on = !!plain(q.value), hit = on ? findWords(q.value) : [];
      res.hidden = !on; cards.hidden = on;
      res.innerHTML = hit.length ? `<dl>${hit.slice(0, 12).map(wordRow).join('')}</dl>` : on ? noWord(q.value) : '';
    });
    res.addEventListener('click', onWord);
    const open = k && panel.querySelectorAll('details')[k - 1];
    panel.querySelector('.in').scrollTop = 0;
    if (open) { open.scrollIntoView({block: 'start'}); open.querySelector('summary').focus({preventScroll: true}); }
    else panel.querySelector('.x').focus();   // not the search field: on a phone that would bring up the keyboard
  }

  function wordsPage() {
    document.title = 'Graphwalk words';
    app.innerHTML = topBar() + `<main class="home words"><div class="intro"><h1>Words</h1><p>Every term and named theorem of the course. Tap the section under a word to read the idea it comes from.</p></div>
      <div class="bar"><input type="search" class="find" placeholder="Search the words" aria-label="Search the words" autocomplete="off"><span class="ref" role="status"></span></div>
      <div class="res"></div></main>`;
    const q = app.querySelector('.find'), res = app.querySelector('.res'), count = app.querySelector('[role=status]');
    const show = () => {
      const hit = findWords(q.value), on = !!plain(q.value);
      count.textContent = `${hit.length} ${hit.length === 1 ? 'word' : 'words'}`;
      if (!hit.length) { res.innerHTML = noWord(q.value); return; }
      if (on) { res.innerHTML = `<dl>${hit.map(wordRow).join('')}</dl>`; return; }
      const groups = {};
      for (const w of hit) { const c = /^[a-z]/.test(w.name) ? w.name[0].toUpperCase() : '0–9'; (groups[c] = groups[c] || []).push(w); }
      res.innerHTML = Object.entries(groups).map(([c, ws]) => `<h2>${c}</h2><dl>${ws.map(wordRow).join('')}</dl>`).join('');
    };
    q.addEventListener('input', show);
    res.addEventListener('click', onWord);
    show();
  }

  function route() {
    const h = location.hash.replace(/^#/, '');
    if (panel.open) panel.close();
    window.scrollTo(0, 0);
    if (h.startsWith('lesson-')) lesson(h.slice(7));
    else if (h === 'review') review();
    else if (h === 'daily') daily();
    else if (h === 'words') wordsPage();
    else home();
  }
  window.addEventListener('hashchange', route);
  route();
}

/* Graphwalk graph tool: draws a graph in SVG at real pixel size and lets the student work on it.
   Modes: 'view' (figure only), 'vertices' (tap to select vertices), 'edges' (tap to select edges),
          'build' (tap two vertices to add or remove the edge between them),
          'walk' (tap vertices in order along edges; tap the last vertex again to step back).
          'color' (tap a vertex to cycle through the colors and back to none),
          'tap' (each tap is reported to opts.onTap; the caller sets the marks with mark()),
          'remove' (tap vertices or, with opts.removeWhat 'edges', edges to delete them; components of the rest are shaded),
          'orient' (tap an edge to give it a direction, again to reverse it). Walks follow arcs in a directed graph.
          'paint' (tap an edge to cycle its color through opts.colors colors and back to none),
          'label' (tap a vertex to choose it; the caller gives it a number with setNumber; edge labels |f(u) - f(v)| appear),
          'drag' (drag vertices, or move a focused vertex with the arrow keys; crossing edges are drawn in red),
          'contract' (tap an edge to contract it; after setAction('delete'), tap a vertex or an edge to delete it).
   spec.torus: draw the torus as a rectangle whose opposite sides are glued; spec.wrap: {'a-b': [dx, dy]} says that the
   edge from a reaches b + (dx, dy), leaving the rectangle on one side and coming back on the other (view only).
   opts.small: a compact figure; unlabelled vertices (label '') are then drawn as dots.
   spec.dots: draw unlabelled vertices as dots in a full-size figure too.
   spec.colors: {id: 1 to 7}; with spec.colorNums (and always in color mode with more than 2 colors) each colored vertex shows its color's number.
   spec.numbers: {id: number} vertex numbers in a figure, with the edge differences. spec.patterns: dash patterns for edge classes.
   A label 'u_1' is drawn as u with subscript 1.
   A vertex with who: 'Uma' has that name written below it, or on another side with side: 'left', 'right' or 'above'.
   spec.highlight: edges drawn highlighted in a figure. spec.weights: {edge: number} labels on the edges. spec.colors: {id: 1 or 2} colored vertices in a figure.
   A graph spec: {vertices:[{id,x,y,label?}], edges:['ab', 'a-b' or ['a','b']], ratio?:number}
   with x and y between 0 and 1. */
window.GW = window.GW || {};
{
  const NS = 'http://www.w3.org/2000/svg';
  const ekey = (u, v) => [String(u), String(v)].sort().join('|');
  // An edge or arc can be written ['a', 'b'], 'a-b', 'a>b' (an arc) or 'ab' (one-character names).
  const parseEdge = e => Array.isArray(e) ? e.map(String) : String(e).includes('>') ? String(e).split('>') : String(e).includes('-') ? String(e).split('-') : String(e).split('');
  GW.ekey = ekey;
  GW.parseEdge = parseEdge;
  GW.edgeKey = e => ekey(...parseEdge(e));
  GW.edgeLabel = k => k.split(/[|>]/).join('');
  GW.arcKey = e => parseEdge(e).join('>');   // directed: 'a>b' is the arc from a to b
  GW.paintNames = ['green', 'amber', 'violet', 'teal', 'rose', 'brown'];
  GW.redBlue = ['red', 'blue'];   // paint palette 'rb': class 1 red, class 2 blue
  GW.colorNames = ['blue', 'yellow', 'green', 'violet', 'teal', 'rose', 'brown'];   // vertex colors 1 to 7
  let svgCount = 0;

  /* The walker: a little person, feet at (0, 0) and 44 high, used on the course graph and in lesson figures.
     walkerSvg(k): its drawing at k times that size. walkerPose: puts it at (x, y); sw swings the legs and arms, go says it is walking. */
  const limb = (cls, x1, y1, x2, y2) => `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
  GW.walkerArt = limb('leg', -2.6, -15, -4, -1.5) + limb('leg', 2.6, -15, 4, -1.5) + limb('arm', -5.5, -26, -10, -17) + limb('arm', 5.5, -26, 10, -17) +
    `<rect class="shirt" x="-6.5" y="-29" width="13" height="16" rx="4.5"/><circle class="face" cy="-36" r="7.2"/><path class="hair" d="M-7.6 -36.5 A7.6 7.6 0 0 1 7.6 -36.5 Q2 -38.5 0 -41 Q-3 -38 -7.6 -36.5 Z"/>
    <g class="eyes"><circle cx="-2.6" cy="-35.4" r="1.1"/><circle cx="2.6" cy="-35.4" r="1.1"/></g><path class="smile" d="M-2.6 -32.6 Q0 -30.6 2.6 -32.6"/>`;
  GW.walkerSize = VR => VR > 17 ? 1.15 : 0.85;   // in lesson figures, from the vertex radius
  // holds: drawing of something in the walker's right hand, which is at (10, -17).
  GW.walkerSvg = (k, holds = '') => `<g class="walker" aria-hidden="true"><g class="bob"><g transform="scale(${k})">${GW.walkerArt}${holds}</g></g></g>`;
  GW.walkerPose = (el, x, y, sw = 0, go = false) => {
    el.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    el.classList.toggle('go', go);
    const [l, r] = el.querySelectorAll('.leg'), [al, ar] = el.querySelectorAll('.arm');
    l.setAttribute('x2', -4 + sw); r.setAttribute('x2', 4 - sw); al.setAttribute('x2', -10 - sw / 2); ar.setAttribute('x2', 10 - sw / 2);
  };

  GW.graph = function (box, spec, opts = {}) {
    const mode = opts.mode || 'view';
    const verts = spec.vertices.map(v => ({...v, id: String(v.id)}));
    const byId = Object.fromEntries(verts.map(v => [v.id, v]));
    const start = verts.map(v => ({...v}));   // drag and contract modes: the vertices as first given
    const directed = !!spec.directed, multi = !!spec.multi;
    const keyOf = directed ? GW.arcKey : GW.edgeKey;
    // Multigraphs and pseudographs (view only) keep every edge, repeats and loops included.
    const multiList = multi ? (spec.edges || []).map(parseEdge) : [];
    const fixed = new Set(multi ? [] : (spec.edges || []).map(keyOf));
    const mid = 'gw' + (++svgCount);
    let added = new Set();          // build mode: edges the student has added
    let sel = new Set();            // selected vertex ids or edge keys
    let pend = null;                // build mode: first vertex tapped
    let locked = false;
    let seq = [];                   // walk mode: the vertices tapped so far
    let badges = {};                // vertex id -> short text shown in a badge (tap mode)
    let flagged = new Set();        // vertices or edges marked red from outside (locate mode: vertices with the same code)
    let shaded = new Set();         // vertices drawn with a light fill (dominate mode: dominated vertices)
    let paths = [];                 // walk mode: finished paths (lists of vertex ids), each drawn in its own color
    let orient = {};                // orient mode: edge key -> arc key 'a>b' (edges with no entry are not yet directed)
    let paint = {};                 // paint mode: edge key -> color class 1..ncol (edges with no entry are unpainted)
    let nums = Object.fromEntries(Object.entries(spec.numbers || {}).map(([v, n]) => [String(v), n]));   // label mode: vertex id -> number
    const removeWhat = opts.removeWhat === 'edges' ? 'edges' : 'vertices';   // remove mode: what a tap deletes
    const keep = new Set((opts.keep || []).map(String));                       // remove mode: vertices that cannot be deleted
    const ncol = opts.colors || 2;
    let col = Object.assign({}, spec.colors || {});   // color mode and figures: vertex id -> 1..ncol
    const lit = new Set((spec.highlight || []).map(keyOf));
    // Torus figures: the offset of each edge from its first end (in sorted order) to its second.
    const wraps = {};
    Object.entries(spec.wrap || {}).forEach(([e, w]) => { const [a, b] = parseEdge(e); const k = ekey(a, b); wraps[k] = k.split('|')[0] === a ? w : [-w[0], -w[1]]; });
    // Drag mode: has anything been moved yet, and what is wrong with the drawing now (in pixels).
    let moved = false, problems = {cross: [], through: [], close: []}, frame = null, dragging = null, raf = 0;
    // Contract mode: rep maps each first-given vertex to the vertex it was merged into; deleted vertices and edges; history.
    const startEdges = [...fixed];
    let rep = Object.fromEntries(start.map(v => [v.id, v.id])), delV = new Set(), delE = new Set(), hist = [], action = 'contract';
    const find = x => rep[x] === x ? x : find(rep[x]);
    function rebuild() {
      const groups = {};
      start.forEach(v => { if (!delV.has(v.id)) (groups[find(v.id)] = groups[find(v.id)] || []).push(v); });
      verts.length = 0;
      Object.keys(byId).forEach(k => delete byId[k]);
      for (const [r, ms] of Object.entries(groups)) {
        const lab = ms.every(m => m.label === '') ? '' : ms.map(m => m.label != null ? m.label : m.id).join('');
        const v = {id: r, x: ms.reduce((a, m) => a + m.x, 0) / ms.length, y: ms.reduce((a, m) => a + m.y, 0) / ms.length, label: lab, size: ms.length};
        verts.push(v); byId[r] = v;
      }
      fixed.clear();
      startEdges.forEach(k => { if (delE.has(k)) return; const [a, b] = k.split('|').map(find); if (a !== b && byId[a] && byId[b]) fixed.add(ekey(a, b)); });
    }
    // spec.weights: {edge: number}, drawn as a small label at the middle of each edge.
    const wts = Object.fromEntries(Object.entries(spec.weights || {}).map(([e, w]) => [keyOf(e), w]));

    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('role', 'img');
    // Paint mode and spec.patterns: each edge color class also gets its own dash pattern, so colors need not be told apart.
    if (mode === 'paint' || spec.patterns) svg.classList.add('pat');
    // opts.svgClass / spec.palette: 'rb' draws edge classes 1 and 2 as red (dashed) and blue (solid); 'pickred' draws
    // selected edges red and the others blue (an edge coloring given by tapping the red edges).
    [opts.svgClass, spec.palette].filter(Boolean).forEach(c => svg.classList.add(c));
    svg.setAttribute('aria-label', opts.label || 'Graph drawing');
    box.appendChild(svg);

    const allEdges = () => [...fixed, ...added];
    // Every edge or arc to draw: {a, b, k}. Loops have a === b.
    const links = () => multi ? multiList.map(([a, b], i) => ({a, b, k: 'm' + i}))
      : allEdges().map(k => { const [a, b] = k.split(directed ? '>' : '|'); return {a, b, k}; });
    const isMath = s => /^[a-z]$/i.test(s) || /^[a-z]_\d$/i.test(s);

    function draw() {
      const W = box.clientWidth || 320;
      // Wide boxes (a single graph on a laptop) are drawn taller, with larger vertices and labels.
      const wide = W >= 600 && !opts.small;
      const H = Math.round(Math.min(wide ? 430 : 360, Math.max(opts.small ? 120 : 190, W * (spec.ratio || 0.6))));
      box.style.height = H + 'px';
      svg.classList.toggle('big', wide);
      const showDeg = !!(opts.showDeg || spec.showDeg);
      const showBadges = showDeg || Object.keys(badges).length > 0;
      // Narrow boxes (two graphs side by side on a phone) get a little more room; small figures of unlabelled dots need less margin.
      const dots = (!!opts.small || !!spec.dots) && verts.every(v => v.label === '');
      const VR = dots ? 7 : wide ? 20 : 17;   // vertex radius
      const pad = showBadges || opts.badgeRoom ? (W < 240 ? 36 : 42) : dots ? 20 : 32;
      // spec.square: draw in a centered square, so that circles stay round in wide boxes.
      const side = Math.min(W, H) - 2 * pad, ox = (W - side) / 2;
      frame = spec.square ? {x0: ox, y0: (H - side) / 2, w: side, h: side} : {x0: pad, y0: pad, w: W - 2 * pad, h: H - 2 * pad};
      const P = v => [frame.x0 + v.x * frame.w, frame.y0 + v.y * frame.h];
      // opts.walkOn: vertices the walker will stand on; the figure grows at the top until there is room for it.
      const head = opts.walkOn ? Math.ceil(Math.max(0, 44 * GW.walkerSize(VR) + VR + 6 - Math.min(...opts.walkOn.map(id => P(byId[id])[1])))) : 0;
      frame.y0 += head;
      if (head) box.style.height = H + head + 'px';
      const focusKey = document.activeElement && box.contains(document.activeElement) ? document.activeElement.dataset.k : null;
      let out = `<defs><marker id="${mid}n" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path class="ah" d="M0,0 L10,5 L0,10 z"/></marker><marker id="${mid}s" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path class="ah s" d="M0,0 L10,5 L0,10 z"/></marker></defs>`;
      const L = links();
      if (mode === 'drag') problems = GW.geom.problems(Object.fromEntries(verts.map(v => [v.id, P(v)])), L.map(l => l.k), VR);
      const bad = new Set([...problems.cross.flat(), ...problems.through.flat(), ...problems.close.flat(), ...flagged]);
      // Color mode with opts.conflicts: edges whose two ends have the same color are drawn in red.
      if (mode === 'color' && opts.conflicts) L.forEach(l => { if (col[l.a] && col[l.a] === col[l.b]) bad.add(l.k); });
      // Numbered colors (more than 2 colors, or spec.colorNums): each colored vertex also shows its color's number.
      const cnum = (mode === 'color' && ncol > 2) || !!spec.colorNums;
      const rw = frame.w, rh = frame.h;
      if (spec.torus) {
        const {x0, y0} = frame, m = (a, b) => (a + b) / 2;
        out += `<clipPath id="${mid}c"><rect x="${x0}" y="${y0}" width="${rw}" height="${rh}"/></clipPath><rect class="tor" x="${x0}" y="${y0}" width="${rw}" height="${rh}"/>`;
        // Chevrons on the glued sides: one on the top and bottom, two on the left and right.
        const ch = (x, y, dx, dy) => `<path class="torm" d="M ${x - 6 * dx - 6 * dy} ${y - 6 * dy - 6 * dx} L ${x} ${y} L ${x - 6 * dx + 6 * dy} ${y - 6 * dy + 6 * dx}"/>`;
        out += ch(m(x0, x0 + rw), y0, 1, 0) + ch(m(x0, x0 + rw), y0 + rh, 1, 0) + ch(x0, m(y0, y0 + rh) - 5, 0, 1) + ch(x0, m(y0, y0 + rh) + 5, 0, 1) + ch(x0 + rw, m(y0, y0 + rh) - 5, 0, 1) + ch(x0 + rw, m(y0, y0 + rh) + 5, 0, 1);
      }
      // Remove mode: sel holds the deleted vertices or edges; the components of what remains are numbered.
      const removing = mode === 'remove';
      const comp = {};
      if (removing) {
        const Vr = verts.map(v => v.id).filter(id => !sel.has(id));
        const Er = allEdges().filter(k => !sel.has(k) && !k.split('|').some(x => sel.has(x)));
        let c = 0;
        for (const s0 of Vr) {
          if (comp[s0] != null) continue;
          comp[s0] = c; const st = [s0];
          while (st.length) { const x = st.pop(); for (const k of Er) { const [p, q] = k.split('|'); const y = p === x ? q : q === x ? p : null; if (y != null && comp[y] == null) { comp[y] = c; st.push(y); } } }
          c++;
        }
      }
      // Walk mode: edges of finished paths, and spec.edgeClass in figures, get a color class p1 to p4.
      const pcls = {};
      Object.entries(spec.edgeClass || {}).forEach(([e, i]) => { pcls[keyOf(e)] = i; });
      paths.forEach((p, i) => p.forEach((x, j) => { if (j) pcls[ekey(p[j - 1], x)] = i % 4 + 1; }));
      if (mode === 'paint') Object.assign(pcls, paint);
      const labPos = {};               // spec.edgeLabels (multigraphs): where each edge's label goes
      const pts0 = verts.map(P);
      const gx = pts0.reduce((a, p) => a + p[0], 0) / pts0.length, gy = pts0.reduce((a, p) => a + p[1], 0) / pts0.length;
      // Group parallel links (same two vertices, either direction) so they can be spread out as curves.
      const groups = {};
      const loopAng = {}, names = [];
      L.forEach(l => { const g = [l.a, l.b].sort().join('|'); (groups[g] = groups[g] || []).push(l); });
      for (const g of Object.values(groups)) {
        g.forEach((l, j) => {
          const k = l.k;
          const onWalk = mode === 'walk' && seq.some((x, i) => i && (directed ? seq[i - 1] + '>' + x : ekey(seq[i - 1], x)) === k);
          const od = mode === 'orient' ? orient[k] : null;          // orient mode: the direction chosen for this edge
          const [pa, pb] = od ? od.split('>') : [l.a, l.b];
          const dir = directed || !!od;
          const hot = (!removing && sel.has(k)) || lit.has(k) || onWalk || (directed && added.has(k));
          const gone = removing && (sel.has(k) || sel.has(l.a) || sel.has(l.b));
          const cls = 'e' + (hot ? ' sel' : '') + (bad.has(k) ? ' x' : '') + (added.has(k) ? ' add' : '') + (gone ? ' gone' : '') + (pcls[k] && !hot ? ' p' + pcls[k] : '') + ((mode === 'orient' && !od) || (mode === 'paint' && !paint[k]) ? ' un' : '');
          let d;
          if (wraps[k] && (wraps[k][0] || wraps[k][1])) {
            // Torus: draw the edge and its translates, clipped to the rectangle.
            const [wx, wy] = wraps[k], [x1, y1] = P(byId[l.a]), [x2, y2] = P(byId[l.b]);
            const segs = [];
            for (const i of wx ? [0, -wx] : [0]) for (const j of wy ? [0, -wy] : [0]) segs.push(`M ${x1 + i * rw} ${y1 + j * rh} L ${x2 + (wx + i) * rw} ${y2 + (wy + j) * rh}`);
            out += `<path class="${cls}" data-e="${GW.esc(k)}" clip-path="url(#${mid}c)" d="${segs.join(' ')}"/>`;
            return;
          } else if (l.a === l.b) {
            // Loop: a small circle on the outer side of the vertex; further loops turn around it.
            const [x, y] = P(byId[l.a]);
            const t = Math.atan2(y - gy, x - gx) + j * Math.PI / 2.5;
            (loopAng[l.a] = loopAng[l.a] || []).push(t);
            const cx = x + Math.cos(t) * 27, cy = y + Math.sin(t) * 27;
            d = `M ${cx + 13} ${cy} a 13 13 0 1 0 -26 0 a 13 13 0 1 0 26 0`;
            labPos[k] = [x + Math.cos(t) * 33, y + Math.sin(t) * 33];
          } else {
            const [lo] = [pa, pb].sort();
            const [x1, y1] = P(byId[pa]), [x2, y2] = P(byId[pb]);
            const len = Math.hypot(x2 - x1, y2 - y1) || 1;
            // The normal is taken from the sorted pair, so arcs in opposite directions bend apart.
            const sgn = pa === lo ? 1 : -1;
            const nx = -(y2 - y1) / len * sgn, ny = (x2 - x1) / len * sgn;
            const off = (j - (g.length - 1) / 2) * (directed ? 44 : 36);
            const cx = (x1 + x2) / 2 + nx * off, cy = (y1 + y2) / 2 + ny * off;
            const trim = (ax, ay, bx, by, r) => { const q = Math.hypot(bx - ax, by - ay) || 1; return [ax + (bx - ax) / q * r, ay + (by - ay) / q * r]; };
            const vr = VR;
            const [sx, sy] = dir ? trim(x1, y1, cx, cy, vr + 1) : [x1, y1];
            const [ex, ey] = dir ? trim(x2, y2, cx, cy, vr + 3) : [x2, y2];
            d = off === 0 ? `M ${sx} ${sy} L ${ex} ${ey}` : `M ${sx} ${sy} Q ${cx} ${cy} ${ex} ${ey}`;
            // spec.labelT: where along a straight edge its label sits (from its first end), so crossing edges keep their labels apart.
            const lt = off === 0 && spec.labelT != null ? spec.labelT : 0.5;
            labPos[k] = off === 0 ? [x1 + (x2 - x1) * lt, y1 + (y2 - y1) * lt] : [0.25 * x1 + 0.5 * cx + 0.25 * x2, 0.25 * y1 + 0.5 * cy + 0.25 * y2];
          }
          const arrow = dir && l.a !== l.b ? ` marker-end="url(#${mid}${hot ? 's' : 'n'})"` : '';
          out += `<path class="${cls}" data-e="${GW.esc(k)}" d="${d}"${arrow}/>`;
          if (mode === 'edges' || mode === 'orient' || mode === 'paint' || mode === 'contract' || (mode === 'build' && added.has(k)) || (removing && removeWhat === 'edges')) {
            const name = GW.edgeLabel(k);
            out += `<path class="eh" data-k="e:${GW.esc(k)}" tabindex="0" role="button" aria-label="${directed ? 'arc' : 'edge'} ${GW.esc(name)}${wts[k] != null ? ', weight ' + wts[k] : ''}${sel.has(k) ? ', selected' : ''}${mode === 'paint' ? ', ' + (paint[k] ? GW.paintNames[paint[k] - 1] : 'not painted') : ''}" d="${d}"/>`;
          }
        });
      }
      // Edge weights, or the edge labels |f(u) - f(v)| of numbered vertices, drawn on top of the edges (straight edges only);
      // taps pass through to the edge. A difference that occurs on two edges is marked.
      const diff = l => nums[l.a] != null && nums[l.b] != null ? Math.abs(nums[l.a] - nums[l.b]) : null;
      const seen = {};
      L.forEach(l => { const d = diff(l); if (d != null) seen[d] = (seen[d] || 0) + 1; });
      for (const l of L) {
        const d = diff(l), w = wts[l.k] != null ? wts[l.k] : d;
        if (w == null || l.a === l.b) continue;
        const [x1, y1] = P(byId[l.a]), [x2, y2] = P(byId[l.b]);
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, tw = 10 + 8 * String(w).length;
        const dup = wts[l.k] == null && (seen[d] > 1 || d === 0);
        out += `<g class="wt${dup ? ' dup' : ''}" data-e="${GW.esc(l.k)}" aria-hidden="true"><rect x="${mx - tw / 2}" y="${my - 11}" width="${tw}" height="22" rx="6"/><text x="${mx}" y="${my + 0.5}">${GW.esc(w)}</text></g>`;
      }
      // spec.edgeLabels: a short label for each edge of a multigraph, in the order of spec.edges (drawn on the edge).
      if (multi && spec.edgeLabels) L.forEach((l, i) => {
        const p = labPos[l.k], t = spec.edgeLabels[i];
        if (!p || t == null) return;
        const tw = 10 + 7 * String(t).length;
        out += `<g class="wt el" data-e="${GW.esc(l.k)}" aria-hidden="true"><rect x="${p[0] - tw / 2}" y="${p[1] - 9}" width="${tw}" height="18" rx="5"/><text x="${p[0]}" y="${p[1] + 0.5}">${GW.esc(t)}</text></g>`;
      });
      for (const v of verts) {
        const [x, y] = P(v);
        const num = nums[v.id];
        const lab = num != null ? String(num) : v.label != null ? String(v.label) : v.id;
        const inWalk = mode === 'walk' && seq.includes(v.id);
        const atEnd = mode === 'walk' && seq.length && seq[seq.length - 1] === v.id;
        const cls = 'v' + (bad.has(v.id) ? ' x' : '') + (shaded.has(v.id) ? ' dom' : '') + (num != null ? ' lab' : '') + ((!removing && sel.has(v.id)) || inWalk ? ' sel' : '') + (pend === v.id || atEnd ? ' pend' : '') + (col[v.id] ? ' c' + col[v.id] : '') +
          (removing ? (sel.has(v.id) ? ' gone' : ' k' + (comp[v.id] % 5)) : '');
        out += `<circle class="${cls}${dots ? ' dot' : ''}" cx="${x}" cy="${y}" r="${VR}"/>`;
        const sub = /^([a-z])_(\d+)$/i.exec(v.label != null ? String(v.label) : v.id);   // 'u_1': italic u with subscript 1
        const cn = cnum && col[v.id] && !dots ? col[v.id] : null;
        out += cn && (v.label === '') ? `<text class="vl n num" x="${x}" y="${y + 1}">${cn}</text>`
          : num != null ? `<text class="vl n num" x="${x}" y="${y + 1}">${num}</text>`
          : sub && num == null ? `<text class="vl m" x="${x}" y="${y + 1}">${sub[1]}<tspan class="sb" dy="5">${sub[2]}</tspan></text>`
          : `<text class="vl ${isMath(lab) || (mode === 'contract' && /^[a-z]+$/i.test(lab)) ? 'm' : 'n'}${lab.length > 2 ? ' sm' : ''}" x="${x}" y="${y + 1}">${GW.esc(lab)}</text>`;
        if (v.who) {
          const [dx, dy, anchor] = {left: [-VR - 7, 1, 'end'], right: [VR + 7, 1, 'start'], above: [0, -VR - 12, 'middle']}[v.side] || [0, VR + 14, 'middle'];
          const long = v.who.length * (VR > 17 ? 10 : 8.5), x0 = x + dx - {start: 0, middle: long / 2, end: long}[anchor];
          names.push({x0, x1: x0 + long, y: y + dy});     // roughly the room the name takes
          out += `<text class="who" text-anchor="${anchor}" x="${x + dx}" y="${y + dy}">${GW.esc(v.who)}</text>`;
        }
        if (cn && v.label !== '') out += `<g class="cn" aria-hidden="true"><circle cx="${x + VR - 2}" cy="${y - VR + 2}" r="9"/><text x="${x + VR - 2}" y="${y - VR + 2.5}">${cn}</text></g>`;
        const name = v.label != null ? String(v.label) : v.id;
        const spoken = (sub ? sub[1] + ' ' + sub[2] : name || v.who || 'without a name') + (num != null ? ', number ' + num : '') + (col[v.id] && (mode === 'color' || cnum) ? ', color ' + col[v.id] + ' ' + GW.colorNames[col[v.id] - 1] : '');
        if (mode === 'vertices' || mode === 'build' || mode === 'walk' || mode === 'color' || mode === 'tap' || mode === 'label' || mode === 'drag' || (mode === 'contract' && action === 'delete') || (removing && removeWhat === 'vertices' && !keep.has(v.id))) {
          out += `<circle class="vh" data-k="v:${GW.esc(v.id)}" tabindex="0" role="button" aria-label="vertex ${GW.esc(spoken)}${sel.has(v.id) || pend === v.id ? ', selected' : ''}${mode === 'drag' ? ' (drag, or use the arrow keys)' : ''}" cx="${x}" cy="${y}" r="${Math.max(24, VR + 7)}"/>`;
        }
      }
      if (showBadges) {
        // Badges (degrees, or partner labels in tap mode), placed where they clear the edges at each vertex.
        const pts = verts.map(P);
        const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length;
        const E = allEdges();
        const angDiff = (a, b) => { const d = Math.abs(a - b) % (2 * Math.PI); return d > Math.PI ? 2 * Math.PI - d : d; };
        verts.forEach((v, j) => {
          const [x, y] = pts[j];
          // Try 16 directions; prefer one far from this vertex's edges, then one pointing outward, inside the box and off the names.
          const used = L.filter(l => l.a !== l.b && (l.a === v.id || l.b === v.id)).map(l => {
            const o = byId[l.a === v.id ? l.b : l.a]; const [ox, oy] = P(o); return Math.atan2(oy - y, ox - x);
          }).concat(loopAng[v.id] || []);
          const outward = Math.atan2(y - cy, x - cx);
          const onName = (bx, by) => names.some(n => Math.abs(by - n.y) < 21 && bx > n.x0 - 13 && bx < n.x1 + 13);
          let best = null, bestScore = -Infinity;
          for (let t = 0; t < 16; t++) {
            const a = t * Math.PI / 8;
            const bx = x + Math.cos(a) * (VR + 12), by = y + Math.sin(a) * (VR + 12);
            const clear = used.length ? Math.min(...used.map(u => angDiff(a, u))) : Math.PI;
            const inside = bx >= 13 && bx <= W - 13 && by >= 13 && by <= H + head - 13;
            const score = Math.min(clear, Math.PI / 2) * 2 - angDiff(a, outward) * 0.35 - (inside ? 0 : 5) - (onName(bx, by) ? 5 : 0);
            if (score > bestScore) { bestScore = score; best = [bx, by]; }
          }
          const bx = Math.min(W - 13, Math.max(13, best[0])), by = Math.min(H + head - 13, Math.max(13, best[1]));
          const d = showDeg ? L.reduce((n, l) => n + (l.a === v.id) + (l.b === v.id), 0) : badges[v.id];
          if (d === undefined) return;
          out += `<g class="dg" aria-hidden="true"><circle cx="${bx}" cy="${by}" r="11.5"/><text x="${bx}" y="${by + 0.5}">${GW.esc(d)}</text></g>`;
        });
      }
      svg.innerHTML = out;
      if (focusKey) { const el = svg.querySelector(`[data-k="${CSS.escape(focusKey)}"]`); if (el) el.focus(); }
      opts.onDraw && opts.onDraw(svg, id => P(byId[id]), VR, L);   // figures that draw themselves (GW.figures)
    }

    function act(k) {
      if (locked || !k) return;
      const [t, id] = [k.slice(0, 1), k.slice(2)];
      if (mode === 'vertices' && t === 'v') sel.has(id) ? sel.delete(id) : sel.add(id);
      else if (mode === 'edges' && t === 'e') sel.has(id) ? sel.delete(id) : sel.add(id);
      else if (mode === 'build') {
        if (t === 'e') { added.delete(id); pend = null; }
        else if (pend === null) pend = id;
        else if (pend === id) pend = null;
        else {
          const ek = directed ? pend + '>' + id : ekey(pend, id);
          if (!fixed.has(ek)) added.has(ek) ? added.delete(ek) : added.add(ek);
          pend = null;
        }
      } else if (mode === 'orient' && t === 'e') {
        const [a, b] = id.split('|');
        orient[id] = orient[id] === a + '>' + b ? b + '>' + a : a + '>' + b;
      } else if (mode === 'remove') {
        if ((removeWhat === 'edges' && t === 'e') || (removeWhat === 'vertices' && t === 'v' && !keep.has(id))) sel.has(id) ? sel.delete(id) : sel.add(id);
        else return;
      } else if (mode === 'paint' && t === 'e') {
        paint[id] = ((paint[id] || 0) + 1) % (ncol + 1);
        if (!paint[id]) delete paint[id];
      } else if (mode === 'contract') {
        if (t === 'v' && action !== 'delete') return;
        hist.push({rep: {...rep}, delV: new Set(delV), delE: new Set(delE)});
        if (t === 'v') start.forEach(v => { if (find(v.id) === id) delV.add(v.id); });
        else if (action === 'delete') startEdges.forEach(e => { const [a, b] = e.split('|').map(find); if (ekey(a, b) === id) delE.add(e); });
        else { const [a, b] = id.split('|'); rep[find(b)] = find(a); }
        rebuild();
      } else if (mode === 'label' && t === 'v') {
        pend = id;                    // tapping the ringed vertex again keeps it ringed
      } else if (mode === 'tap' && t === 'v') {
        opts.onTap && opts.onTap(id);
        return;
      } else if (mode === 'color' && t === 'v') {
        col[id] = ((col[id] || 0) + 1) % (ncol + 1);
        if (!col[id]) delete col[id];
      } else if (mode === 'walk' && t === 'v') {
        const last = seq[seq.length - 1];
        if (!seq.length) seq.push(id);
        else if (id === last) seq.pop();
        else if (fixed.has(directed ? last + '>' + id : ekey(last, id))) seq.push(id);
        else { opts.onNote && opts.onNote(id, last); return; }
      } else return;
      draw();
      opts.onChange && opts.onChange();
    }

    svg.addEventListener('click', e => { if (mode !== 'drag') act(e.target.dataset && e.target.dataset.k); });
    svg.addEventListener('keydown', e => {
      const k = e.target.dataset && e.target.dataset.k;
      if (mode === 'drag' && k && k.startsWith('v:') && /^Arrow/.test(e.key) && !locked) {
        e.preventDefault();
        const v = byId[k.slice(2)], st = e.shiftKey ? 0.1 : 0.03;
        if (e.key === 'ArrowLeft') v.x -= st; if (e.key === 'ArrowRight') v.x += st; if (e.key === 'ArrowUp') v.y -= st; if (e.key === 'ArrowDown') v.y += st;
        v.x = Math.min(1, Math.max(0, v.x)); v.y = Math.min(1, Math.max(0, v.y));
        moved = true; draw(); opts.onChange && opts.onChange();
        return;
      }
      if (mode !== 'drag' && (e.key === 'Enter' || e.key === ' ') && k) { e.preventDefault(); act(k); }
    });
    if (mode === 'drag') {
      svg.classList.add('drag');
      const toUnit = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left - frame.x0) / frame.w, (e.clientY - r.top - frame.y0) / frame.h]; };
      svg.addEventListener('pointerdown', e => {
        const k = e.target.dataset && e.target.dataset.k;
        if (locked || !k || !k.startsWith('v:')) return;
        e.preventDefault();
        const v = byId[k.slice(2)], [ux, uy] = toUnit(e);
        dragging = {v, dx: v.x - ux, dy: v.y - uy};
        svg.setPointerCapture(e.pointerId);
        svg.classList.add('dragging');
      });
      svg.addEventListener('pointermove', e => {
        if (!dragging) return;
        const [ux, uy] = toUnit(e), v = dragging.v;
        v.x = Math.min(1, Math.max(0, ux + dragging.dx)); v.y = Math.min(1, Math.max(0, uy + dragging.dy));
        moved = true;
        if (!raf) raf = requestAnimationFrame(() => { raf = 0; draw(); opts.onMove && opts.onMove(); });
      });
      const end = () => { if (!dragging) return; dragging = null; svg.classList.remove('dragging'); draw(); opts.onChange && opts.onChange(); };
      svg.addEventListener('pointerup', end);
      svg.addEventListener('pointercancel', end);
    }

    const ro = new ResizeObserver(() => draw());
    ro.observe(box);
    draw();

    return {
      selected: () => new Set(sel),
      edges: () => allEdges(),
      added: () => new Set(added),
      vertices: () => verts.map(v => v.id),
      clear() {
        sel = new Set(); added = new Set(); pend = null; seq = []; col = {}; orient = {}; paint = {}; nums = {};
        if (mode === 'drag') { start.forEach(s0 => { byId[s0.id].x = s0.x; byId[s0.id].y = s0.y; }); moved = false; }
        if (mode === 'contract') { rep = Object.fromEntries(start.map(v => [v.id, v.id])); delV = new Set(); delE = new Set(); hist = []; rebuild(); }
        draw(); opts.onChange && opts.onChange();
      },
      // Drag mode.
      moved: () => moved,
      problems: () => problems,
      positions: () => Object.fromEntries(verts.map(v => [v.id, [v.x, v.y]])),
      setPositions(p) { Object.entries(p).forEach(([id, [x, y]]) => { byId[id].x = x; byId[id].y = y; }); moved = true; draw(); },
      // Contract mode.
      setAction(a) { action = a; draw(); },
      current: () => ({V: verts.map(v => v.id), E: [...fixed]}),
      steps: () => hist.length,
      contractAll(es) { es.forEach(e => { const [a, b] = parseEdge(e); hist.push({rep: {...rep}, delV: new Set(delV), delE: new Set(delE)}); rep[find(b)] = find(a); }); rebuild(); draw(); },
      painting: () => Object.assign({}, paint),
      setPainting(p) { paint = {}; Object.entries(p).forEach(([e, c]) => { if (c) paint[GW.edgeKey(e)] = c; }); draw(); },
      setPaintKeys(p) { paint = Object.assign({}, p); draw(); },
      numbers: () => Object.assign({}, nums),
      setNumbers(m) { nums = Object.fromEntries(Object.entries(m).map(([v, n]) => [String(v), n])); pend = null; draw(); },
      // Give vertex v the number n (null clears it); a number already on another vertex moves to v.
      setNumber(v, n) { v = String(v); for (const x of Object.keys(nums)) if (nums[x] === n) delete nums[x]; if (n == null) delete nums[v]; else nums[v] = n; draw(); opts.onChange && opts.onChange(); },
      pending: () => pend,
      setPending(v) { pend = v == null ? null : String(v); draw(); },
      orientation: () => Object.values(orient),
      setOrientation(arcs) { orient = {}; arcs.forEach(a => { const [x, y] = String(a).split('>'); orient[ekey(x, y)] = x + '>' + y; }); draw(); },
      colors: () => Object.assign({}, col),
      setColors(c) { col = Object.assign({}, c); draw(); },
      walk: () => seq.slice(),
      setWalk(w) { seq = w.map(String); draw(); },
      undo() {
        if (mode === 'contract') { const h = hist.pop(); if (h) { rep = h.rep; delV = h.delV; delE = h.delE; rebuild(); } }
        else seq.pop();
        draw(); opts.onChange && opts.onChange();
      },
      show(keys) { sel = new Set(keys); draw(); },
      setAdded(keys) { added = new Set(keys); pend = null; draw(); },
      lock(on = true) { locked = on; },
      setPaths(ps) { paths = ps.map(p => p.map(String)); draw(); },
      mark(m) { sel = new Set(m.sel || []); pend = m.pend == null ? null : m.pend; badges = Object.assign({}, m.badges || {}); draw(); },
      flag(ids) { flagged = new Set([...ids].map(String)); draw(); },
      shade(ids) { shaded = new Set([...ids].map(String)); draw(); },
      redraw: draw
    };
  };

  /* Geometry for drag mode. pts: {id: [x, y]} in pixels; E: edge keys 'a|b'; r: vertex radius.
     Returns the pairs of edges that cross, the vertices that an edge passes through, and vertices on top of each other. */
  GW.geom = {
    problems(pts, E, r = 17) {
      const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
      const ends = E.map(k => k.split('|'));
      const cross = [], through = [], close = [];
      for (let i = 0; i < E.length; i++) for (let j = i + 1; j < E.length; j++) {
        const [a, b] = ends[i], [c, d] = ends[j];
        if (a === c || a === d || b === c || b === d) continue;
        const p1 = pts[a], p2 = pts[b], q1 = pts[c], q2 = pts[d];
        const d1 = cr(p1, p2, q1), d2 = cr(p1, p2, q2), d3 = cr(q1, q2, p1), d4 = cr(q1, q2, p2);
        if (((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0))) cross.push([E[i], E[j]]);
      }
      const ids = Object.keys(pts);
      E.forEach((k, i) => {
        const [a, b] = ends[i], p = pts[a], q = pts[b], L2 = (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2 || 1;
        for (const v of ids) {
          if (v === a || v === b) continue;
          const t = ((pts[v][0] - p[0]) * (q[0] - p[0]) + (pts[v][1] - p[1]) * (q[1] - p[1])) / L2;
          if (t <= 0 || t >= 1) continue;
          if (Math.hypot(p[0] + t * (q[0] - p[0]) - pts[v][0], p[1] + t * (q[1] - p[1]) - pts[v][1]) < r * 0.8) through.push([v, k]);
        }
      });
      for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) if (Math.hypot(pts[ids[i]][0] - pts[ids[j]][0], pts[ids[i]][1] - pts[ids[j]][1]) < r * 1.8) close.push([ids[i], ids[j]]);
      return {cross, through, close};
    }
  };

  /* Digraph helpers. A digraph here is {V:[ids], A:['a>b', ...]}. */
  GW.D = {
    od(D, v) { return D.A.filter(a => a.split('>')[0] === String(v)).length; },
    id(D, v) { return D.A.filter(a => a.split('>')[1] === String(v)).length; },
    out(D, v) { return D.A.filter(a => a.split('>')[0] === String(v)).map(a => a.split('>')[1]); },
    // Shortest directed distances from u (vertices that cannot be reached are missing).
    dists(D, u) { const d = {[String(u)]: 0}, q = [String(u)]; while (q.length) { const x = q.shift(); for (const y of GW.D.out(D, x)) if (d[y] == null) { d[y] = d[x] + 1; q.push(y); } } return d; },
    strong(D) { return D.V.every(u => Object.keys(GW.D.dists(D, u)).length === D.V.length); },
    // A pair (u, v) with no directed u-v path, or null.
    unreachable(D) { for (const u of D.V) { const d = GW.D.dists(D, u); const v = D.V.find(x => d[x] == null); if (v != null) return [u, v]; } return null; },
    // A directed cycle as a list of vertices, or null.
    cycle(D) {
      const state = {}, stack = [];
      const dfs = u => { state[u] = 1; stack.push(u); for (const w of GW.D.out(D, u)) { if (state[w] === 1) return stack.slice(stack.indexOf(w)); if (!state[w]) { const c = dfs(w); if (c) return c; } } stack.pop(); state[u] = 2; return null; };
      for (const v of D.V) if (!state[v]) { const c = dfs(v); if (c) return c; }
      return null;
    }
  };

  /* Small helpers that answer checkers use. A "graph" here is {V:[ids], E:[keys]}. */
  GW.G = {
    adj(g, u, v) { return g.E.includes(ekey(u, v)); },
    deg(g, v) { return g.E.filter(k => k.split('|').includes(String(v))).length; },
    nbrs(g, v) { return g.E.filter(k => k.split('|').includes(String(v))).map(k => k.split('|').find(x => x !== String(v))); },
    components(g) {
      const seen = new Set(); let c = 0;
      for (const s of g.V) {
        if (seen.has(String(s))) continue;
        c++; const stack = [String(s)]; seen.add(String(s));
        while (stack.length) { const x = stack.pop(); for (const y of GW.G.nbrs(g, x)) if (!seen.has(y)) { seen.add(y); stack.push(y); } }
      }
      return c;
    },
    // Are two small graphs isomorphic? Backtracking over bijections, pruned by degree.
    isomorphic(g, h) {
      if (g.V.length !== h.V.length || g.E.length !== h.E.length) return false;
      const dg = v => GW.G.deg(g, v), dh = v => GW.G.deg(h, v);
      if (g.V.map(dg).sort().join() !== h.V.map(dh).sort().join()) return false;
      const map = {}, used = new Set();
      const go = i => {
        if (i === g.V.length) return true;
        const u = g.V[i];
        for (const w of h.V) {
          if (used.has(w) || dg(u) !== dh(w)) continue;
          if (g.V.slice(0, i).every(x => GW.G.adj(g, u, x) === GW.G.adj(h, w, map[x]))) {
            map[u] = w; used.add(w);
            if (go(i + 1)) return true;
            used.delete(w); delete map[u];
          }
        }
        return false;
      };
      return go(0);
    },
    // Edges whose deletion increases the number of components.
    bridges(g) {
      const c = GW.G.components(g);
      return g.E.filter(k => GW.G.components({V: g.V, E: g.E.filter(x => x !== k)}) > c);
    },
    cutVertices(g) {
      const c = GW.G.components(g);
      return g.V.filter(v => GW.G.components({V: g.V.filter(x => x !== v), E: g.E.filter(k => !k.split('|').includes(String(v)))}) > c);
    },
    // The blocks of a graph without isolated vertices, as lists of edge keys (Hopcroft-Tarjan).
    blocks(g) {
      const adj = {}; g.V.forEach(v => { adj[v] = []; });
      g.E.forEach(k => { const [a, b] = k.split('|'); adj[a].push(b); adj[b].push(a); });
      let t = 0; const disc = {}, low = {}, stack = [], out = [];
      const dfs = (u, p) => {
        disc[u] = low[u] = ++t;
        for (const w of adj[u]) {
          if (w === p) continue;
          if (disc[w] == null) {
            stack.push(ekey(u, w)); dfs(w, u); low[u] = Math.min(low[u], low[w]);
            if (low[w] >= disc[u]) { const b = []; let e; do { e = stack.pop(); b.push(e); } while (e !== ekey(u, w)); out.push(b); }
          } else if (disc[w] < disc[u]) { stack.push(ekey(u, w)); low[u] = Math.min(low[u], disc[w]); }
        }
      };
      for (const v of g.V) if (disc[v] == null && adj[v].length) dfs(v, null);
      return out;
    },
    // Smallest number of vertices (kappa) or edges (lambda) whose deletion disconnects g. Brute force: small graphs only.
    kappa(g) {
      const n = g.V.length;
      for (let k = 0; k < n - 1; k++) for (const S of GW.G.subsets(g.V, k)) if (GW.G.components({V: g.V.filter(x => !S.includes(x)), E: g.E.filter(e => !e.split('|').some(x => S.includes(x)))}) > 1) return k;
      return Math.max(n - 1, 0);
    },
    lambda(g) {
      if (g.V.length < 2) return 0;
      for (let k = 0; k <= g.E.length; k++) for (const S of GW.G.subsets(g.E, k)) if (GW.G.components({V: g.V, E: g.E.filter(e => !S.includes(e))}) > 1) return k;
    },
    // Smallest u-v separating set size, for nonadjacent u and v.
    minSep(g, u, v) {
      const rest = g.V.filter(x => x !== String(u) && x !== String(v));
      for (let k = 0; k <= rest.length; k++) for (const S of GW.G.subsets(rest, k)) if (!GW.G.joined({V: g.V.filter(x => !S.includes(x)), E: g.E.filter(e => !e.split('|').some(x => S.includes(x)))}, u, v)) return k;
    },
    joined(g, u, v) {
      const seen = new Set([String(u)]), st = [String(u)];
      while (st.length) { const x = st.pop(); for (const y of GW.G.nbrs(g, x)) if (!seen.has(y)) { seen.add(y); st.push(y); } }
      return seen.has(String(v));
    },
    // Distances from u (vertices that cannot be reached are missing), eccentricities, and locating sets.
    dists(g, u) {
      const d = {[String(u)]: 0}, q = [String(u)], adj = {};
      g.V.forEach(v => { adj[v] = []; }); g.E.forEach(k => { const [a, b] = k.split('|'); adj[a].push(b); adj[b].push(a); });
      while (q.length) { const x = q.shift(); for (const y of adj[x]) if (d[y] == null) { d[y] = d[x] + 1; q.push(y); } }
      return d;
    },
    // Eccentricity of every vertex of a connected graph: {v: e(v)}.
    ecc(g) { return Object.fromEntries(g.V.map(v => [v, Math.max(...Object.values(GW.G.dists(g, v)))])); },
    center(g) { const e = GW.G.ecc(g), r = Math.min(...Object.values(e)); return g.V.filter(v => e[v] === r); },
    periphery(g) { const e = GW.G.ecc(g), d = Math.max(...Object.values(e)); return g.V.filter(v => e[v] === d); },
    // The code r(v|W) of every vertex, as a list of distances.
    codes(g, W) { const D = W.map(w => GW.G.dists(g, w)); return Object.fromEntries(g.V.map(v => [v, D.map(d => d[v])])); },
    // Two vertices with the same code for W, or null when W is a locating set.
    clash(g, W) { const c = GW.G.codes(g, W), seen = {}; for (const v of g.V) { const k = c[v].join(','); if (seen[k] != null) return [seen[k], v]; seen[k] = v; } return null; },
    // Domination: the vertices not dominated by S; the domination number; independence.
    undominated(g, S) { const D = new Set(S.map(String)); S.forEach(v => GW.G.nbrs(g, v).forEach(w => D.add(w))); return g.V.filter(v => !D.has(v)); },
    gamma(g) { for (let k = 1; k <= g.V.length; k++) if (GW.G.subsets(g.V, k).some(S => !GW.G.undominated(g, S).length)) return k; return 0; },
    independent(g, S) { return S.every((x, i) => S.slice(i + 1).every(y => !GW.G.adj(g, x, y))); },
    // Smallest independent dominating set size i(G).
    indDom(g) { for (let k = 1; k <= g.V.length; k++) if (GW.G.subsets(g.V, k).some(S => GW.G.independent(g, S) && !GW.G.undominated(g, S).length)) return k; return 0; },
    // The deck of g: the vertex-deleted subgraphs g - v. sameDeck compares two decks up to isomorphism.
    deck(g) { return g.V.map(v => ({V: g.V.filter(x => x !== v), E: g.E.filter(k => !k.split('|').includes(v))})); },
    sameDeck(d1, d2) {
      if (d1.length !== d2.length) return false;
      const used = new Set();
      return d1.every(c => { const j = d2.findIndex((e, i) => !used.has(i) && GW.G.isomorphic(c, e)); if (j < 0) return false; used.add(j); return true; });
    },
    loc(g) { for (let k = 1; k <= g.V.length; k++) if (GW.G.subsets(g.V, k).some(W => !GW.G.clash(g, W))) return k; return 0; },
    subsets(arr, k) { return k === 0 ? [[]] : arr.flatMap((x, i) => GW.G.subsets(arr.slice(i + 1), k - 1).map(s => [x].concat(s))); },
    sameSet(a, b) { const A = new Set(a), B = new Set(b); return A.size === B.size && [...A].every(x => B.has(x)); }
  };
}

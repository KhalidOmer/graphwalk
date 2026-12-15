/* Lesson 6.2 Hamiltonian Graphs (Chartrand & Zhang, Section 6.2).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const ring = (ids, rad = 0.5, start = -90) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    return {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
  });

  // The dodecahedron: outer pentagon, a 10-cycle, an inner pentagon. Vertices a to t.
  const L = 'abcdefghijklmnopqrst'.split('');
  const pt = (rad, deg) => [0.5 + rad * Math.cos(deg * Math.PI / 180), 0.5 + rad * Math.sin(deg * Math.PI / 180)];
  const DODECA = {square: true, ratio: 0.9, vertices: [], edges: []};
  for (let i = 0; i < 5; i++) { const [x, y] = pt(0.5, -90 + 72 * i); DODECA.vertices.push({id: L[i], x, y}); }
  for (let j = 0; j < 10; j++) { const [x, y] = pt(0.31, -90 + 36 * j); DODECA.vertices.push({id: L[5 + j], x, y}); }
  for (let i = 0; i < 5; i++) { const [x, y] = pt(0.14, -90 + 72 * i + 36); DODECA.vertices.push({id: L[15 + i], x, y}); }
  for (let i = 0; i < 5; i++) DODECA.edges.push([L[i], L[(i + 1) % 5]], [L[i], L[5 + 2 * i]], [L[6 + 2 * i], L[15 + i]], [L[15 + i], L[15 + (i + 1) % 5]]);
  for (let j = 0; j < 10; j++) DODECA.edges.push([L[5 + j], L[5 + (j + 1) % 10]]);

  // Idea 2: the cube with a Hamiltonian cycle.
  const CUBE = {square: true, ratio: 0.8, vertices: [
    {id: 'a', x: 0, y: 0}, {id: 'b', x: 1, y: 0}, {id: 'c', x: 1, y: 1}, {id: 'd', x: 0, y: 1},
    {id: 'e', x: 0.3, y: 0.3}, {id: 'f', x: 0.7, y: 0.3}, {id: 'g', x: 0.7, y: 0.7}, {id: 'h', x: 0.3, y: 0.7}],
    edges: ['ab', 'bc', 'cd', 'ad', 'ef', 'fg', 'gh', 'eh', 'ae', 'bf', 'cg', 'dh']};
  // Idea 3: K_{2,3}; deleting the two blue vertices leaves three components.
  const K23 = {ratio: 0.5, vertices: [{id: 'x', x: 0.3, y: 0.05}, {id: 'y', x: 0.7, y: 0.05}, {id: '1', x: 0, y: 0.95, label: ''}, {id: '2', x: 0.5, y: 0.95, label: ''}, {id: '3', x: 1, y: 0.95, label: ''}],
    edges: ['x1', 'x2', 'x3', 'y1', 'y2', 'y3'], colors: {x: 1, y: 1}};

  // Exercise 3: x and y hold three separate pieces together.
  const PIECES = {ratio: 0.5, vertices: [
    {id: 'x', x: 0.35, y: 0.05}, {id: 'y', x: 0.35, y: 0.95}, {id: 'a', x: 0, y: 0.5},
    {id: 'b', x: 0.58, y: 0.32}, {id: 'c', x: 0.58, y: 0.68}, {id: 'd', x: 0.82, y: 0.08}, {id: 'e', x: 0.82, y: 0.92}, {id: 'f', x: 1, y: 0.5}],
    edges: ['xy', 'xa', 'ya', 'xb', 'yc', 'bc', 'xd', 'ye', 'de', 'df', 'ef']};

  GW.addLesson({
    id: '6-2',
    sec: '6.2',
    title: 'Hamiltonian Graphs',

    ideas: [
      {title: 'Hamiltonian cycles',
        body: r`
          A cycle that contains every vertex of a graph $G$ is a **Hamiltonian cycle**, and $G$ is **Hamiltonian** if it has one. A path that contains every vertex is a **Hamiltonian path**.

          In 1857 William Rowan Hamilton sold a puzzle, the *icosian game*: travel along the edges of a dodecahedron, visiting each of its 20 corners exactly once, and return to the start. You will solve it in the practice.`,
        figures: [{graph: DODECA, caption: 'The dodecahedron', alt: 'The dodecahedron drawn as an outer pentagon, a ring of ten vertices and an inner pentagon, labelled a to t'}],
        after: r`Eulerian circuits visit every **edge** once; Hamiltonian cycles visit every **vertex** once. For Eulerian graphs there is a simple test (Theorem 6.1). For Hamiltonian graphs no simple test is known.`},

      {title: 'Examples',
        body: r`
          Every complete graph $K_n$ with $n \ge 3$ and every cycle is Hamiltonian, and so is the cube; one Hamiltonian cycle is highlighted below. The Petersen graph is not Hamiltonian.

          The complete bipartite graph $K_{s,t}$ is Hamiltonian exactly when $s = t \ge 2$: a cycle in a bipartite graph alternates between the two partite sets, so a Hamiltonian cycle needs them to have the same size.`,
        figures: [{graph: CUBE, walker: {at: 'a', path: ['b', 'f', 'e', 'h', 'g', 'c', 'd', 'a']}, caption: 'A Hamiltonian cycle of the cube', alt: 'The cube; the walker goes around the cycle a, b, f, e, h, g, c, d'}]},

      {title: 'A test for NOT Hamiltonian',
        body: r`
          **Theorem.** If $G$ is Hamiltonian, then for every nonempty proper subset $S$ of $V(G)$, the graph $G - S$ has at most $|S|$ components.

          So to show that a graph is **not** Hamiltonian, it is enough to find a set $S$ whose deletion leaves more than $|S|$ components. In $K_{2,3}$, deleting the two blue vertices leaves three components.`,
        figures: [{graph: K23, caption: r`$K_{2,3}$: deleting 2 vertices leaves 3 components`, alt: 'K(2,3) with the two vertices of the smaller side blue'}],
        after: r`The converse is false: the Petersen graph passes this test for every $S$, yet it is not Hamiltonian.`},

      {title: 'Enough edges guarantee a cycle',
        body: r`
          **Ore's Theorem.** If $G$ is a graph of order $n \ge 3$ such that $\deg u + \deg v \ge n$ for every two nonadjacent vertices $u$ and $v$, then $G$ is Hamiltonian.

          **Dirac's Theorem.** If $G$ is a graph of order $n \ge 3$ with $\delta(G) \ge n/2$, then $G$ is Hamiltonian.

          Dirac's theorem follows from Ore's: if every degree is at least $n/2$, every two vertices have degree sum at least $n$. Neither condition is necessary: the cycle $C_n$ is Hamiltonian, yet its degrees are only 2.`}
    ],

    exercises: [
      {id: 'icosian', name: "Hamilton's puzzle", type: 'walk',
        prompt: 'Solve the icosian game: trace a Hamiltonian cycle of the dodecahedron. Visit every vertex exactly once and return to your starting vertex.',
        graph: DODECA, alt: 'The dodecahedron with vertices a to t: tap vertices to trace the cycle',
        note: 'Tap a vertex to start, then tap vertices one at a time along edges. To close the cycle, tap the starting vertex again at the end. Tap the last vertex to step back.',
        answer: 'abcdenmlkjihgpqrstofa'.split(''),
        check(seq, g) {
          const n = g.V.length;
          const rep = seq.slice(0, -1).find((x, i, a) => a.indexOf(x) !== i);
          if (rep) return `Your walk visits $${rep}$ twice. A Hamiltonian cycle visits each vertex once.`;
          if (seq[0] !== seq[seq.length - 1]) return seq.length === n ? 'You have visited every vertex. Now close the cycle: is the last vertex adjacent to the first?' : `You have visited ${new Set(seq).size} of the ${n} vertices, and the walk is not closed yet.`;
          if (seq.length - 1 < n) return `Your cycle visits ${seq.length - 1} of the ${n} vertices. It must visit all of them.`;
          return true;
        },
        hints: ['Work ring by ring: you will need to move between the outer pentagon, the middle ring and the inner pentagon several times.', 'One solution starts $a, b, c, d, e$ around the outer pentagon and then dives into the middle ring.'],
        explain: r`One solution: $a, b, c, d, e, n, m, l, k, j, i, h, g, p, q, r, s, t, o, f$ and back to $a$. Many others exist; Hamilton's game asked for any of them.`},

      {id: 'which-hamiltonian', name: 'Which are Hamiltonian?', type: 'multi',
        prompt: 'Which of these graphs are Hamiltonian?',
        options: [r`$K_{3,3}$`, r`$K_{2,3}$`, 'The Petersen graph', r`The cube $Q_3$`, r`$K_{1,3}$`, r`$C_6$`, 'The wheel: a 5-cycle with a center joined to all its vertices'],
        answer: [0, 3, 5, 6],
        why: {
          1: r`Deleting the two vertices of the smaller side leaves three components, more than 2.`,
          2: 'The Petersen graph is a famous example of a graph that is not Hamiltonian.',
          4: r`$K_{1,3}$ is a tree, and a tree has no cycles at all.`
        },
        missing: 'At least one more graph in the list has a Hamiltonian cycle.',
        hints: [r`$K_{s,t}$ is Hamiltonian exactly when $s = t \ge 2$.`, 'For the wheel: go round the rim, but make a detour through the center.'],
        explain: r`$K_{3,3}$, the cube, $C_6$ and the wheel are Hamiltonian (for the wheel: center, then once round the rim, and back to the center). $K_{2,3}$ fails the component test, a star has no cycle, and the Petersen graph is not Hamiltonian.`},

      {id: 'not-hamiltonian', name: 'Prove it is not Hamiltonian', type: 'cut', cut: 'vertices',
        prompt: r`This graph is **not** Hamiltonian. Prove it: delete a set $S$ of vertices so that more than $|S|$ components remain.`,
        graph: PIECES, alt: 'A graph in which x and y are joined to a vertex a, an edge bc, and a triangle def: tap vertices to delete them',
        answer: ['x', 'y'],
        check(removed, A, G) {
          const c = A.components({V: G.V.filter(v => !removed.includes(v)), E: G.E.filter(k => !k.split('|').some(v => removed.includes(v)))});
          if (c <= removed.length) return `Deleting ${removed.length} vertex${removed.length === 1 ? '' : 'es'} leaves ${c} component${c === 1 ? '' : 's'}. You need more than ${removed.length}.`;
          return true;
        },
        hints: ['Which vertices hold the separate parts of the graph together?', 'Try deleting $x$ and $y$.'],
        explain: r`Deleting $S = \{x, y\}$ leaves three components: $\{a\}$, $\{b, c\}$ and the triangle $def$. Since $3 > 2 = |S|$, the graph is not Hamiltonian. Note that it is 2-connected, so 2-connectedness does not guarantee a Hamiltonian cycle.`},

      {id: 'dirac-number', name: "Dirac's bound", type: 'number',
        prompt: r`By Dirac's theorem, what is the smallest number $d$ such that every graph of order 10 with minimum degree at least $d$ is Hamiltonian?`,
        answer: 5,
        wrong: {
          10: 'Degrees can be at most 9 in a graph of order 10. Dirac asks for much less.',
          9: r`Minimum degree 9 means $K_{10}$. Dirac's theorem needs only $n/2$.`,
          4: r`Dirac's theorem needs $\delta(G) \ge n/2$, and $10/2 = 5$.`
        },
        hints: [r`Dirac's condition is $\delta(G) \ge n/2$.`],
        explain: r`Dirac's theorem gives $d = 10/2 = 5$. The bound is sharp: $K_{4,6}$ has order 10 and minimum degree 4, but it is not Hamiltonian, because its partite sets have different sizes.`},

      {id: 'components-proof', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order to prove the test for graphs that are not Hamiltonian. Two steps do not belong.',
        claim: r`**Theorem.** If $G$ is Hamiltonian and $S$ is a nonempty proper subset of $V(G)$, then $G - S$ has at most $|S|$ components.`,
        steps: [
          {id: 's3', text: r`These pieces contain every vertex of $G - S$, because $C$ contains every vertex of $G$.`},
          {id: 'x1', text: r`Deleting $k$ vertices from any connected graph leaves at most $k$ components.`},
          {id: 's1', text: r`Let $C$ be a Hamiltonian cycle of $G$, and let $|S| = k$.`},
          {id: 's4', text: r`So $C - S$ is a spanning subgraph of $G - S$ with at most $k$ components. Adding the other edges of $G - S$ cannot increase the number of components, so $G - S$ has at most $k$ components.`},
          {id: 'x2', text: r`$G - S$ is Hamiltonian, so it is connected.`},
          {id: 's2', text: r`Deleting the $k$ vertices of $S$ from the cycle $C$ cuts it into at most $k$ paths.`}
        ],
        answers: [['s1', 's2', 's3', 's4'], ['s1', 's3', 's2', 's4']],
        why: {
          x1: r`False: deleting the center of a star $K_{1,5}$ (one vertex) leaves five components.`,
          x2: r`$G - S$ need not be Hamiltonian or connected: deleting two opposite vertices of $C_6$ leaves two components.`
        },
        orderMsg: 'All the right steps are there, but not in a valid order. Start with the cycle, cut it, then compare components.',
        hints: ['Cutting a cycle at $k$ points leaves at most $k$ pieces.'],
        explain: r`The Hamiltonian cycle passes through every vertex. Removing $k$ of its vertices leaves at most $k$ paths, and these paths already cover all the remaining vertices, so $G - S$ cannot fall into more than $k$ pieces.`},

      {id: 'ore-not-dirac', name: 'Ore but not Dirac', type: 'build',
        prompt: r`Build a graph on these six vertices that satisfies **Ore's** condition but **not** Dirac's. (By Ore's theorem it is then Hamiltonian.)`,
        graph: {square: true, ratio: 0.85, showDeg: true, vertices: ring(['a', 'b', 'c', 'd', 'e', 'f']), edges: []},
        alt: 'Six vertices a to f with degree labels: tap two vertices to join them',
        answer: [['a', 'b'], ['a', 'c'], ['a', 'd'], ['a', 'e'], ['b', 'c'], ['b', 'd'], ['b', 'e'], ['c', 'd'], ['c', 'e'], ['d', 'e'], ['a', 'f'], ['b', 'f']],
        check(g, A) {
          const n = g.V.length;
          for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
            const u = g.V[i], v = g.V[j];
            if (!A.adj(g, u, v) && A.deg(g, u) + A.deg(g, v) < n) return `$${u}$ and $${v}$ are not adjacent, and their degrees add up to ${A.deg(g, u) + A.deg(g, v)}, less than 6. Ore's condition fails.`;
          }
          if (g.V.every(v => A.deg(g, v) >= n / 2)) return `Every vertex has degree at least 3, so Dirac's condition holds too. You need a vertex of degree less than 3.`;
          return true;
        },
        hints: ['Some vertex must have degree at most 2, yet its degree plus the degree of every vertex it is not joined to must be at least 6.', 'Make the other five vertices a $K_5$, and join the sixth vertex to two of them.'],
        explain: r`For example, $K_5$ on $a, b, c, d, e$, with $f$ joined to $a$ and $b$. Then $\deg f = 2 < 3$, so Dirac's condition fails; but $f$ is nonadjacent only to $c, d, e$, which have degree 4, and $2 + 4 = 6$. A Hamiltonian cycle: $a, f, b, c, d, e, a$.`},

      {id: 'hamilton-facts', name: 'True or false?', type: 'multi',
        prompt: 'Which statements are true for every graph $G$ of order $n \\ge 3$?',
        options: [
          'If $G$ is Hamiltonian, then $G$ is 2-connected.',
          'If $G$ is 2-connected, then $G$ is Hamiltonian.',
          r`If $\delta(G) \ge n/2$, then $G$ is Hamiltonian.`,
          r`If $G$ is Hamiltonian, then $\delta(G) \ge n/2$.`,
          r`If $G - S$ has at most $|S|$ components for every nonempty proper subset $S$ of $V(G)$, then $G$ is Hamiltonian.`
        ],
        answer: [0, 2],
        why: {
          1: r`$K_{2,3}$ is 2-connected but not Hamiltonian.`,
          3: r`$C_6$ is Hamiltonian, but its minimum degree is $2 < 3$.`,
          4: 'The Petersen graph satisfies this condition for every $S$, but it is not Hamiltonian.'
        },
        missing: 'One more statement is true. Think about deleting one vertex from a Hamiltonian cycle.',
        hints: ['Deleting one vertex from a Hamiltonian cycle leaves a Hamiltonian path.'],
        explain: r`Deleting any one vertex from a Hamiltonian graph leaves a graph with a Hamiltonian path, which is connected, so Hamiltonian graphs are 2-connected. Dirac's theorem is true; its converse is false, and so are the converses of the other two.`}
    ]
  });
}

/* Lesson 5.3 Connectivity (Chartrand & Zhang, Section 5.3).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const ring = (ids, rad = 0.5, start = -90) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    return {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
  });
  const dot = (id, x, y) => ({id, x, y, label: ''});

  // Idea 1: a 6-cycle with a chord: connectivity 2; the minimum vertex-cut {b, e} is colored.
  const IDEA1 = {square: true, ratio: 0.7, vertices: ring(['a', 'b', 'c', 'd', 'e', 'f']), edges: ['ab', 'bc', 'cd', 'de', 'ef', 'af', 'be'], colors: {b: 1, e: 1}};

  // Idea 3: two copies of K5 joined by the edges a1b1 and a1b2: kappa 1, lambda 2, delta 4.
  const Lft = [[0, 0.5], [0.13, 0.05], [0.13, 0.95], [0.3, 0.2], [0.3, 0.8]], Rgt = Lft.map(([x, y]) => [1 - x, y]);
  const twoK5 = {ratio: 0.42, vertices: Lft.map(([x, y], i) => dot('a' + i, x, y)).concat(Rgt.map(([x, y], i) => dot('b' + i, x, y))), edges: [], colors: {a4: 1}};
  for (const s of ['a', 'b']) for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) twoK5.edges.push([s + i, s + j]);
  twoK5.edges.push(['a4', 'b3'], ['a4', 'b4']);
  twoK5.highlight = [['a4', 'b3'], ['a4', 'b4']];

  // Exercise 1: two copies of K4 joined by two disjoint edges (kappa 2, delta 3).
  const TWO_K4 = {ratio: 0.45, vertices: [
    {id: 'a', x: 0, y: 0.05}, {id: 'b', x: 0, y: 0.95}, {id: 'c', x: 0.3, y: 0.05}, {id: 'd', x: 0.3, y: 0.95},
    {id: 'e', x: 0.7, y: 0.05}, {id: 'f', x: 0.7, y: 0.95}, {id: 'g', x: 1, y: 0.05}, {id: 'h', x: 1, y: 0.95}],
    edges: ['ab', 'ac', 'ad', 'bc', 'bd', 'cd', 'eg', 'eh', 'ef', 'fg', 'fh', 'gh', 'ce', 'df']};
  // Exercise 2: the prism (two triangles joined by a perfect matching): lambda 3.
  const PRISM = {square: true, ratio: 0.8, vertices: [
    {id: 'a', x: 0.5, y: 0.02}, {id: 'b', x: 0.02, y: 0.98}, {id: 'c', x: 0.98, y: 0.98},
    {id: 'd', x: 0.5, y: 0.42}, {id: 'e', x: 0.3, y: 0.76}, {id: 'f', x: 0.7, y: 0.76}],
    edges: ['ab', 'bc', 'ac', 'de', 'ef', 'df', 'ad', 'be', 'cf']};
  // Exercise 4: two copies of K4 sharing a vertex.
  const SHARE = {ratio: 0.45, vertices: [dot('a', 0, 0.05), dot('b', 0, 0.95), dot('c', 0.25, 0.5), dot('x', 0.5, 0.5), dot('d', 0.75, 0.5), dot('e', 1, 0.05), dot('f', 1, 0.95)],
    edges: ['ab', 'ac', 'ax', 'bc', 'bx', 'cx', 'xd', 'xe', 'xf', 'de', 'df', 'ef']};

  GW.addLesson({
    id: '5-3',
    sec: '5.3',
    title: 'Connectivity',

    ideas: [
      {title: 'Vertex-cuts and connectivity',
        body: r`
          A **vertex-cut** of a graph $G$ is a set $U$ of vertices such that $G - U$ is disconnected. A vertex-cut with as few vertices as possible is a **minimum vertex-cut**, and its size is the **(vertex) connectivity** $\kappa(G)$.

          A complete graph has no vertex-cut: deleting vertices from $K_n$ always leaves a complete graph. For it we set $\kappa(K_n) = n - 1$. A graph is **$k$-connected** if $\kappa(G) \ge k$.

          The graph below has no cut-vertex, but deleting the two blue vertices disconnects it, so its connectivity is 2.`,
        figures: [{graph: IDEA1, caption: r`$\kappa = 2$: a minimum vertex-cut is blue`, alt: 'A 6-cycle a to f with the chord be; b and e are blue'}],
        after: r`So $\kappa(G) = 0$ exactly when $G$ is disconnected or trivial, and $\kappa(G) = 1$ when $G$ is connected and has a cut-vertex (or is $K_2$). Also $\kappa(C_n) = 2$ and $\kappa(K_{s,t}) = \min(s, t)$.`},

      {title: 'Edge-cuts and edge-connectivity',
        body: r`
          An **edge-cut** of $G$ is a set $X$ of edges such that $G - X$ is disconnected. The size of a smallest edge-cut is the **edge-connectivity** $\lambda(G)$ (with $\lambda(K_1) = 0$). A graph is **$k$-edge-connected** if $\lambda(G) \ge k$.

          So $\lambda(G) = 1$ exactly when $G$ is connected and has a bridge.

          **Theorem 5.10.** For every $n \ge 1$, $\lambda(K_n) = n - 1$.

          If deleting edges splits $K_n$ into two parts with $s$ and $n - s$ vertices, every one of the $s(n - s)$ edges between them was deleted, and $s(n - s) \ge n - 1$.`},

      {title: 'Three numbers',
        body: r`
          Write $\delta(G)$ for the minimum degree of $G$.

          **Theorem 5.11.** For every graph $G$, $\kappa(G) \le \lambda(G) \le \delta(G)$.

          The inequalities can be strict. Below, two copies of $K_5$ are joined by two edges at one vertex: $\kappa = 1$ (the blue vertex), $\lambda = 2$ (the highlighted edges), and $\delta = 4$.`,
        figures: [{graph: twoK5, caption: r`$\kappa = 1$, $\lambda = 2$, $\delta = 4$`, alt: 'Two complete graphs on five vertices joined by two edges at one vertex'}]},

      {title: 'Two more facts',
        body: r`
          **Theorem 5.12.** If $G$ is cubic (3-regular), then $\kappa(G) = \lambda(G)$.

          **Theorem 5.13.** If $G$ has order $n$ and size $m \ge n - 1$, then $\kappa(G) \le \lfloor 2m/n \rfloor$.

          The second follows from Theorem 5.11: the average degree is $2m/n$, so $\kappa(G) \le \delta(G) \le 2m/n$, and $\kappa(G)$ is a whole number. For every $k$ and $n$ there are graphs that reach this bound; you will build one in the practice.`}
    ],

    exercises: [
      {id: 'min-vertex-cut', name: 'A minimum vertex-cut', type: 'cut', cut: 'vertices',
        prompt: 'Delete a **minimum vertex-cut**: as few vertices as possible, so that what remains is disconnected.',
        graph: TWO_K4, alt: 'Two copies of K4 joined by the edges ce and df: tap vertices to delete them',
        answer: ['c', 'd'],
        check(removed, A, G) {
          const rest = {V: G.V.filter(x => !removed.includes(x)), E: G.E.filter(k => !k.split('|').some(x => removed.includes(x)))};
          if (A.components(rest) < 2) return 'What remains is still connected, so these vertices do not form a vertex-cut.';
          const k = A.kappa(G);
          if (removed.length > k) return `That is a vertex-cut, but not a minimum one: this graph has a vertex-cut with only ${k} vertices.`;
          return true;
        },
        hints: ['Every vertex has degree 3, but you can do better than deleting the three neighbors of one vertex.', 'The two halves are joined by just two edges.'],
        explain: r`The connectivity is 2. Deleting one end of each joining edge works: $\{c, d\}$, $\{e, f\}$, $\{c, f\}$ or $\{d, e\}$. No single vertex is a cut-vertex.`},

      {id: 'min-edge-cut', name: 'A minimum edge-cut', type: 'cut', cut: 'edges',
        prompt: 'Delete a **minimum edge-cut** of the prism: as few edges as possible, so that what remains is disconnected.',
        graph: PRISM, alt: 'The prism: triangles abc and def joined by the edges ad, be and cf; tap edges to delete them',
        answer: ['ad', 'be', 'cf'],
        check(removed, A, G) {
          if (A.components({V: G.V, E: G.E.filter(k => !removed.includes(k))}) < 2) return 'What remains is still connected, so these edges do not form an edge-cut.';
          const l = A.lambda(G);
          if (removed.length > l) return `That is an edge-cut, but not a minimum one: this graph has an edge-cut with only ${l} edges.`;
          return true;
        },
        hints: ['The prism is cubic. Theorem 5.11 says that $\\lambda \\le \\delta = 3$.', 'Either cut off one vertex, or separate the two triangles.'],
        explain: r`$\lambda = 3$. The three edges at any vertex form a minimum edge-cut, and so do the three edges $ad$, $be$, $cf$ between the triangles. Two edges are never enough: no edge of the prism is a bridge, and after deleting one edge there is still none.`},

      {id: 'kappa-k35', name: 'Connectivity of a complete bipartite graph', type: 'number',
        prompt: r`What is $\kappa(K_{3,5})$?`,
        answer: 3,
        wrong: {
          5: r`Deleting the larger partite set does disconnect the graph, but a smaller vertex-cut exists.`,
          2: r`Deleting any 2 vertices leaves at least one vertex in each partite set, and then everything that remains is still connected.`,
          8: r`$K_{3,5}$ has order 8, but it is not complete, so its connectivity is less than 7.`
        },
        hints: ['Delete one whole partite set. Is that a vertex-cut?', 'If at least one vertex of each partite set survives, is the rest connected?'],
        explain: r`Deleting the 3 vertices of the smaller partite set leaves 5 isolated vertices, so $\kappa \le 3$. Deleting only 2 vertices leaves some vertex $x$ of the 3-set and some vertex $y$ of the 5-set; every remaining vertex is adjacent to $x$ or to $y$, and $xy$ is an edge, so the rest is connected. So $\kappa(K_{3,5}) = 3$.`},

      {id: 'three-numbers', name: 'Three numbers', type: 'choice',
        prompt: r`Two copies of $K_4$ share one vertex. What are $\kappa$, $\lambda$ and $\delta$?`,
        figures: [{graph: SHARE, caption: r`Two copies of $K_4$ sharing a vertex`, alt: 'Two complete graphs on four vertices sharing one vertex'}],
        options: [
          r`$\kappa = 1$, $\lambda = 1$, $\delta = 3$`,
          r`$\kappa = 1$, $\lambda = 3$, $\delta = 3$`,
          r`$\kappa = 3$, $\lambda = 3$, $\delta = 3$`,
          r`$\kappa = 1$, $\lambda = 2$, $\delta = 3$`
        ],
        answer: 1,
        why: {
          0: 'A cut-vertex is not the same as a bridge: this graph has no bridge, since every edge lies on a triangle.',
          2: 'The shared vertex is a cut-vertex, so $\\kappa = 1$.',
          3: 'Separating the two halves by deleting edges means deleting all three edges from the shared vertex into one half.'
        },
        hints: ['Is there a cut-vertex? Is there a bridge?', 'To separate by edges, you must cut every edge between the two sides.'],
        explain: r`The shared vertex is a cut-vertex, so $\kappa = 1$. Every edge lies on a triangle, and separating the graph by edges needs at least 3 edges (for example the 3 edges from the shared vertex into one copy), so $\lambda = 3$. Every vertex has degree 3 or 6, so $\delta = 3$. Here $\kappa < \lambda = \delta$.`},

      {id: 'lambda-delta', name: 'Order the proof', type: 'order', distractors: true,
        prompt: r`Put the steps in order to prove that $\lambda(G) \le \delta(G)$. Two steps do not belong.`,
        claim: r`**Claim.** For every graph $G$, $\lambda(G) \le \delta(G)$.`,
        steps: [
          {id: 's2', text: r`Let $v$ be a vertex with $\deg v = \delta(G)$, and let $X$ be the set of edges at $v$.`},
          {id: 'x1', text: r`Every edge-cut contains all the edges at some vertex.`},
          {id: 's1', text: r`If $G$ is trivial or disconnected, then $\lambda(G) = 0 \le \delta(G)$. So let $G$ be connected of order $n \ge 2$.`},
          {id: 's4', text: r`Therefore $\lambda(G) \le |X| = \deg v = \delta(G)$.`},
          {id: 'x2', text: r`Since $\kappa(G) \le \delta(G)$, also $\lambda(G) \le \delta(G)$.`},
          {id: 's3', text: r`In $G - X$ the vertex $v$ is isolated, and there are other vertices, so $G - X$ is disconnected: $X$ is an edge-cut.`}
        ],
        answers: [['s1', 's2', 's3', 's4']],
        why: {
          x1: 'False: in the prism, the three edges between the triangles form an edge-cut, and they are not all at one vertex.',
          x2: r`This does not follow: $\kappa(G) \le \lambda(G)$, so a bound on $\kappa$ says nothing about $\lambda$.`
        },
        orderMsg: 'All the right steps are there, but not in a valid order. Handle the easy cases, choose a vertex of minimum degree, show its edges form an edge-cut, then conclude.',
        hints: ['Which edges would you delete to cut off a single vertex?'],
        explain: r`Deleting all the edges at a vertex of minimum degree isolates it, so these $\delta(G)$ edges form an edge-cut. Hence the smallest edge-cut has at most $\delta(G)$ edges.`},

      {id: 'kappa-facts', name: 'True or false?', type: 'multi',
        prompt: 'Which statements are true for every graph $G$?',
        options: [
          r`If $G$ has a vertex-cut, then $G$ is not complete.`,
          r`$\kappa(G) = \lambda(G)$.`,
          r`If $G$ is cubic, then $\kappa(G) = \lambda(G)$.`,
          r`If $G$ is $k$-connected, then $\delta(G) \ge k$.`,
          r`If $\delta(G) \ge k$, then $G$ is $k$-connected.`
        ],
        answer: [0, 2, 3],
        why: {
          1: r`Two copies of $K_5$ joined by two edges at one vertex have $\kappa = 1$ and $\lambda = 2$.`,
          4: r`Two copies of $K_4$ sharing a vertex have $\delta = 3$ but $\kappa = 1$.`
        },
        missing: 'At least one more statement is true.',
        hints: ['Theorems 5.11 and 5.12 give two of the true statements.'],
        explain: r`Complete graphs have no vertex-cut. Theorem 5.12 gives the cubic case, and Theorem 5.11 gives $k \le \kappa(G) \le \delta(G)$. Equality $\kappa = \lambda$ fails in general, and a large minimum degree does not prevent a cut-vertex.`},

      {id: 'reach-bound', name: 'Reach the bound', type: 'build',
        prompt: r`Build a graph on these eight vertices with **12 edges** and connectivity $\kappa = 3$. By Theorem 5.13 this is the most possible, since $\lfloor 2 \cdot 12 / 8 \rfloor = 3$.`,
        graph: {square: true, ratio: 0.85, showDeg: true, vertices: ring(['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']), edges: []},
        alt: 'Eight vertices a to h with degree labels: tap two vertices to join them',
        answer: [['a', 'b'], ['b', 'c'], ['c', 'd'], ['d', 'e'], ['e', 'f'], ['f', 'g'], ['g', 'h'], ['a', 'h'], ['a', 'e'], ['b', 'f'], ['c', 'g'], ['d', 'h']],
        check(g, A) {
          if (g.E.length !== 12) return `Your graph has ${g.E.length} edges. It needs exactly 12.`;
          const low = g.V.filter(v => A.deg(g, v) < 3);
          if (low.length) return `$${low[0]}$ has degree ${A.deg(g, low[0])}. Since $\\kappa \\le \\delta$, every vertex needs degree at least 3; with 12 edges, that means every vertex has degree exactly 3.`;
          for (const S of A.subsets(g.V, 1).concat(A.subsets(g.V, 2))) {
            if (A.components({V: g.V.filter(x => !S.includes(x)), E: g.E.filter(k => !k.split('|').some(x => S.includes(x)))}) > 1)
              return `Deleting ${S.map(x => '$' + x + '$').join(' and ')} disconnects your graph, so its connectivity is only ${S.length}.`;
          }
          return true;
        },
        hints: ['Every vertex must have degree exactly 3.', 'Try the 8-cycle $a, b, \\dots, h$, and join each vertex to the opposite one.'],
        explain: r`The 8-cycle with its four "diameters" $ae$, $bf$, $cg$, $dh$ works (it is called the Wagner graph); so does the cube $Q_3$. Each is cubic with connectivity 3, so Theorem 5.13 is sharp here.`}
    ]
  });
}

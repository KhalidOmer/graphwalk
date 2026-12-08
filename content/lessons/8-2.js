/* Lesson 8.2 Factorization (Chartrand & Zhang, Section 8.2).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const ring = (ids, rad = 0.5, start = -90, label) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    const v = {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
    if (label !== undefined) v.label = label;
    return v;
  });
  const all = ids => ids.flatMap((a, i) => ids.slice(i + 1).map(b => [a, b]));
  const names = GW.paintNames;
  const L = e => '$' + GW.edgeLabel(e) + '$';
  // Each color class must be a 1-factor: a matching that meets every vertex.
  const oneFactors = (classes, g) => {
    for (const [i, E] of Object.entries(classes)) {
      const nm = names[i - 1];
      if (!E.length) return `No edge is ${nm}. Every color should be a 1-factor, so every color is needed.`;
      const at = {};
      for (const e of E) for (const x of e.split('|')) {
        if (at[x]) return `The ${nm} edges ${L(at[x])} and ${L(e)} both meet $${x}$, so the ${nm} edges do not form a matching.`;
        at[x] = e;
      }
      const miss = g.V.find(v => !at[v]);
      if (miss) return `No ${nm} edge meets $${miss}$, so the ${nm} edges do not form a 1-factor.`;
    }
    return true;
  };
  // Each color class must be a Hamiltonian cycle.
  const hamCycles = (classes, g, A) => {
    for (const [i, E] of Object.entries(classes)) {
      const nm = names[i - 1], h = {V: g.V, E};
      const v = g.V.find(x => A.deg(h, x) !== 2);
      if (v) return `$${v}$ meets ${A.deg(h, v)} ${nm} edge${A.deg(h, v) === 1 ? '' : 's'}. On a Hamiltonian cycle every vertex meets exactly 2 of its edges.`;
      if (A.components(h) > 1) return `The ${nm} edges form more than one cycle. A Hamiltonian cycle is one cycle through every vertex.`;
    }
    return true;
  };

  // K_4 drawn with no crossings: an outer triangle a, b, c and d inside.
  const k4 = () => ({square: true, ratio: 0.8, vertices: [{id: 'a', x: 0.5, y: 0}, {id: 'b', x: 0, y: 1}, {id: 'c', x: 1, y: 1}, {id: 'd', x: 0.5, y: 0.64}],
    edges: ['ab', 'ac', 'bc', 'ad', 'bd', 'cd']});
  // Idea 1: a 1-factorization of the prism (two triangles joined by three edges).
  const PRISM = {patterns: true, ratio: 0.55, vertices: [{id: 'a', x: 0.5, y: 0}, {id: 'b', x: 0, y: 1}, {id: 'c', x: 1, y: 1}, {id: 'd', x: 0.5, y: 0.3}, {id: 'e', x: 0.3, y: 0.78}, {id: 'f', x: 0.7, y: 0.78}],
    edges: ['ab', 'bc', 'ac', 'de', 'ef', 'df', 'ad', 'be', 'cf'], edgeClass: {ab: 1, cf: 1, de: 1, bc: 2, ad: 2, ef: 2, ac: 3, be: 3, df: 3}};
  // Idea 2: K_6 with the 1-factor F_0 = {∞0, 14, 23}.
  const K6 = {patterns: true, square: true, ratio: 0.9, vertices: [{id: 'i', x: 0.5, y: 0.52, label: '∞'}].concat(ring(['0', '1', '2', '3', '4'])),
    edges: all(['i', '0', '1', '2', '3', '4']), edgeClass: {'i-0': 1, '1-4': 1, '2-3': 1}};
  // Idea 3: the Petersen graph; deleting the spokes leaves two 5-cycles.
  const PET = (() => {
    const V = ring([0, 1, 2, 3, 4].map(i => 'p' + i), 0.5, -90, '').concat(ring([5, 6, 7, 8, 9].map(i => 'p' + i), 0.24, -90, ''));
    const E = [], cls = {};
    for (let i = 0; i < 5; i++) {
      E.push(`p${i}-p${(i + 1) % 5}`, `p${i}-p${i + 5}`, `p${i + 5}-p${(i + 2) % 5 + 5}`);
      cls[`p${i}-p${i + 5}`] = 1; cls[`p${i}-p${(i + 1) % 5}`] = 2; cls[`p${i + 5}-p${(i + 2) % 5 + 5}`] = 2;
    }
    return {patterns: true, dots: true, square: true, ratio: 1, vertices: V, edges: E, edgeClass: cls};
  })();
  // Idea 4: K_7 factored into three Hamiltonian cycles (∞ in the middle, 0 to 5 around it).
  const K7V = [{id: 'i', x: 0.5, y: 0.5, label: ''}].concat(ring(['0', '1', '2', '3', '4', '5'], 0.5, -90, ''));
  const ham = (k, i) => {
    const c = ['i'].concat([0, 1, 5, 2, 4, 3].map(x => String((x + i) % 6)), ['i']);
    const E = c.slice(1).map((x, j) => [c[j], x]);
    return {patterns: true, square: true, ratio: 1, vertices: K7V, edges: E, edgeClass: Object.fromEntries(E.map(e => [e.join('-'), k]))};
  };

  // Exercise 2: the cube Q_3 as two squares.
  const Q3 = {square: true, ratio: 0.85, vertices: [{id: 'a', x: 0, y: 0}, {id: 'b', x: 1, y: 0}, {id: 'c', x: 1, y: 1}, {id: 'd', x: 0, y: 1},
    {id: 'e', x: 0.28, y: 0.28}, {id: 'f', x: 0.72, y: 0.28}, {id: 'g', x: 0.72, y: 0.72}, {id: 'h', x: 0.28, y: 0.72}],
    edges: ['ab', 'bc', 'cd', 'ad', 'ef', 'fg', 'gh', 'eh', 'ae', 'bf', 'cg', 'dh']};
  // Exercise 5: K_5 as a pentagon with its diagonals.
  const K5 = {square: true, ratio: 0.85, vertices: ring(['a', 'b', 'c', 'd', 'e']), edges: all(['a', 'b', 'c', 'd', 'e'])};

  GW.addLesson({
    id: '8-2',
    sec: '8.2',
    title: 'Factorization',

    ideas: [
      {title: 'Factors',
        body: r`
          A **factor** of a graph $G$ is a spanning subgraph of $G$. A **$k$-factor** is a $k$-regular factor, so the edges of a 1-factor form a perfect matching.

          $G$ is **factored** into $F_1, F_2, \dots, F_t$, written $G = F_1 \oplus F_2 \oplus \dots \oplus F_t$, if these factors have no edges in common and together contain every edge of $G$. If every $F_i$ is a 1-factor, this is a **1-factorization**, and $G$ is **1-factorable**.

          Below, the prism is factored into three 1-factors, one per color.`,
        figures: [{graph: PRISM, caption: 'Three 1-factors: green, amber, violet', alt: 'Two triangles abc and def joined by the edges ad, be and cf, with the nine edges split into three perfect matchings shown in different colors and line patterns'}]},

      {title: 'Complete graphs',
        body: r`
          A 1-factorable graph is regular (each 1-factor contributes one edge at every vertex) and has even order. So $K_{2n+1}$ is not 1-factorable: it has no 1-factor at all.

          **Theorem.** For every $n \ge 1$, $K_{2n}$ is 1-factorable.

          Place one vertex $\infty$ in the middle and the others, $0, 1, \dots, 2n - 2$, around a circle. The 1-factor $F_0$ joins $\infty$ to $0$ and pairs up the other vertices by chords perpendicular to the line from $\infty$ to $0$. Turning $F_0$ one step at a time gives $F_1, \dots, F_{2n-2}$, and these $2n - 1$ factors use every edge exactly once.`,
        figures: [{graph: K6, caption: r`$K_6$ with $F_0 = \{\infty 0, 14, 23\}$`, alt: 'K6 drawn with a vertex in the middle and five around it, with the edges from the middle to 0, 1 to 4 and 2 to 3 marked'}]},

      {title: 'Regular graphs that are not 1-factorable',
        body: r`
          **Theorem.** Every $r$-regular bipartite graph with $r \ge 1$ is 1-factorable.

          By the Corollary of Hall's Theorem it has a 1-factor; deleting its edges leaves an $(r - 1)$-regular bipartite graph, and we repeat.

          Without bipartiteness this can fail. The Petersen graph is 3-regular and has perfect matchings (6 of them). But deleting any one of them leaves two disjoint 5-cycles, and a 5-cycle has no perfect matching. So **the Petersen graph is not 1-factorable**.`,
        figures: [{graph: PET, caption: 'Deleting the green 1-factor leaves two 5-cycles', alt: 'The Petersen graph with its five spokes in green and the outer and inner 5-cycles in amber'}]},

      {title: '2-factors',
        body: r`
          A 2-factor is a spanning subgraph whose components are cycles. A 2-factorable graph is $r$-regular with $r$ even.

          **Petersen's 2-Factor Theorem.** A graph is 2-factorable if and only if it is $r$-regular for some even $r \ge 2$.

          **Theorem.** For every $n \ge 1$, $K_{2n+1}$ can be factored into $n$ Hamiltonian cycles.

          For $K_7$: put $\infty$ in the middle and $0, \dots, 5$ around it. The cycle $\infty, 0, 1, 5, 2, 4, 3, \infty$ zigzags across the circle; turning it by one and two steps gives two more, and the three cycles use all 21 edges once.`,
        figures: [
          {graph: ham(1, 0), caption: r`$H_1$`, small: true, alt: 'First Hamiltonian cycle of K7'},
          {graph: ham(2, 1), caption: r`$H_2$`, small: true, alt: 'Second Hamiltonian cycle of K7, the first turned by one step'},
          {graph: ham(3, 2), caption: r`$H_3$`, small: true, alt: 'Third Hamiltonian cycle of K7, the first turned by two steps'}
        ]}
    ],

    exercises: [
      {id: 'paint-k4', name: 'A 1-factorization of K4', type: 'paint', colors: 3,
        prompt: r`Paint the edges of $K_4$ in three colors so that each color is a 1-factor.`,
        graph: k4(), alt: 'K4 drawn as a triangle a, b, c with d inside: tap edges to paint them',
        answer: [['ab', 'cd'], ['ac', 'bd'], ['bc', 'ad']],
        check: oneFactors,
        hints: ['Each 1-factor of $K_4$ has 2 edges, with no vertex in common.', 'Pair each edge of the triangle with the edge from $d$ that it does not meet.'],
        explain: r`$\{ab, cd\}$, $\{ac, bd\}$ and $\{bc, ad\}$: each pairs an edge of the outer triangle with the one edge it does not meet. These are the only three 1-factors of $K_4$.`},

      {id: 'paint-cube', name: 'A 1-factorization of the cube', type: 'paint', colors: 3,
        prompt: r`Paint the edges of the cube $Q_3$ in three colors so that each color is a 1-factor.`,
        graph: Q3, alt: 'The cube Q3 drawn as an outer square a, b, c, d and an inner square e, f, g, h joined corner to corner: tap edges to paint them',
        answer: [['ab', 'cd', 'ef', 'gh'], ['bc', 'ad', 'fg', 'eh'], ['ae', 'bf', 'cg', 'dh']],
        check: oneFactors,
        hints: ['$Q_3$ is 3-regular and bipartite, so it is 1-factorable. Each 1-factor has 4 edges.', 'Try giving all four "parallel" edges one color.'],
        explain: r`One answer uses the three directions of the cube: the four edges $ab, cd, ef, gh$; the four edges $bc, ad, fg, eh$; and the four edges $ae, bf, cg, dh$ between the squares. Other answers exist.`},

      {id: 'k8-factors', name: 'Counting 1-factors', type: 'number',
        prompt: r`How many 1-factors are there in a 1-factorization of $K_8$?`,
        answer: 7,
        wrong: {
          4: r`That is the number of edges in each 1-factor of $K_8$.`,
          28: r`That is the number of edges of $K_8$.`,
          8: r`Each 1-factor contributes exactly one edge at each vertex. How many edges meet each vertex of $K_8$?`
        },
        hints: ['Each 1-factor contains exactly one edge at every vertex.'],
        explain: r`$K_8$ is 7-regular, and each 1-factor contributes exactly one edge at each vertex, so there are 7 of them. Equivalently: 28 edges, 4 in each 1-factor.`},

      {id: 'which-factorable', name: 'Which are 1-factorable?', type: 'multi',
        prompt: 'Which of these graphs are 1-factorable?',
        options: [r`$K_6$`, r`$K_5$`, 'The Petersen graph', r`$Q_3$`, r`$C_6$`, r`$C_5$`],
        answer: [0, 3, 4],
        why: {
          1: r`$K_5$ has odd order, so it has no 1-factor at all.`,
          2: 'The Petersen graph has 1-factors, but deleting any one of them leaves two 5-cycles, and these cannot be split into two 1-factors.',
          5: r`$C_5$ has odd order, so it has no 1-factor.`
        },
        missing: 'Another graph in the list is 1-factorable as well.',
        hints: ['A 1-factorable graph is regular of even order. That is necessary, but not sufficient.'],
        explain: r`$K_6$ is $K_{2n}$ with $n = 3$; $Q_3$ is a regular bipartite graph; $C_6$ splits into its alternate edges. $K_5$ and $C_5$ have odd order, and the Petersen graph fails even though it is 3-regular of order 10.`},

      {id: 'paint-k5', name: 'Two Hamiltonian cycles', type: 'paint', colors: 2,
        prompt: r`Paint the edges of $K_5$ in two colors so that each color is a Hamiltonian cycle.`,
        graph: K5, alt: 'K5 drawn as a pentagon a, b, c, d, e with all its diagonals: tap edges to paint them',
        answer: [['ab', 'bc', 'cd', 'de', 'ae'], ['ac', 'ce', 'be', 'bd', 'ad']],
        check: hamCycles,
        hints: ['Each Hamiltonian cycle of $K_5$ has 5 edges, and every vertex meets two of them.', 'Paint any Hamiltonian cycle green. What do the remaining edges form?'],
        explain: r`The pentagon $a, b, c, d, e$ and the pentagram $a, c, e, b, d$. In fact any Hamiltonian cycle works: what is left is 2-regular on 5 vertices, which can only be a 5-cycle. This is the case $n = 2$ of the theorem on $K_{2n+1}$.`},

      {id: 'factorable-regular', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order. Two steps do not belong.',
        claim: r`**Theorem.** If a graph $G$ is 1-factorable, then $G$ is regular.`,
        steps: [
          {id: 's2', text: r`Each 1-factor $F_i$ contains exactly one edge at each vertex $v$ of $G$.`},
          {id: 'x1', text: r`Each 1-factor has $n/2$ edges, so $G$ has $rn/2$ edges, and therefore every vertex has degree $r$.`},
          {id: 's1', text: r`Let $G = F_1 \oplus F_2 \oplus \dots \oplus F_r$ be a 1-factorization of $G$, and let $v$ be any vertex.`},
          {id: 's4', text: r`Hence $\deg v = r$. Since $v$ was any vertex, $G$ is $r$-regular.`},
          {id: 'x2', text: r`Every regular graph has a 1-factor, so the factors can be chosen one at a time.`},
          {id: 's3', text: r`The factors have no edges in common and together contain every edge of $G$, so each edge at $v$ lies in exactly one $F_i$.`}
        ],
        answers: [['s1', 's2', 's3', 's4'], ['s1', 's3', 's2', 's4']],
        why: {
          x1: r`Knowing the number of edges does not tell you every degree: a graph can have $rn/2$ edges without being regular.`,
          x2: r`This is false (some 3-regular graphs have no 1-factor), and it is about the converse anyway.`
        },
        orderMsg: 'All the right steps are there, but not in a valid order. Start from the factorization and a vertex $v$, count the edges at $v$ factor by factor, then conclude.',
        hints: ['Fix a vertex $v$ and count the edges at $v$, one factor at a time.'],
        explain: r`Each of the $r$ factors gives $v$ exactly one edge, and every edge at $v$ belongs to exactly one factor. So $\deg v = r$ for every $v$.`},

      {id: 'flaw-petersen', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** The Petersen graph $P$ is 1-factorable.`,
        options: [
          r`$P$ is 3-regular and has no bridges.`,
          r`By Petersen's Theorem, $P$ has a 1-factor $F$.`,
          r`Deleting the edges of $F$ leaves a 2-regular factor of $P$.`,
          r`Every 2-regular graph is the union of two 1-factors.`,
          r`So $P = F \oplus F_2 \oplus F_3$ for two more 1-factors $F_2$ and $F_3$.`
        ],
        answer: 3,
        why: {
          0: 'True: look at the drawing in the third idea.',
          1: r`True, and correctly applied: $P$ is 3-regular and bridgeless.`,
          2: 'True: each vertex loses exactly one of its three edges.',
          4: 'This would follow from the line before. Look earlier.'
        },
        hints: ['Is a 5-cycle the union of two 1-factors?'],
        explain: r`A 2-regular graph is a union of cycles, and it splits into two 1-factors only if every cycle is even. In the Petersen graph, deleting any 1-factor leaves two 5-cycles, so the argument breaks down, and in fact $P$ is not 1-factorable.`}
    ]
  });
}

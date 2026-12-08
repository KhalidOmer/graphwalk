/* Lesson 1.3 Common Classes of Graphs (Chartrand & Zhang, Section 1.3).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const ring = (ids, rad = 0.5, start = -90) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    return {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
  });
  const pairs = ids => ids.flatMap((a, i) => ids.slice(i + 1).map(b => [a, b]));
  const cyc = ids => ids.map((a, i) => [a, ids[(i + 1) % ids.length]]);
  const blank = vs => vs.map(v => ({...v, label: ''}));

  const n4 = ['1', '2', '3', '4'], n5 = ['1', '2', '3', '4', '5'], n6 = ['1', '2', '3', '4', '5', '6'];
  const K4 = {square: true, ratio: 0.9, vertices: blank(ring(n4, 0.5, -45)), edges: pairs(n4)};
  const P5 = {ratio: 0.25, vertices: blank(n5.map((id, k) => ({id, x: k / 4, y: 0.5}))), edges: [['1', '2'], ['2', '3'], ['3', '4'], ['4', '5']]};
  const C5 = {square: true, ratio: 0.9, vertices: blank(ring(n5)), edges: cyc(n5)};
  const C6c = {square: true, ratio: 0.9, vertices: blank(ring(n6)), edges: cyc(n6), colors: {1: 1, 2: 2, 3: 1, 4: 2, 5: 1, 6: 2}};

  const K23 = {ratio: 0.6, vertices: blank([
    {id: 'u1', x: 0.25, y: 0.05}, {id: 'u2', x: 0.75, y: 0.05},
    {id: 'w1', x: 0.05, y: 0.95}, {id: 'w2', x: 0.5, y: 0.95}, {id: 'w3', x: 0.95, y: 0.95}]),
    edges: ['u1', 'u2'].flatMap(u => ['w1', 'w2', 'w3'].map(w => [u, w])), colors: {u1: 1, u2: 1, w1: 2, w2: 2, w3: 2}};
  const STAR = {square: true, ratio: 0.6, vertices: blank([{id: 'c', x: 0.5, y: 0.5}].concat(ring(['l1', 'l2', 'l3', 'l4'], 0.5, -45))),
    edges: ['l1', 'l2', 'l3', 'l4'].map(l => ['c', l]), colors: {c: 1, l1: 2, l2: 2, l3: 2, l4: 2}};

  const starPos = [{id: 'a', x: 0.5, y: 0.55}, {id: 'b', x: 0.5, y: 0.02}, {id: 'c', x: 0.06, y: 0.98}, {id: 'd', x: 0.94, y: 0.98}];
  const S13 = {square: true, ratio: 0.75, vertices: starPos, edges: ['ab', 'ac', 'ad']};
  const S13c = {square: true, ratio: 0.75, vertices: starPos, edges: ['bc', 'cd', 'bd']};

  // Q3 drawn as a square inside a square.
  const cube = [
    {id: 'a', x: 0, y: 0}, {id: 'b', x: 1, y: 0}, {id: 'c', x: 1, y: 1}, {id: 'd', x: 0, y: 1},
    {id: 'e', x: 0.3, y: 0.3}, {id: 'f', x: 0.7, y: 0.3}, {id: 'g', x: 0.7, y: 0.7}, {id: 'h', x: 0.3, y: 0.7}];
  const cubeEdges = ['ab', 'bc', 'cd', 'ad', 'ef', 'fg', 'gh', 'eh', 'ae', 'bf', 'cg', 'dh'];
  const Q3 = {square: true, ratio: 0.9, vertices: blank(cube), edges: cubeEdges};
  const Q3x = {square: true, ratio: 0.9, vertices: cube, edges: cubeEdges};

  // A graph with two 5-cycles and no triangle (exercise 2).
  const O = {square: true, ratio: 0.9, vertices: ring(['a', 'b', 'c', 'd', 'e']).concat([{id: 'f', x: 0.62, y: 0.52}]),
    edges: ['ab', 'bc', 'cd', 'de', 'ae', 'af', 'cf']};

  // Exercise 5: complement of a 5-cycle.
  const G5 = {square: true, ratio: 0.9, vertices: ring(n5), edges: cyc(n5)};
  const G5blank = {square: true, ratio: 0.9, vertices: ring(n5), edges: []};
  const complementEdges = [['1', '3'], ['1', '4'], ['2', '4'], ['2', '5'], ['3', '5']];

  GW.addLesson({
    id: '1-3',
    sec: '1.3',
    title: 'Common Classes of Graphs',

    ideas: [
      {title: 'Four basic families',
        body: r`
          - The **complete graph** $K_n$ has $n$ vertices, every two of them adjacent. Its size is $\binom{n}{2} = \frac{n(n-1)}{2}$.
          - The **empty graph** $\overline{K}_n$ has $n$ vertices and no edges.
          - The **path** $P_n$ has vertices $v_1, \dots, v_n$ and edges $v_1v_2, v_2v_3, \dots, v_{n-1}v_n$. Its order is $n$ and its size is $n - 1$.
          - The **cycle** $C_n$, for $n \ge 3$, is $P_n$ together with the edge $v_nv_1$.`,
        figures: [
          {graph: K4, caption: '$K_4$', alt: 'Complete graph K4'},
          {graph: C5, caption: '$C_5$', alt: 'Cycle C5'},
          {graph: P5, caption: '$P_5$', alt: 'Path P5'}
        ]},

      {title: 'Bipartite graphs',
        body: r`
          A graph $G$ is **bipartite** if $V(G)$ can be partitioned into two sets $U$ and $W$, its **partite sets**, so that every edge joins a vertex of $U$ to a vertex of $W$. Equivalently, you can color each vertex blue or yellow so that every edge joins two vertices of different colors.

          If every vertex of $U$ is adjacent to every vertex of $W$, where $|U| = s$ and $|W| = t$, the graph is the **complete bipartite graph** $K_{s,t}$. Its size is $st$. The graph $K_{1,t}$ is called a **star**.`,
        figures: [
          {graph: K23, caption: r`$K_{2,3}$`, alt: 'Complete bipartite graph K(2,3) with partite sets colored'},
          {graph: STAR, caption: r`The star $K_{1,4}$`, alt: 'Star K(1,4)'}
        ]},

      {title: 'Bipartite means no odd cycles',
        body: r`
          **Theorem.** A nontrivial graph is bipartite if and only if it contains no odd cycle.

          One direction is short. Going around a cycle in a bipartite graph, the vertices alternate between $U$ and $W$, so you can only get back to the start after an even number of steps. You will put this proof in order in the practice.

          For the other direction, take a connected graph with no odd cycle and fix a vertex $u$. Put a vertex in $U$ if a shortest path to it from $u$ has even length, and in $W$ if it has odd length. One can show that no edge then joins two vertices on the same side. For a disconnected graph, do this in each component.`,
        figures: [
          {graph: C6c, caption: r`$C_6$ is bipartite.`, alt: 'Six-cycle colored alternately'},
          {graph: C5, caption: r`$C_5$ is not: it is an odd cycle.`, alt: 'Five-cycle'}
        ]},

      {title: 'Complements',
        body: r`
          The **complement** $\overline{G}$ of a graph $G$ has the same vertices as $G$, and two vertices are adjacent in $\overline{G}$ exactly when they are **not** adjacent in $G$.

          Every pair of vertices is an edge of exactly one of $G$ and $\overline{G}$, so if $G$ has order $n$ and size $m$, then $\overline{G}$ has size $\binom{n}{2} - m$. For example, the complement of $K_n$ is the empty graph $\overline{K}_n$.`,
        figures: [
          {graph: S13, caption: r`The star $K_{1,3}$`, alt: 'Star with center a'},
          {graph: S13c, caption: r`Its complement: a triangle and an isolated vertex`, alt: 'Triangle bcd and isolated vertex a'}
        ]},

      {title: 'Building new graphs',
        body: r`
          - The **union** $G \cup H$ of two graphs with no vertex in common is the two graphs side by side.
          - The **join** $G + H$ is $G \cup H$ together with every edge joining a vertex of $G$ to a vertex of $H$. For example, $K_{s,t} = \overline{K}_s + \overline{K}_t$.
          - The **Cartesian product** $G \times H$ has the pairs $(g, h)$ as vertices; two pairs are adjacent when they are equal in one coordinate and adjacent in the other.

          The **hypercube** $Q_n$ starts with $Q_1 = K_2$, and $Q_n = Q_{n-1} \times K_2$. It has $2^n$ vertices and is $n$-regular. Below is $Q_3$, the cube.`,
        figures: [{graph: Q3, caption: r`$Q_3$`, alt: 'The cube graph Q3'}]}
    ],

    exercises: [
      {id: 'two-color', name: 'Show the cube is bipartite', type: 'color',
        prompt: r`Show that $Q_3$ is bipartite: color every vertex blue or yellow so that every edge joins two different colors.`,
        graph: Q3x, alt: 'The cube Q3 with vertices a to h: tap vertices to color them',
        answer: {a: 1, c: 1, f: 1, h: 1, b: 2, d: 2, e: 2, g: 2},
        check(c, g) {
          const missing = g.V.filter(v => !c[v]);
          if (missing.length) return `Vertex $${missing[0]}$ has no color yet. Every vertex needs one of the two colors.`;
          const bad = g.E.find(k => { const [x, y] = k.split('|'); return c[x] === c[y]; });
          if (bad) return `The edge $${GW.edgeLabel(bad)}$ joins two vertices of the same color.`;
          return true;
        },
        hints: ['Color one vertex blue. Then every neighbor of it must be yellow, every neighbor of those must be blue, and so on.'],
        explain: r`The partite sets are $\{a, c, f, h\}$ and $\{b, d, e, g\}$: going along any edge switches the color. In fact every hypercube $Q_n$ is bipartite.`},

      {id: 'odd-cycle', name: 'Find an odd cycle', type: 'walk',
        prompt: r`Show that this graph is **not** bipartite: trace an odd cycle. Finish at the vertex where you started.`,
        graph: O, alt: 'A graph with vertices a to f: tap vertices in order to trace a cycle',
        answer: ['a', 'b', 'c', 'd', 'e', 'a'],
        check(seq) {
          if (seq[0] !== seq[seq.length - 1]) return `A cycle must end where it started. Finish at $${seq[0]}$.`;
          const inner = seq.slice(0, -1);
          if (new Set(inner).size < inner.length) return 'That closed walk visits a vertex twice before returning, so it is not a cycle.';
          const len = seq.length - 1;
          if (len < 3) return 'A cycle has length at least 3.';
          if (len % 2 === 0) return `That is a cycle of length ${len}, which is even. Look for an odd one.`;
          return true;
        },
        hints: ['There is no triangle in this graph, so an odd cycle here has length at least 5.'],
        explain: r`Both $a, b, c, d, e, a$ and $a, f, c, d, e, a$ are 5-cycles. An odd cycle cannot be colored with two colors, so by the theorem the graph is not bipartite. (The 4-cycle $a, b, c, f, a$ is no help: it is even.)`},

      {id: 'size-kst', name: 'Size of a complete bipartite graph', type: 'number',
        prompt: r`What is the size of $K_{4,6}$?`,
        answer: 24,
        wrong: {10: r`That is the order of $K_{4,6}$, the number of vertices.`, 45: r`That is the size of $K_{10}$. In $K_{4,6}$, two vertices in the same partite set are not adjacent.`},
        hints: ['Each of the 4 vertices in one partite set is adjacent to each of the 6 in the other.'],
        explain: r`Every one of the 4 vertices of $U$ is joined to every one of the 6 vertices of $W$, and there are no other edges, so the size is $4 \cdot 6 = 24$.`},

      {id: 'size-complement', name: 'Size of a complement', type: 'number',
        prompt: r`A graph $G$ has order 8 and size 10. What is the size of its complement $\overline{G}$?`,
        answer: 18,
        wrong: {10: r`That is the size of $G$ itself.`, 54: r`Count pairs of vertices, not ordered pairs: there are $\binom{8}{2} = 28$ of them, not $64$.`},
        hints: [r`Every pair of vertices is an edge of exactly one of $G$ and $\overline{G}$. How many pairs are there?`],
        explain: r`There are $\binom{8}{2} = 28$ pairs of vertices. Ten of them are edges of $G$, so the other $28 - 10 = 18$ are edges of $\overline{G}$.`},

      {id: 'build-complement', name: 'Build a complement', type: 'build',
        prompt: r`The graph $G$ is the 5-cycle. Build its complement $\overline{G}$ on the blank copy of its vertices.`,
        canvasCaption: r`Build $\overline{G}$ here`,
        figures: [{graph: G5, caption: r`$G = C_5$`, alt: 'Five-cycle on vertices 1 to 5'}],
        graph: G5blank, alt: 'Vertices 1 to 5 with no edges: tap two vertices to join them',
        answer: complementEdges,
        check(g) {
          const want = complementEdges.map(GW.edgeKey);
          const extra = g.E.filter(k => !want.includes(k));
          if (extra.length) { const [x, y] = extra[0].split('|'); return `$${x}$ and $${y}$ are adjacent in $G$, so they are not adjacent in $\\overline{G}$.`; }
          const miss = want.length - g.E.length;
          if (miss) return `${miss === 1 ? 'One pair' : miss + ' pairs'} of vertices that are nonadjacent in $G$ ${miss === 1 ? 'is' : 'are'} still not joined.`;
          return true;
        },
        hints: [r`$\overline{G}$ joins exactly the pairs that $G$ does not join.`, r`$G$ has 5 of the $\binom{5}{2} = 10$ pairs, so $\overline{G}$ has the other 5.`],
        explain: r`The complement joins each vertex to the two vertices it is not next to on the cycle: the edges $\{1,3\}, \{1,4\}, \{2,4\}, \{2,5\}, \{3,5\}$. They form a five-pointed star, which is another 5-cycle: $1, 3, 5, 2, 4, 1$. So the complement of $C_5$ has the same shape as $C_5$ itself.`},

      {id: 'which-bipartite', name: 'Which are bipartite?', type: 'multi',
        prompt: r`Which of these graphs are bipartite?`,
        options: [r`$C_6$`, r`$C_7$`, r`$K_{2,5}$`, r`$K_4$`, r`$P_6$`, r`$\overline{K}_4$`],
        answer: [0, 2, 4, 5],
        why: {1: r`$C_7$ is itself an odd cycle.`, 3: r`$K_4$ contains triangles, which are odd cycles.`},
        missing: r`At least one more of these is bipartite. Remember that a graph with no edges at all can still be split into two partite sets.`,
        hints: ['Use the theorem: look for an odd cycle in each graph.'],
        explain: r`$C_6$, $K_{2,5}$ and $P_6$ have no odd cycles. $\overline{K}_4$ has no edges, so any split of its 4 vertices into two nonempty sets works. $C_7$ and $K_4$ contain odd cycles.`},

      {id: 'bipartite-proof', name: 'Order the proof', type: 'order', distractors: true,
        prompt: r`Put the steps in order to prove this direction of the theorem. One step does not belong.`,
        claim: r`**Theorem.** If $G$ is bipartite, then every cycle of $G$ is even.`,
        steps: [
          {id: 's3', text: r`Say $v_1 \in U$. Then $v_i \in U$ when $i$ is odd, and $v_i \in W$ when $i$ is even.`},
          {id: 'x1', text: r`Since $G$ contains no odd cycle, $G$ is bipartite.`},
          {id: 's1', text: r`Let $G$ be bipartite with partite sets $U$ and $W$, and let $C: v_1, v_2, \dots, v_k, v_1$ be a cycle of $G$.`},
          {id: 's4', text: r`The edge $v_kv_1$ joins $v_k$ to $v_1 \in U$, so $v_k \in W$. Hence $k$ is even.`},
          {id: 's2', text: r`Every edge joins $U$ to $W$, so consecutive vertices of $C$ lie in different partite sets.`}
        ],
        answers: [['s1', 's2', 's3', 's4']],
        why: {x1: 'That is the other direction of the theorem. Using it here would assume something we have not proved, and it is not what this proof needs.'},
        orderMsg: 'All the right steps are there, but not in a valid order. Set up the cycle, use the edges to see the vertices alternate, then look at the last edge.',
        hints: ['Follow the cycle around: which partite set is each vertex in?'],
        explain: r`The vertices of the cycle alternate between $U$ and $W$, so the odd-numbered ones are in $U$ and the even-numbered ones in $W$. The closing edge $v_kv_1$ forces $v_k \in W$, so $k$ is even.`}
    ]
  });
}

/* Lesson 3.1 The Definition of Isomorphism (Chartrand & Zhang, Section 3.1).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const ring = (ids, rad = 0.5, start = -90) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    return {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
  });
  const cyc = ids => ids.map((a, i) => [a, ids[(i + 1) % ids.length]]);
  const blank = vs => vs.map(v => ({...v, label: ''}));

  // Idea 2: G and H have the same structure (a 4-cycle with one chord).
  const G1 = {square: true, ratio: 0.75, vertices: [
    {id: 'w', x: 0.08, y: 0.08}, {id: 'x', x: 0.92, y: 0.08}, {id: 'y', x: 0.92, y: 0.92}, {id: 'z', x: 0.08, y: 0.92}
  ], edges: ['wx', 'xy', 'yz', 'wz', 'wy']};
  const H1 = {square: true, ratio: 0.75, vertices: [
    {id: '1', x: 0.5, y: 0.03}, {id: '2', x: 0.03, y: 0.5}, {id: '3', x: 0.5, y: 0.97}, {id: '4', x: 0.97, y: 0.5}
  ], edges: ['12', '23', '34', '14', '13']};

  // Idea 4: the four graphs of order 3.
  const tri = blank([{id: 'a', x: 0.5, y: 0.05}, {id: 'b', x: 0.05, y: 0.95}, {id: 'c', x: 0.95, y: 0.95}]);
  const O3 = es => ({square: true, ratio: 1, vertices: tri, edges: es});

  // Idea 5: same degree sequence, not isomorphic.
  const six = ['1', '2', '3', '4', '5', '6'];
  const C6 = {square: true, ratio: 0.8, vertices: blank(ring(six)), edges: cyc(six)};
  const TT = {square: true, ratio: 0.8, vertices: blank(ring(six)), edges: [['1', '2'], ['2', '3'], ['1', '3'], ['4', '5'], ['5', '6'], ['4', '6']]};

  // Exercise 1: a hexagon with its three long diagonals, and K_{3,3}.
  const HEX = {square: true, ratio: 0.85, vertices: ring(['a', 'b', 'c', 'd', 'e', 'f']),
    edges: ['ab', 'bc', 'cd', 'de', 'ef', 'af', 'ad', 'be', 'cf']};
  const K33 = {ratio: 0.85, vertices: [
    {id: '1', x: 0.02, y: 0.05}, {id: '2', x: 0.5, y: 0.05}, {id: '3', x: 0.98, y: 0.05},
    {id: '4', x: 0.02, y: 0.95}, {id: '5', x: 0.5, y: 0.95}, {id: '6', x: 0.98, y: 0.95}
  ], edges: ['14', '15', '16', '24', '25', '26', '34', '35', '36']};

  // Exercise 2: two cubic graphs of order 6 (the prism and K_{3,3}).
  const PRISM = {square: true, ratio: 0.8, vertices: blank([
    {id: 'a', x: 0.5, y: 0.02}, {id: 'b', x: 0.02, y: 0.98}, {id: 'c', x: 0.98, y: 0.98},
    {id: 'd', x: 0.5, y: 0.42}, {id: 'e', x: 0.3, y: 0.76}, {id: 'f', x: 0.7, y: 0.76}]),
    edges: ['ab', 'bc', 'ac', 'de', 'ef', 'df', 'ad', 'be', 'cf']};
  const K33b = {ratio: 0.8, vertices: blank(K33.vertices), edges: K33.edges};

  // Exercise 6: a 6-cycle with one long diagonal (degree sequence 3, 3, 2, 2, 2, 2).
  const THETA = {square: true, ratio: 0.8, vertices: blank(ring(six)), edges: cyc(six).concat([['1', '4']])};
  const canvas6 = {square: true, ratio: 0.85, showDeg: true, vertices: ring(['a', 'b', 'c', 'd', 'e', 'f']), edges: []};
  const thetaGraph = {V: six, E: THETA.edges.map(GW.edgeKey)};

  // Idea 1: a second group of four people with the same pattern as GW.friends (Dan is Walid, Ben is Xia).
  const GROUP2 = {ratio: 0.5, vertices: [
    {id: 'c', x: 0.2, y: 0.15, label: '', who: 'Cleo', side: 'above'}, {id: 'd', x: 0.8, y: 0.15, label: '', who: 'Dan', side: 'above'},
    {id: 'b', x: 0.2, y: 0.85, label: '', who: 'Ben'}, {id: 'e', x: 0.8, y: 0.85, label: '', who: 'Eva'}
  ], edges: ['cd', 'bd', 'de', 'ce']};

  GW.addLesson({
    id: '3-1',
    sec: '3.1',
    title: 'The Definition of Isomorphism',

    ideas: [
      {title: 'Two groups, one pattern',
        body: r`
          The first drawing shows Uma, Vera, Walid and Xia from Lesson 1.1. The second shows another group: Ben, Cleo, Dan and Eva. The people are different, and so are the drawings. Is anything the same?`,
        figures: [
          {graph: GW.friends, caption: 'The first group', alt: 'Lines join Uma and Vera, Uma and Walid, Vera and Walid, and Walid and Xia'},
          {graph: GROUP2, caption: 'The second group', alt: 'Four people on the corners of a rectangle; lines join Cleo and Dan, Dan and Ben, Dan and Eva, and Cleo and Eva'}
        ],
        after: r`
          Walid knows everyone in the first group, and Dan knows everyone in the second. Xia knows only one person, and so does Ben. Uma and Vera know each other, and so do Cleo and Eva.

          So let Dan play the part of Walid, Ben the part of Xia, Cleo the part of Uma and Eva the part of Vera. Now both groups have exactly the same lines. Only the names and the positions were different.`},

      {title: 'Equal or isomorphic?',
        body: r`
          Two graphs are **equal** if they have the same vertex set and the same edge set (Section 1.1). The graphs $G$ and $H$ below are not equal: their vertex sets are different. Yet they clearly have the same structure: each is a 4-cycle with one chord.`,
        figures: [
          {graph: G1, caption: '$G$', alt: 'Graph G on w, x, y, z'},
          {graph: H1, caption: '$H$', alt: 'Graph H on 1, 2, 3, 4'}
        ],
        after: r`Rename the vertices of $G$ by $w \to 1$, $x \to 2$, $y \to 3$, $z \to 4$. The edges $wx, xy, yz, wz, wy$ become $12, 23, 34, 14, 13$: exactly the edges of $H$.`},

      {title: 'The definition',
        body: r`
          Graphs $G$ and $H$ are **isomorphic**, written $G \cong H$, if there is a bijection $\varphi: V(G) \to V(H)$ such that
          $$uv \in E(G) \quad\text{if and only if}\quad \varphi(u)\varphi(v) \in E(H)$$
          for all vertices $u$ and $v$ of $G$. Such a $\varphi$ is an **isomorphism** from $G$ to $H$.

          The words "if and only if" matter: adjacent vertices must go to adjacent vertices, **and** nonadjacent vertices to nonadjacent vertices. In particular, isomorphic graphs have the same order and the same size.`},

      {title: 'How many graphs are there?',
        body: r`
          If we only care about structure, isomorphic graphs count as the same graph. Counted this way, there is one graph of order 1, there are two of order 2, four of order 3, and eleven of order 4. Here are the four of order 3:`,
        figures: [
          {graph: O3([]), caption: 'no edges', small: true, alt: 'Three vertices, no edges'},
          {graph: O3(['ab']), caption: 'one edge', small: true, alt: 'Three vertices, one edge'},
          {graph: O3(['ab', 'ac']), caption: r`$P_3$`, small: true, alt: 'Path on three vertices'},
          {graph: O3(['ab', 'ac', 'bc']), caption: r`$K_3$`, small: true, alt: 'Triangle'}
        ]},

      {title: 'Invariants',
        body: r`
          A property is an **invariant** if isomorphic graphs always share it: the order, the size, the degree sequence, being connected, the number of components, being bipartite, the number of cycles of each length, and many more.

          - To show $G \not\cong H$, find one invariant on which they **differ**.
          - To show $G \cong H$, you must **give an isomorphism**. Agreeing on many invariants is not enough.

          For example, $C_6$ and two disjoint triangles both have degree sequence $2, 2, 2, 2, 2, 2$, but they are not isomorphic: one is connected and the other is not.`,
        figures: [
          {graph: C6, caption: r`$C_6$`, alt: 'Six-cycle'},
          {graph: TT, caption: 'Two disjoint triangles', alt: 'Two triangles'}
        ]},

      {title: 'Complements',
        body: r`
          **Theorem.** $G \cong H$ if and only if $\overline{G} \cong \overline{H}$.

          The idea: an isomorphism from $G$ to $H$ sends nonadjacent pairs to nonadjacent pairs, and those are exactly the edges of the complements. So the same bijection is an isomorphism from $\overline{G}$ to $\overline{H}$. You will put this proof in order in the practice.

          This is useful when a graph has many edges: its complement is smaller and easier to compare.`}
    ],

    exercises: [
      {id: 'find-iso', name: 'Give an isomorphism', type: 'match',
        prompt: r`These two graphs are isomorphic. Give an isomorphism: pair every vertex of $G$ with a vertex of $H$.`,
        G: HEX, H: K33, altG: 'Hexagon a to f with three long diagonals: tap a vertex', altH: 'K(3,3) on 1 to 6: tap a vertex',
        answer: {a: '1', c: '2', e: '3', b: '4', d: '5', f: '6'},
        hints: [r`In $H$, the vertices $1, 2, 3$ are pairwise nonadjacent. Which three vertices of $G$ are pairwise nonadjacent?`, r`$a$, $c$ and $e$ are pairwise nonadjacent in $G$.`],
        explain: r`One isomorphism is $a \to 1$, $c \to 2$, $e \to 3$, $b \to 4$, $d \to 5$, $f \to 6$. In $G$, every vertex of $\{a, c, e\}$ is adjacent to every vertex of $\{b, d, f\}$ and to nothing else, so $G$ is really $K_{3,3}$ drawn as a hexagon. Any bijection that sends $\{a, c, e\}$ to one partite set of $H$ works.`},

      {id: 'which-invariant', name: 'Tell them apart', type: 'choice',
        prompt: r`Both graphs below are cubic of order 6. Which statement correctly shows that they are **not** isomorphic?`,
        figures: [
          {graph: PRISM, caption: 'First graph', alt: 'Two triangles joined by three edges'},
          {graph: K33b, caption: 'Second graph', alt: 'Complete bipartite graph K(3,3)'}
        ],
        options: [
          'Their degree sequences are different.',
          'The first contains a triangle and the second does not.',
          'The second is connected and the first is not.',
          'They are drawn with different numbers of crossings.'
        ],
        answer: 1,
        why: {
          0: r`Both are cubic of order 6, so both have degree sequence $3, 3, 3, 3, 3, 3$.`,
          2: 'Both graphs are connected.',
          3: 'Crossings belong to a drawing, not to the graph: the same graph can be drawn with more or fewer crossings.'
        },
        hints: ['Look for a small structure that one graph has and the other cannot have.', 'The second graph is bipartite. What kind of cycle can a bipartite graph never contain?'],
        explain: r`Containing a triangle is an invariant. The second graph is $K_{3,3}$, which is bipartite and so has no odd cycles, while the first contains two triangles. So they are not isomorphic, even though they agree on order, size and degree sequence.`},

      {id: 'invariants', name: 'Which are invariants?', type: 'multi',
        prompt: r`Which of these are invariants: properties that two isomorphic graphs always share?`,
        options: ['The order', 'The size', 'The degree sequence', r`Having a vertex labelled $a$`, 'Being connected', 'Being drawn with no crossing lines', 'Containing a 4-cycle'],
        answer: [0, 1, 2, 4, 6],
        why: {
          3: 'Labels are not part of the structure. Renaming the vertices gives an isomorphic graph with no vertex called $a$.',
          5: 'This describes one drawing, not the graph. The same graph can be drawn with crossings or, sometimes, without them (Section 1.1).'
        },
        missing: 'At least one more of these is an invariant. Ask: does an isomorphism carry this property over?',
        hints: ['A property is an invariant when it depends only on which pairs of vertices are adjacent, not on names or pictures.'],
        explain: r`An isomorphism preserves adjacency and nonadjacency, so everything defined from adjacency is preserved: order, size, degrees, paths and connectedness, and cycles of each length. Names of vertices and features of a particular drawing are not.`},

      {id: 'count-order-3', name: 'Graphs of order 3', type: 'number',
        prompt: r`Up to isomorphism, how many graphs of order 3 are there? (The idea card listed them; try to explain the count to yourself before answering.)`,
        answer: 4,
        wrong: {8: r`There are $2^3 = 8$ graphs on three *fixed* vertices, but several are isomorphic: for example, the three graphs with exactly one edge.`, 3: 'Do not forget the graph with no edges.'},
        hints: [r`A graph of order 3 has 0, 1, 2 or 3 edges. For each size, how many different structures are there?`],
        explain: r`For each size from 0 to 3 there is exactly one structure: no edges, one edge, the path $P_3$, and the triangle $K_3$. So there are 4 graphs of order 3, even though there are $2^3 = 8$ graphs on a fixed set of three vertices.`},

      {id: 'flaw-degree', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** If two graphs $G$ and $H$ have the same degree sequence, then $G \cong H$.`,
        options: [
          r`Let $G$ and $H$ have the same degree sequence $d_1, d_2, \dots, d_n$.`,
          r`List the vertices of $G$ as $u_1, \dots, u_n$ and of $H$ as $v_1, \dots, v_n$, so that $\deg u_i = \deg v_i = d_i$ for each $i$.`,
          r`Define $\varphi(u_i) = v_i$. Then $\varphi$ is a bijection that preserves degrees.`,
          r`A bijection that preserves degrees also preserves adjacency, so $\varphi$ is an isomorphism.`,
          r`Therefore $G \cong H$.`
        ],
        answer: 3,
        why: {
          0: 'This only sets up notation.',
          1: 'Since the degree sequences are equal, the vertices can be listed this way.',
          2: r`$\varphi$ is a bijection, and $\deg u_i = \deg v_i$ by the way the vertices were listed.`,
          4: 'This follows from the previous line. If the conclusion is wrong, the error is earlier.'
        },
        hints: ['Test each line on $C_6$ and two disjoint triangles: they have the same degree sequence.'],
        explain: r`Knowing *how many* neighbors each vertex has says nothing about *which* vertices are neighbors. $C_6$ and two disjoint triangles have the same degree sequence but are not isomorphic, so no bijection between them preserves adjacency.`},

      {id: 'build-noniso', name: 'Same degrees, different graph', type: 'build',
        prompt: r`The graph shown has degree sequence $3, 3, 2, 2, 2, 2$. Build a graph with the **same** degree sequence that is **not** isomorphic to it.`,
        figures: [{graph: THETA, caption: 'The given graph', alt: 'Six-cycle with one long diagonal'}],
        canvasCaption: 'Build your graph here',
        graph: canvas6, alt: 'Six vertices a to f with degree labels: tap two vertices to join them',
        answer: [['a', 'b'], ['b', 'c'], ['a', 'c'], ['d', 'e'], ['e', 'f'], ['d', 'f'], ['c', 'd']],
        check(g, A) {
          const d = g.V.map(v => A.deg(g, v)).sort((x, y) => y - x).join(', ');
          if (d !== '3, 3, 2, 2, 2, 2') return `Your graph has degree sequence $${d}$. You need $3, 3, 2, 2, 2, 2$.`;
          if (A.isomorphic(g, thetaGraph)) return 'Your graph has the right degree sequence, but it is isomorphic to the given graph: it has the same structure. Try to change where the two vertices of degree 3 sit, or whether they are adjacent.';
          return true;
        },
        hints: ['In the given graph the two vertices of degree 3 are adjacent, and the graph has no triangle. Change one of these features.', 'Try two triangles joined by one edge.'],
        explain: r`Two triangles joined by one edge work: the two ends of the joining edge have degree 3 and the rest have degree 2, but this graph contains triangles and the given one does not. Two other answers: a 6-cycle with a *short* chord (it creates a triangle), or a graph in which the two vertices of degree 3 are not adjacent. Up to isomorphism there are exactly four graphs with this degree sequence.`},

      {id: 'complement-proof', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order to prove this direction of the theorem. One step does not belong.',
        claim: r`**Theorem.** If $G \cong H$, then $\overline{G} \cong \overline{H}$.`,
        steps: [
          {id: 's3', text: r`For distinct vertices $u, v$ of $G$: $uv \in E(\overline{G}) \iff uv \notin E(G) \iff \varphi(u)\varphi(v) \notin E(H) \iff \varphi(u)\varphi(v) \in E(\overline{H})$.`},
          {id: 'x1', text: r`$G$ and $H$ have the same size, so $\overline{G}$ and $\overline{H}$ have the same size, and therefore $\overline{G} \cong \overline{H}$.`},
          {id: 's1', text: r`Suppose $G \cong H$, and let $\varphi: V(G) \to V(H)$ be an isomorphism.`},
          {id: 's4', text: r`So $\varphi$ is an isomorphism from $\overline{G}$ to $\overline{H}$, and $\overline{G} \cong \overline{H}$.`},
          {id: 's2', text: r`$\overline{G}$ and $\overline{H}$ have the same vertex sets as $G$ and $H$, so $\varphi$ is also a bijection from $V(\overline{G})$ to $V(\overline{H})$.`}
        ],
        answers: [['s1', 's2', 's3', 's4'], ['s1', 's3', 's2', 's4']],
        why: {x1: 'Equal sizes do not make two graphs isomorphic. The proof needs a bijection that preserves adjacency and nonadjacency.'},
        orderMsg: 'All the right steps are there, but not in a valid order. Start with the isomorphism, check it is a bijection between the complements, then check edges.',
        hints: ['Use the same bijection for the complements.', 'One step tries to conclude isomorphism from size alone.'],
        explain: r`The same $\varphi$ works because the complement swaps "adjacent" and "nonadjacent", and $\varphi$ preserves both. For the other direction, apply this result to $\overline{G}$ and $\overline{H}$, whose complements are $G$ and $H$.`}
    ]
  });
}

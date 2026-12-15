/* Lesson 5.1 Cut-Vertices (Chartrand & Zhang, Section 5.1).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const ring = (ids, rad = 0.5, start = -90) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    return {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
  });

  // Idea 2: the graph from Section 4.1; its cut-vertices c, d, f are colored.
  const IDEA1 = {ratio: 0.42, vertices: [
    {id: 'a', x: 0, y: 0.05}, {id: 'b', x: 0, y: 0.95}, {id: 'c', x: 0.27, y: 0.5}, {id: 'd', x: 0.55, y: 0.5},
    {id: 'e', x: 0.8, y: 0.05}, {id: 'f', x: 0.8, y: 0.95}, {id: 'g', x: 1, y: 0.95}],
    edges: ['ab', 'bc', 'ac', 'cd', 'de', 'df', 'ef', 'fg'], colors: {c: 1, d: 1, f: 1}};

  // Exercise 1: a triangle and a square sharing c, a bridge fg, a triangle ghi, and a pendant edge ij.
  const EX1 = {ratio: 0.5, vertices: [
    {id: 'a', x: 0, y: 0.1}, {id: 'b', x: 0, y: 0.9}, {id: 'c', x: 0.2, y: 0.5}, {id: 'd', x: 0.38, y: 0.1},
    {id: 'e', x: 0.56, y: 0.5}, {id: 'f', x: 0.38, y: 0.9}, {id: 'g', x: 0.62, y: 0.9}, {id: 'h', x: 0.8, y: 0.55},
    {id: 'i', x: 0.86, y: 0.95}, {id: 'j', x: 1, y: 0.3}],
    edges: ['ab', 'ac', 'bc', 'cd', 'de', 'ef', 'cf', 'fg', 'gh', 'hi', 'gi', 'hj']};

  // Exercise 7: a wheel x; a, b, c, d whose rim vertex a leads to y, which has two pendant vertices.
  const EX7 = {ratio: 0.5, vertices: [
    {id: 'x', x: 0.2, y: 0.5}, {id: 'a', x: 0.4, y: 0.5}, {id: 'b', x: 0.2, y: 0.05}, {id: 'c', x: 0, y: 0.5}, {id: 'd', x: 0.2, y: 0.95},
    {id: 'y', x: 0.65, y: 0.5}, {id: 'p', x: 0.9, y: 0.1}, {id: 'q', x: 0.9, y: 0.9}],
    edges: ['xa', 'xb', 'xc', 'xd', 'ab', 'bc', 'cd', 'ad', 'ay', 'yp', 'yq']};
  const ex7g = {V: EX7.vertices.map(v => v.id), E: EX7.edges.map(GW.edgeKey)};

  // Idea 1: the four people of lesson 1.1 without Walid.
  const AWAY = {...GW.friends, vertices: GW.friends.vertices.filter(p => p.id !== 'w'), edges: ['uv']};

  GW.addLesson({
    id: '5-1',
    sec: '5.1',
    title: 'Cut-Vertices',

    ideas: [
      {title: 'When Walid is away',
        body: r`
          Uma, Vera, Walid and Xia pass on news, but only to people they know. Today Uma has news for Xia.`,
        figures: [
          {graph: GW.friends, walker: {at: 'u', path: ['w', 'x']}, caption: 'Walid is here: the news reaches Xia.', alt: 'Lines join Uma and Vera, Uma and Walid, Vera and Walid, and Walid and Xia. The walker goes from Uma to Walid and on to Xia.'},
          {graph: AWAY, caption: 'Walid is away: no line leads to Xia.', alt: 'The same drawing without Walid: a line joins Uma and Vera, and Xia is alone'}
        ],
        after: r`
          Without Walid the news cannot reach Xia, because nobody else knows Xia. If Vera is away instead, nothing is lost: the news still goes from Uma to Walid and on to Xia.

          So some people hold a group together, and others do not. This lesson is about finding them.`},

      {title: 'Cut-vertices',
        body: r`
          For a vertex $v$ of $G$, the graph $G - v$ is obtained by deleting $v$ and every edge at $v$. A vertex $v$ is a **cut-vertex** of $G$ if $G - v$ has more components than $G$.

          This is the graph from Section 4.1. Its cut-vertices $c$, $d$ and $f$ are shown in blue.`,
        figures: [{graph: IDEA1, caption: 'The cut-vertices are blue', alt: 'Two triangles joined by the edge cd, with a pendant edge fg; c, d and f are blue'}],
        after: r`The inner vertices of a path are cut-vertices, and in a tree the cut-vertices are exactly the vertices that are not leaves. A cycle or a complete graph has no cut-vertex.`},

      {title: 'Cut-vertices and bridges',
        body: r`
          **Theorem 5.1.** Let $uv$ be a bridge of a connected graph $G$. Then $u$ is a cut-vertex of $G$ if and only if $\deg u \ge 2$.

          **Corollary 5.2.** A connected graph of order at least 3 that has a bridge also has a cut-vertex.

          The converse of Corollary 5.2 is false: a graph can have a cut-vertex but no bridge. You will build one in the practice.`},

      {title: 'Every path passes through it',
        body: r`
          **Theorem 5.3.** Let $v$ be a cut-vertex of a connected graph $G$, and let $u$ and $w$ lie in different components of $G - v$. Then every $u$–$w$ path in $G$ contains $v$.

          **Corollary 5.4.** A vertex $v$ of a connected graph $G$ is a cut-vertex if and only if there are vertices $u$ and $w$, both different from $v$, such that every $u$–$w$ path in $G$ contains $v$.

          A $u$–$w$ path that avoided $v$ would still be a path in $G - v$, so $u$ and $w$ would lie in the same component of $G - v$.`},

      {title: 'Vertices that are not cut-vertices',
        body: r`
          The **distance** $d(u, v)$ between two vertices of a connected graph is the length of a shortest $u$–$v$ path.

          **Theorem 5.5.** Let $u$ be a vertex of a nontrivial connected graph $G$. If $v$ is a vertex with $d(u, v)$ as large as possible, then $v$ is not a cut-vertex of $G$.

          **Corollary 5.6.** Every nontrivial connected graph has at least two vertices that are not cut-vertices.

          For the corollary: take any vertex $u$ and a vertex $v$ farthest from $u$; then take a vertex $w$ farthest from $v$. Neither $v$ nor $w$ is a cut-vertex, and $w \ne v$ because $d(v, w) \ge 1$. You will put the proof of Theorem 5.5 in order in the practice.`}
    ],

    exercises: [
      {id: 'tap-cut-vertices', name: 'Find the cut-vertices', type: 'pick', pick: 'vertices',
        prompt: 'Tap every cut-vertex of this graph.',
        graph: EX1, alt: 'A graph on ten vertices a to j: tap the vertices',
        answer: ['c', 'f', 'g', 'h'],
        extra: 'Deleting {item} leaves the rest of the graph in one piece, so it is not a cut-vertex.',
        missing: 'You have not found every cut-vertex yet. For each vertex, ask: would deleting it split the graph?',
        hints: ['A vertex that joins two parts of the graph that have no other connection is a cut-vertex.', 'Not every cut-vertex lies on a bridge: look where the triangle and the square meet.'],
        explain: r`The cut-vertices are $c$ (where the triangle $abc$ meets the square $cdef$), $f$ and $g$ (the ends of the bridge $fg$, both of degree at least 2), and $h$ (which holds the pendant vertex $j$). Deleting any other vertex leaves a connected graph.`},

      {id: 'bridge-facts', name: 'True or false?', type: 'multi',
        prompt: 'Which statements are true for every connected graph $G$?',
        options: [
          r`If $uv$ is a bridge and $\deg u \ge 2$, then $u$ is a cut-vertex.`,
          'Both ends of every bridge are cut-vertices.',
          'Every edge at a cut-vertex is a bridge.',
          'If $G$ has order at least 3 and has a bridge, then $G$ has a cut-vertex.',
          'If $G$ has a cut-vertex, then $G$ has a bridge.'
        ],
        answer: [0, 3],
        why: {
          1: 'An end of degree 1 is never a cut-vertex: deleting a leaf leaves the rest connected.',
          2: 'In two triangles sharing a vertex, the shared vertex is a cut-vertex, but every edge lies on a triangle, so no edge is a bridge.',
          4: 'Two triangles sharing a vertex have a cut-vertex but no bridge.'
        },
        missing: 'Another statement is true: it is one of the results of this section.',
        hints: ['Theorem 5.1 and Corollary 5.2 are true statements. Which options say the same?', 'For the others, try two triangles sharing a vertex, and a path.'],
        explain: r`The first is Theorem 5.1 and the fourth is Corollary 5.2. A leaf at the end of a bridge is not a cut-vertex, and two triangles sharing a vertex have a cut-vertex but no bridge.`},

      {id: 'build-cut-no-bridge', name: 'Counterexample', type: 'build',
        prompt: r`Build a connected graph on these five vertices that has a cut-vertex but **no** bridge.`,
        graph: {square: true, ratio: 0.85, showDeg: true, vertices: ring(['a', 'b', 'c', 'd', 'e']), edges: []},
        alt: 'Five vertices a to e with degree labels: tap two vertices to join them',
        answer: [['a', 'b'], ['b', 'c'], ['a', 'c'], ['a', 'd'], ['d', 'e'], ['a', 'e']],
        check(g, A) {
          if (A.components(g) > 1) return 'Your graph is not connected. All five vertices belong to the graph.';
          const B = A.bridges(g);
          if (B.length) return `${B.map(k => '$' + GW.edgeLabel(k) + '$').join(', ')} ${B.length === 1 ? 'is a bridge' : 'are bridges'}. Every edge must lie on a cycle.`;
          if (!A.cutVertices(g).length) return 'Your graph has no bridge, but it has no cut-vertex either.';
          return true;
        },
        hints: ['Every edge must lie on a cycle, yet deleting one vertex must split the graph.', 'Try two triangles that share a vertex.'],
        explain: r`Two triangles sharing a vertex work: the shared vertex is a cut-vertex, and every edge lies on a triangle, so there is no bridge. So the converse of Corollary 5.2 fails.`},

      {id: 'farthest-proof', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order to prove Theorem 5.5. Two steps do not belong.',
        claim: r`**Theorem 5.5.** Let $u$ be a vertex of a nontrivial connected graph $G$, and let $v$ be a vertex with $d(u, v)$ as large as possible. Then $v$ is not a cut-vertex of $G$.`,
        steps: [
          {id: 's3', text: r`By Theorem 5.3, every $u$–$w$ path in $G$ contains $v$.`},
          {id: 'x1', text: r`A vertex farthest from $u$ is always a leaf, and a leaf is never a cut-vertex.`},
          {id: 's1', text: r`Suppose, for a contradiction, that $v$ is a cut-vertex. Since $G$ is nontrivial, $d(u, v) \ge 1$, so $v \ne u$.`},
          {id: 's5', text: r`This contradicts the choice of $v$ as a vertex farthest from $u$. So $v$ is not a cut-vertex.`},
          {id: 'x2', text: r`Then $v$ has the largest degree in $G$.`},
          {id: 's4', text: r`So a shortest $u$–$w$ path passes through $v$ before it reaches $w$, and $d(u, w) \ge d(u, v) + 1 > d(u, v)$.`},
          {id: 's2', text: r`Then $G - v$ is disconnected. Let $w$ be a vertex in a component of $G - v$ that does not contain $u$.`}
        ],
        answers: [['s1', 's2', 's3', 's4', 's5']],
        why: {
          x1: r`A vertex farthest from $u$ need not be a leaf: in the cycle $C_4$, the vertex opposite $u$ has degree 2.`,
          x2: 'Nothing connects being a cut-vertex with having the largest degree.'
        },
        orderMsg: 'All the right steps are there, but not in a valid order. Assume $v$ is a cut-vertex, pick $w$ on the far side, use Theorem 5.3, then compare distances.',
        hints: ['Assume $v$ is a cut-vertex and look for a vertex even farther from $u$.', 'A vertex $w$ cut off from $u$ by $v$ can only be reached through $v$.'],
        explain: r`If $v$ were a cut-vertex, a vertex $w$ on the far side of $v$ could only be reached from $u$ through $v$, so it would be farther from $u$ than $v$ is. That is impossible.`},

      {id: 'flaw-max-degree', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** In a connected graph of order at least 3, a vertex of largest degree is a cut-vertex.`,
        options: [
          r`Let $v$ be a vertex of largest degree in a connected graph $G$ of order at least 3.`,
          r`Every other vertex has degree at most $\deg v$.`,
          r`So deleting $v$ removes at least as many edges as deleting any other vertex.`,
          r`Deleting the most edges disconnects the graph, so $G - v$ is disconnected.`,
          r`So $v$ is a cut-vertex.`
        ],
        answer: 3,
        why: {
          0: 'This only sets up notation.',
          1: 'This is what "largest degree" means.',
          2: r`Deleting $v$ deletes exactly $\deg v$ edges, so this is true.`,
          4: 'This would follow from the line before. Look earlier.'
        },
        hints: ['Test the claim on the complete graph $K_4$.'],
        explain: r`Removing many edges does not have to disconnect a graph: in $K_4$, or any cycle, every vertex has the largest degree, but there is no cut-vertex. What matters is whether the remaining vertices are still joined, not how many edges disappear.`},

      {id: 'most-components', name: 'Biggest split', type: 'cut', cut: 'vertices',
        prompt: 'Delete **one** vertex so that as many components as possible remain.',
        graph: EX7, alt: 'A wheel with center x and rim a, b, c, d; a is joined to y, which has two pendant vertices p and q: tap a vertex to delete it',
        answer: ['y'],
        check(removed, A, G) {
          if (removed.length !== 1) return `Delete exactly one vertex. You have deleted ${removed.length}.`;
          const v = removed[0], c = A.components({V: G.V.filter(x => x !== v), E: G.E.filter(k => !k.split('|').includes(v))});
          const best = Math.max(...G.V.map(x => A.components({V: G.V.filter(y => y !== x), E: G.E.filter(k => !k.split('|').includes(x))})));
          if (c < best) return `Deleting $${v}$ leaves ${c} component${c === 1 ? '' : 's'}. Another vertex does better.`;
          return true;
        },
        hints: ['The vertex of largest degree, $x$, is not a cut-vertex at all.', 'Which vertex holds three separate parts together?'],
        explain: r`Deleting $y$ leaves three components: the wheel, $p$ and $q$. Deleting $a$ leaves two, and deleting $x$, the vertex of largest degree, leaves just one, since the rim is a cycle.`},

      {id: 'max-cut-vertices', name: 'How many at most?', type: 'number',
        prompt: 'What is the largest number of cut-vertices that a connected graph of order 8 can have?',
        answer: 6,
        wrong: {
          8: 'Corollary 5.6: at least two vertices are not cut-vertices.',
          7: 'Corollary 5.6 guarantees two vertices that are not cut-vertices, not just one.'
        },
        hints: ['Corollary 5.6 gives an upper bound. Is there a graph that reaches it?'],
        explain: r`By Corollary 5.6, at least two of the 8 vertices are not cut-vertices, so there are at most 6. The path $P_8$ has exactly 6: its inner vertices.`}
    ]
  });
}

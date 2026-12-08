/* Lesson 5.4 Menger's Theorem (Chartrand & Zhang, Section 5.4).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;

  // Idea 1: a 6-cycle u, a, c, v, d, b with the chord ad. Two internally disjoint u-v paths; {a, d} separates u from v.
  const IDEA1 = {ratio: 0.45, vertices: [
    {id: 'u', x: 0, y: 0.5}, {id: 'a', x: 0.33, y: 0.05}, {id: 'c', x: 0.67, y: 0.05}, {id: 'v', x: 1, y: 0.5},
    {id: 'd', x: 0.67, y: 0.95}, {id: 'b', x: 0.33, y: 0.95}],
    edges: ['ua', 'ac', 'cv', 'vd', 'db', 'bu', 'ad'],
    edgeClass: {ua: 1, ac: 1, cv: 1, ub: 2, bd: 2, dv: 2}, colors: {a: 1, d: 1}};

  // Exercise 1: the cube Q3, with u and v at opposite corners.
  const CUBE = {square: true, ratio: 0.8, vertices: [
    {id: 'u', x: 0, y: 0}, {id: 'a', x: 1, y: 0}, {id: 'b', x: 1, y: 1}, {id: 'c', x: 0, y: 1},
    {id: 'd', x: 0.3, y: 0.3}, {id: 'e', x: 0.7, y: 0.3}, {id: 'v', x: 0.7, y: 0.7}, {id: 'f', x: 0.3, y: 0.7}],
    edges: ['ua', 'ab', 'bc', 'cu', 'de', 'ev', 'vf', 'fd', 'ud', 'ae', 'bv', 'cf']};

  // Exercise 2: three routes out of u funnel through x and y.
  const FUNNEL = {ratio: 0.5, vertices: [
    {id: 'u', x: 0, y: 0.5}, {id: 'a', x: 0.2, y: 0.05}, {id: 'b', x: 0.2, y: 0.5}, {id: 'c', x: 0.2, y: 0.95},
    {id: 'x', x: 0.45, y: 0.25}, {id: 'y', x: 0.45, y: 0.75}, {id: 'd', x: 0.72, y: 0.25}, {id: 'e', x: 0.72, y: 0.75}, {id: 'v', x: 1, y: 0.5}],
    edges: ['ua', 'ub', 'uc', 'ab', 'bc', 'ax', 'bx', 'by', 'cy', 'xy', 'xd', 'ye', 'de', 'dv', 'ev']};

  // Exercise 3: the Petersen graph, with two nonadjacent vertices u and v.
  const P = [];
  for (let k = 0; k < 5; k++) { const t = (-90 + 72 * k) * Math.PI / 180; P.push([0.5 + 0.5 * Math.cos(t), 0.5 + 0.5 * Math.sin(t)]); }
  for (let k = 0; k < 5; k++) { const t = (-90 + 72 * k) * Math.PI / 180; P.push([0.5 + 0.24 * Math.cos(t), 0.5 + 0.24 * Math.sin(t)]); }
  const PET = {square: true, ratio: 0.8, vertices: P.map(([x, y], i) => ({id: 'p' + i, x, y, label: i === 0 ? 'u' : i === 2 ? 'v' : ''})), edges: [], colors: {p0: 1, p2: 1}};
  for (let k = 0; k < 5; k++) PET.edges.push(['p' + k, 'p' + (k + 1) % 5], ['p' + k, 'p' + (k + 5)], ['p' + (k + 5), 'p' + ((k + 2) % 5 + 5)]);

  GW.addLesson({
    id: '5-4',
    sec: '5.4',
    title: "Menger's Theorem",

    ideas: [
      {title: 'Separating sets and disjoint paths',
        body: r`
          Let $u$ and $v$ be nonadjacent vertices of a graph $G$. A set $S$ of vertices, not containing $u$ or $v$, is a **$u$–$v$ separating set** if $u$ and $v$ lie in different components of $G - S$.

          Two $u$–$v$ paths are **internally disjoint** if they have no vertex in common other than $u$ and $v$.

          Below, the green and yellow paths are internally disjoint, and the blue set $\{a, d\}$ separates $u$ from $v$.`,
        figures: [{graph: IDEA1, caption: r`Two internally disjoint $u$–$v$ paths; $\{a, d\}$ separates $u$ from $v$`, alt: 'A 6-cycle u, a, c, v, d, b with the chord ad; two paths are colored and a, d are blue'}]},

      {title: "Menger's theorem",
        body: r`
          **Menger's Theorem.** If $u$ and $v$ are nonadjacent vertices of a graph $G$, then the largest number of internally disjoint $u$–$v$ paths equals the smallest size of a $u$–$v$ separating set.

          One half is easy: every $u$–$v$ path must pass through every $u$–$v$ separating set $S$, and internally disjoint paths pass through it at different vertices. So there are never more such paths than vertices in $S$. The hard half says that the two numbers are always **equal**.

          In the example of the first card, both numbers are 2. In the cube $Q_3$, between opposite corners, both are 3.`},

      {title: 'Consequences',
        body: r`
          **Whitney's Theorem.** A nontrivial graph $G$ is $k$-connected if and only if every two distinct vertices of $G$ are joined by at least $k$ internally disjoint paths.

          For $k = 2$: a graph of order at least 3 is 2-connected (that is, nonseparable) exactly when every two vertices lie on a common cycle, since two internally disjoint $u$–$v$ paths form a cycle. This is the theorem of Section 5.2.

          There is also an edge version: $G$ is $k$-edge-connected if and only if every two distinct vertices are joined by at least $k$ paths with no edge in common.`}
    ],

    exercises: [
      {id: 'cube-paths', name: 'Three disjoint paths', type: 'paths', u: 'u', v: 'v', count: 3,
        prompt: r`Draw **three** internally disjoint paths from $u$ to $v$ in the cube.`,
        graph: CUBE, alt: 'The cube: outer square u, a, b, c, inner square d, e, v, f, joined by four spokes; tap vertices to draw a path',
        answer: [['u', 'a', 'b', 'v'], ['u', 'c', 'f', 'v'], ['u', 'd', 'e', 'v']],
        hints: [r`$u$ has exactly three neighbors, so each path must start with a different one of them.`, r`Each path needs three edges; $v$'s three neighbors are $b$, $e$ and $f$.`],
        explain: r`For example $u, a, b, v$; $u, c, f, v$; $u, d, e, v$. Three is the most possible: $u$ has only three neighbors, and they form a $u$–$v$ separating set.`},

      {id: 'separate', name: 'Separate u from v', type: 'cut', cut: 'vertices', keep: ['u', 'v'],
        prompt: r`Delete a **smallest** set of vertices that separates $u$ from $v$. ($u$ and $v$ cannot be deleted.)`,
        graph: FUNNEL, alt: 'A graph from u through a, b, c and then x, y and d, e to v: tap vertices to delete them',
        answer: ['x', 'y'],
        check(removed, A, G) {
          const rest = {V: G.V.filter(x => !removed.includes(x)), E: G.E.filter(k => !k.split('|').some(x => removed.includes(x)))};
          if (A.joined(rest, 'u', 'v')) return r`$u$ and $v$ are still joined by a path in what remains.`;
          const k = A.minSep(G, 'u', 'v');
          if (removed.length > k) return `That separates $u$ from $v$, but a smaller set does too: ${k} vertices are enough.`;
          return true;
        },
        hints: [r`Deleting the three neighbors of $u$ works, but you can do better.`, 'Every route from $u$ to $v$ passes through $x$ or $y$.'],
        explain: r`For example $\{x, y\}$ or $\{d, e\}$ works. One vertex is not enough, since there are two internally disjoint $u$–$v$ paths, for example $u, a, x, d, v$ and $u, c, y, e, v$. By Menger's theorem, 2 is both the smallest separating set and the largest number of internally disjoint paths.`},

      {id: 'petersen-paths', name: 'Disjoint paths in the Petersen graph', type: 'number',
        prompt: r`What is the largest number of internally disjoint $u$–$v$ paths in the Petersen graph, for the two nonadjacent vertices $u$ and $v$ shown?`,
        figures: [{graph: PET, caption: 'The Petersen graph', alt: 'The Petersen graph with two nonadjacent outer vertices u and v marked'}],
        answer: 3,
        wrong: {
          2: 'There are more than two. Try to find three, one through each neighbor of $u$.',
          4: r`$u$ has only three neighbors, so at most three paths can leave $u$ without sharing a vertex.`
        },
        hints: [r`Every vertex has degree 3. What does that say about the number of paths leaving $u$?`, 'Can you find three paths, one through each neighbor of $u$?'],
        explain: r`At most 3, because the three neighbors of $u$ form a $u$–$v$ separating set. And 3 are possible: the Petersen graph is 3-connected, so by Menger's theorem (or Whitney's) there are 3 internally disjoint $u$–$v$ paths.`},

      {id: 'easy-half', name: 'Choose the reason', type: 'choice',
        prompt: r`Let $S$ be a $u$–$v$ separating set. Why can there never be more than $|S|$ internally disjoint $u$–$v$ paths?`,
        options: [
          r`$S$ always contains every neighbor of $u$.`,
          r`Every $u$–$v$ path contains a vertex of $S$, and internally disjoint paths cannot contain the same vertex of $S$.`,
          r`Every $u$–$v$ path has length at least $|S|$.`,
          r`By Menger's theorem.`
        ],
        answer: 1,
        why: {
          0: r`Not true: in the last exercise, $\{x, y\}$ separates $u$ from $v$ without containing any neighbor of $u$.`,
          2: 'The length of a path has nothing to do with how many disjoint paths exist.',
          3: "This is the half of Menger's theorem we are proving, so citing the theorem is circular."
        },
        hints: ['A path that avoided $S$ completely would still exist in $G - S$.'],
        explain: r`If a $u$–$v$ path missed $S$, it would still join $u$ to $v$ in $G - S$. So each path contains a vertex of $S$, and since the paths share no vertex except $u$ and $v$ (which are not in $S$), these vertices are all different.`},

      {id: 'menger-facts', name: 'True or false?', type: 'multi',
        prompt: 'Which statements are true?',
        options: [
          'In a 2-connected graph, every two vertices lie on a common cycle.',
          r`If $G$ is $k$-connected, then every two vertices are joined by $k$ internally disjoint paths.`,
          r`If two particular vertices of $G$ are joined by $k$ internally disjoint paths, then $G$ is $k$-connected.`,
          r`If $G$ is $k$-edge-connected, then every two vertices are joined by $k$ paths with no edge in common.`,
          'Paths with no edge in common are always internally disjoint.'
        ],
        answer: [0, 1, 3],
        why: {
          2: 'Whitney\'s theorem needs **every** two vertices. A cycle with a pendant vertex attached has two vertices joined by two internally disjoint paths, yet it has a cut-vertex.',
          4: 'In two triangles sharing a vertex, two edge-disjoint paths between the triangles both pass through the shared vertex.'
        },
        missing: 'At least one more statement is true.',
        hints: ["Whitney's theorem and its edge version each give one true statement."],
        explain: r`The first is the case $k = 2$ of Whitney's theorem, the second is Whitney's theorem, and the fourth is the edge version. One pair of vertices says nothing about all pairs, and edge-disjoint paths may share vertices.`},

      {id: 'flaw-two-paths', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** If two vertices $u$ and $v$ of a connected graph $G$ are joined by two internally disjoint paths, then $G$ is 2-connected.`,
        options: [
          r`Let $P$ and $Q$ be internally disjoint $u$–$v$ paths in $G$.`,
          r`Together, $P$ and $Q$ form a cycle $C$ that contains $u$ and $v$.`,
          r`Deleting any one vertex of $C$ leaves the rest of $C$ connected.`,
          r`So deleting any one vertex of $G$ leaves $G$ connected.`,
          r`So $G$ has no cut-vertex, and $G$ is 2-connected.`
        ],
        answer: 3,
        why: {
          0: 'This only sets up notation.',
          1: 'Two internally disjoint paths do form a cycle.',
          2: 'Deleting one vertex from a cycle leaves a path, which is connected.',
          4: 'This would follow from the line before. Look earlier.'
        },
        hints: ['What about vertices of $G$ that are not on $C$?'],
        explain: r`The argument only controls the vertices of $C$. If $G$ is a cycle with a pendant vertex attached, $u$ and $v$ on the cycle are joined by two internally disjoint paths, but the vertex of the cycle that holds the pendant vertex is a cut-vertex.`}
    ]
  });
}

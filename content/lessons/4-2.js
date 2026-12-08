/* Lesson 4.2 Trees (Chartrand & Zhang, Section 4.2, first part: Theorems 4.2 to 4.4).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const ring = (ids, rad = 0.5, start = -90) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    return {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
  });
  const dot = (id, x, y) => ({id, x, y, label: ''});

  // Idea 1: a forest with three components.
  const FOREST = {ratio: 0.4, vertices: [
    dot('a', 0, 0.1), dot('b', 0.12, 0.9), dot('c', 0.24, 0.1),
    dot('d', 0.42, 0.5), dot('e', 0.58, 0.1), dot('f', 0.58, 0.9), dot('g', 0.72, 0.5),
    dot('h', 0.88, 0.1), dot('i', 1, 0.9)],
    edges: ['ab', 'bc', 'dg', 'eg', 'fg', 'hi']};

  // Idea 5: named trees (small figures).
  const P5 = {square: true, ratio: 1, vertices: [0, 1, 2, 3, 4].map(k => dot('p' + k, k / 4, 0.5)), edges: [['p0', 'p1'], ['p1', 'p2'], ['p2', 'p3'], ['p3', 'p4']]};
  const STAR = {square: true, ratio: 1, vertices: [dot('c', 0.5, 0.5), dot('n', 0.5, 0), dot('e', 1, 0.5), dot('s', 0.5, 1), dot('w', 0, 0.5)], edges: ['cn', 'ce', 'cs', 'cw']};
  const DSTAR = {square: true, ratio: 1, vertices: [dot('u', 0.3, 0.5), dot('v', 0.7, 0.5), dot('a', 0, 0.1), dot('b', 0, 0.9), dot('c', 1, 0), dot('d', 1, 0.5), dot('e', 1, 1)],
    edges: ['uv', 'ua', 'ub', 'vc', 'vd', 've']};
  const CAT = {square: true, ratio: 1, vertices: [dot('1', 0, 0.35), dot('2', 0.33, 0.35), dot('3', 0.67, 0.35), dot('4', 1, 0.35),
    dot('a', 0.2, 0.95), dot('b', 0.33, 0), dot('c', 0.47, 0.95), dot('d', 0.67, 0.95), dot('e', 0.67, 0), dot('f', 0.85, 0.95)],
    edges: ['12', '23', '34', '2a', '2b', '2c', '3d', '3e', '4f']};

  // Exercise 1: four drawings, order 6.
  const A1 = {square: true, ratio: 1, vertices: [dot('a', 0, 0), dot('b', 1, 1), dot('c', 1, 0), dot('d', 0, 1), dot('e', 0.25, 0.55), dot('f', 0.5, 0.15)],
    edges: ['ab', 'bc', 'cd', 'de', 'ef']};   // a path drawn with crossings
  const B1 = {square: true, ratio: 1, vertices: [dot('a', 0, 0), dot('b', 0, 0.5), dot('c', 0, 1), dot('d', 1, 0), dot('e', 1, 0.5), dot('f', 1, 1)],
    edges: ['ab', 'bc', 'de', 'ef']};          // two paths: a forest, not connected
  const C1 = {square: true, ratio: 1, vertices: [dot('a', 0.3, 0.3), dot('b', 0.7, 0.3), dot('c', 0.7, 0.7), dot('d', 0.3, 0.7), dot('e', 0, 0), dot('f', 1, 1)],
    edges: ['ab', 'bc', 'cd', 'ad', 'ae', 'cf']};   // a 4-cycle with two pendant edges
  const D1 = {square: true, ratio: 1, vertices: [dot('c', 0.5, 0.45), dot('a', 0, 0), dot('b', 1, 0), dot('d', 0, 1), dot('e', 1, 1), dot('f', 0.5, 1)],
    edges: ['ca', 'cb', 'cd', 'ce', 'ef']};   // a star with one leaf extended

  GW.addLesson({
    id: '4-2',
    sec: '4.2',
    title: 'Trees',
    doneTitle: 'Section 4.2, first part complete',

    ideas: [
      {title: 'Forests and trees',
        body: r`
          A graph with no cycles is **acyclic**. An acyclic graph is also called a **forest**, and a connected forest is a **tree**. So every component of a forest is a tree. The forest below has three components.`,
        figures: [{graph: FOREST, caption: 'A forest with three trees', alt: 'Three trees: a path of order 3, a star of order 4, and a single edge'}],
        after: r`By Theorem 4.1, an edge lies on no cycle exactly when it is a bridge. So a connected graph is a tree if and only if **every** edge is a bridge.`},

      {title: 'Unique paths',
        body: r`
          **Theorem 4.2.** A graph $G$ is a tree if and only if every two vertices of $G$ are joined by a unique path.

          If $G$ contains a cycle, any two vertices on the cycle are joined by two different paths, one each way round. If $G$ is disconnected, some two vertices are joined by no path at all. Conversely, if two vertices $u$ and $v$ were joined by two different paths, then following one path from $u$ to where the paths first split, and then returning along the other until they meet again, would trace a cycle.`},

      {title: 'Leaves',
        body: r`
          A vertex of degree 1 is a **leaf** (or **end-vertex**).

          **Theorem 4.3.** Every nontrivial tree has at least two leaves.

          The idea of the proof: take a **longest** path in the tree. Its two ends must be leaves, because a further neighbor of an end would either make the path longer or close a cycle. You will put the full proof in order in the practice.`},

      {title: 'The size of a tree',
        body: r`
          **Theorem 4.4.** Every tree of order $n$ has size $n - 1$.

          The proof is by induction on $n$. A tree of order 1 has no edges. For a tree $T$ of order $n \ge 2$, Theorem 4.3 gives a leaf $v$. Deleting $v$ leaves a tree of order $n - 1$ (still connected, still acyclic), and it removes exactly one edge. By the induction hypothesis, $T - v$ has $n - 2$ edges, so $T$ has $n - 1$.

          The choice of a **leaf** matters: you will see why in the practice.`},

      {title: 'Trees with names',
        body: r`
          Some trees come up often. A **star** $K_{1,n-1}$ has one vertex adjacent to all others. A **double star** has exactly two vertices that are not leaves. A **caterpillar** is a tree that becomes a path when all its leaves are deleted. Paths, stars and double stars are all caterpillars.`,
        figures: [
          {graph: P5, caption: r`path $P_5$`, small: true, alt: 'Path of order 5'},
          {graph: STAR, caption: r`star $K_{1,4}$`, small: true, alt: 'Star with four leaves'},
          {graph: DSTAR, caption: 'double star', small: true, alt: 'Two adjacent centers, one with two leaves and one with three'},
          {graph: CAT, caption: 'caterpillar', small: true, alt: 'A path of four vertices with leaves attached to the middle vertices and the end'}
        ]}
    ],

    exercises: [
      {id: 'which-trees', name: 'Which are trees?', type: 'multi',
        prompt: 'Each drawing below has six vertices. Which of them are trees?',
        figures: [
          {graph: A1, caption: 'A', small: true, alt: 'Drawing A'},
          {graph: B1, caption: 'B', small: true, alt: 'Drawing B'},
          {graph: C1, caption: 'C', small: true, alt: 'Drawing C'},
          {graph: D1, caption: 'D', small: true, alt: 'Drawing D'}
        ],
        options: ['A', 'B', 'C', 'D'],
        answer: [0, 3],
        why: {
          1: 'B has no cycle, but it is not connected: it is a forest with two components, not a tree.',
          2: 'C contains a 4-cycle, so it is not a tree.'
        },
        missing: 'Another drawing is also a tree. Crossing lines in a drawing do not create cycles.',
        hints: ['A tree must be connected and have no cycles. Check both conditions for each drawing.', 'A tree of order 6 has exactly 5 edges (Theorem 4.4). Count the edges; then check the drawings that pass.'],
        explain: r`A is a path drawn with a crossing, and D is a star with one edge extended: both are connected and acyclic. B is disconnected (and has only 4 edges), and C contains a cycle (and has 6 edges).`},

      {id: 'trees-order-5', name: 'Trees of order 5', type: 'number',
        prompt: 'How many trees of order 5 are there, up to isomorphism?',
        answer: 3,
        wrong: {
          125: r`$125 = 5^3$ counts the trees on five *labelled* vertices (you will meet this number in Section 4.4). Up to isomorphism there are far fewer.`,
          2: 'You are missing one. Sort the trees by their largest degree: 2, 3 or 4.',
          4: 'Check your list for two trees that are isomorphic.'
        },
        hints: ['A tree of order 5 has 4 edges. Sort the possibilities by the largest degree: 4, 3 or 2.'],
        explain: r`Largest degree 4 gives the star $K_{1,4}$; largest degree 2 gives the path $P_5$; largest degree 3 gives exactly one more tree, a vertex of degree 3 with one of its three branches extended by an extra vertex. So there are 3.`},

      {id: 'build-double-star', name: 'Build from degrees', type: 'build',
        prompt: r`Build a tree with degree sequence $3, 3, 1, 1, 1, 1$.`,
        graph: {square: true, ratio: 0.85, showDeg: true, vertices: ring(['a', 'b', 'c', 'd', 'e', 'f']), edges: []},
        alt: 'Six vertices a to f with degree labels: tap two vertices to join them',
        answer: [['a', 'b'], ['a', 'c'], ['a', 'f'], ['b', 'd'], ['b', 'e']],
        check(g, A) {
          const d = g.V.map(v => A.deg(g, v)).sort((x, y) => y - x).join(', ');
          if (d !== '3, 3, 1, 1, 1, 1') return `Your graph has degree sequence $${d}$. You need $3, 3, 1, 1, 1, 1$.`;
          if (A.components(g) > 1) return 'Your graph has the right degrees but is not connected, so it is not a tree.';
          return true;
        },
        hints: ['Which two vertices are not leaves? Must they be adjacent?', 'Join the two vertices of degree 3, then give each two leaves.'],
        explain: r`The two vertices of degree 3 must be adjacent: otherwise the path between them would pass through a vertex of degree at least 2, and there is none. Each of them then has two leaves. This is a double star, and up to isomorphism it is the only tree with this degree sequence.`},

      {id: 'two-leaves-proof', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order to prove Theorem 4.3. Two steps do not belong.',
        claim: r`**Theorem 4.3.** Every tree of order $n \ge 2$ has at least two leaves.`,
        steps: [
          {id: 's3', text: r`If $w$ is not on $P$, then $w, u, \dots, v$ is a path longer than $P$, which is impossible.`},
          {id: 'x1', text: r`Since $T$ is connected, every vertex has degree at least 1, so $T$ has at least two leaves.`},
          {id: 's1', text: r`Let $T$ be a tree of order $n \ge 2$, and let $P = u, \dots, v$ be a longest path in $T$. Since $T$ has an edge, $P$ has length at least 1, so $u \ne v$.`},
          {id: 's5', text: r`So $\deg u = 1$, and in the same way $\deg v = 1$. Since $u \ne v$, $T$ has at least two leaves.`},
          {id: 'x2', text: r`Let $P$ be any path in $T$. Its two ends are leaves of $T$.`},
          {id: 's4', text: r`If $w$ is on $P$, then the part of $P$ from $u$ to $w$, together with the edge $wu$, is a cycle, which is impossible in a tree.`},
          {id: 's2', text: r`Suppose $u$ has a neighbor $w$ other than the vertex that follows $u$ on $P$.`}
        ],
        answers: [['s1', 's2', 's3', 's4', 's5'], ['s1', 's2', 's4', 's3', 's5']],
        why: {
          x1: r`Having no isolated vertex says nothing about leaves: every vertex of a cycle has degree 2.`,
          x2: r`The ends of an arbitrary path need not be leaves; in a star, the path from a leaf to the center ends at the center. The argument needs a **longest** path.`
        },
        orderMsg: 'All the right steps are there, but not in a valid order. Choose the path, suppose an end has a second neighbor, rule out both cases, then conclude.',
        hints: ['Start from a longest path, and suppose one of its ends is not a leaf.', 'There are two cases for the extra neighbor $w$: on the path, or not.'],
        explain: r`The key choice is a **longest** path: an extra neighbor of an end would either extend the path or close a cycle. The two cases can be handled in either order.`},

      {id: 'flaw-induction', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **true**, but this argument is not a valid proof. Tap the first line that is wrong.`,
        claim: r`**Claim.** Every tree of order $n$ has size $n - 1$.`,
        options: [
          r`We use induction on $n$. A tree of order 1 has no edges, so the claim holds for $n = 1$.`,
          r`Assume that every tree of order $n - 1$ has size $n - 2$, and let $T$ be a tree of order $n \ge 2$.`,
          r`Let $v$ be any vertex of $T$. Then $T - v$ is a tree of order $n - 1$.`,
          r`By the induction hypothesis, $T - v$ has size $n - 2$.`,
          r`$T$ has one more edge than $T - v$, so $T$ has size $n - 1$.`
        ],
        answer: 2,
        why: {
          0: 'This is a correct base case.',
          1: 'This is a correct induction hypothesis.',
          3: 'This would follow if the previous line were right. Look earlier.',
          4: r`This is wrong too unless $v$ has degree 1, but the first error comes earlier.`
        },
        hints: [r`Try the argument on a star $K_{1,3}$ with $v$ its center.`],
        explain: r`$T - v$ need not be a tree: deleting the center of a star leaves isolated vertices, so $T - v$ is disconnected. The repair is to choose $v$ to be a **leaf**, which exists by Theorem 4.3. Then $T - v$ is connected and acyclic, and deleting $v$ removes exactly one edge.`},

      {id: 'one-cycle', name: 'Choose the reason', type: 'choice',
        prompt: r`Let $T$ be a tree and let $u, v$ be nonadjacent vertices of $T$. Why does $T + uv$ contain **exactly one** cycle?`,
        options: [
          r`By Theorem 4.2, $T$ has exactly one $u$–$v$ path $P$. Every cycle of $T + uv$ must use the new edge $uv$, since $T$ has none, and such a cycle consists of $uv$ and a $u$–$v$ path in $T$, which must be $P$.`,
          r`$T + uv$ has $n$ vertices and $n$ edges, and every graph with as many edges as vertices has exactly one cycle.`,
          r`Adding an edge to any graph creates exactly one new cycle.`,
          r`$T$ has no cycles, and one new edge can add at most one cycle.`
        ],
        answer: 0,
        why: {
          1: r`False in general: $K_4$ minus an edge, together with an isolated vertex, has 5 vertices, 5 edges and three cycles.`,
          2: 'Adding an edge between two components creates no cycle, and adding an edge to a graph that already has cycles can create several new ones.',
          3: 'This is the claim to be proved, not a reason for it.'
        },
        hints: ['A cycle through the new edge $uv$ is made of $uv$ and a $u$–$v$ path. How many $u$–$v$ paths does a tree have?'],
        explain: r`A cycle of $T + uv$ must contain $uv$, and removing $uv$ from it leaves a $u$–$v$ path in $T$. By Theorem 4.2 there is exactly one such path, so there is exactly one cycle.`},

      {id: 'count-leaves', name: 'Counting leaves', type: 'number',
        prompt: 'A tree has four vertices of degree 3, two vertices of degree 2, and every other vertex is a leaf. How many leaves does it have?',
        answer: 6,
        wrong: {
          4: r`Check your equation: with $\ell$ leaves the order is $6 + \ell$ and the size is $5 + \ell$.`,
          0: 'Every nontrivial tree has at least two leaves (Theorem 4.3).'
        },
        hints: [r`Let $\ell$ be the number of leaves. Write the order $n$ and the size $n - 1$ in terms of $\ell$.`, r`The degrees add up to twice the size: $4 \cdot 3 + 2 \cdot 2 + \ell = 2(n - 1)$.`],
        explain: r`With $\ell$ leaves, the order is $n = 6 + \ell$ and the size is $n - 1 = 5 + \ell$. The degrees add up to twice the size: $12 + 4 + \ell = 2(5 + \ell)$, so $16 + \ell = 10 + 2\ell$ and $\ell = 6$.`}
    ]
  });
}

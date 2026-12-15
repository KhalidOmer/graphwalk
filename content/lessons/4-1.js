/* Lesson 4.1 Bridges (Chartrand & Zhang, Section 4.1).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const ring = (ids, rad = 0.5, start = -90, label) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    const v = {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
    if (label !== undefined) v.label = label;
    return v;
  });
  const cyc = ids => ids.map((a, i) => [a, ids[(i + 1) % ids.length]]);

  // Idea 2: two triangles joined by an edge, with a pendant edge. Bridges highlighted.
  const IDEA1 = {ratio: 0.42, vertices: [
    {id: 'a', x: 0, y: 0.05}, {id: 'b', x: 0, y: 0.95}, {id: 'c', x: 0.27, y: 0.5}, {id: 'd', x: 0.55, y: 0.5},
    {id: 'e', x: 0.8, y: 0.05}, {id: 'f', x: 0.8, y: 0.95}, {id: 'g', x: 1, y: 0.95}],
    edges: ['ab', 'bc', 'ac', 'cd', 'de', 'df', 'ef', 'fg'], highlight: ['cd', 'fg']};

  // Idea 4: small examples, bridges highlighted.
  const dots = ids => ring(ids, 0.5, -90, '');
  const p4 = {square: true, ratio: 1, vertices: [{id: '1', x: 0, y: 0.5, label: ''}, {id: '2', x: 1 / 3, y: 0.5, label: ''}, {id: '3', x: 2 / 3, y: 0.5, label: ''}, {id: '4', x: 1, y: 0.5, label: ''}],
    edges: ['12', '23', '34'], highlight: ['12', '23', '34']};
  const c5 = {square: true, ratio: 1, vertices: dots(['1', '2', '3', '4', '5']), edges: cyc(['1', '2', '3', '4', '5'])};
  const k4 = {square: true, ratio: 1, vertices: dots(['1', '2', '3', '4']).map((v, i) => ({...v, x: [0.5, 1, 0.5, 0][i], y: [0, 0.5, 1, 0.5][i]})), edges: ['12', '13', '14', '23', '24', '34']};
  const star = {square: true, ratio: 1, vertices: [{id: 'c', x: 0.5, y: 0.62, label: ''}, {id: 'x', x: 0.5, y: 0, label: ''}, {id: 'y', x: 0.02, y: 0.95, label: ''}, {id: 'z', x: 0.98, y: 0.95, label: ''}],
    edges: ['cx', 'cy', 'cz'], highlight: ['cx', 'cy', 'cz']};

  // Exercise 1: a square with a diagonal, a triangle, and four bridges (bj, ce, gh, hi).
  const EX1 = {ratio: 0.5, vertices: [
    {id: 'a', x: 0.02, y: 0.25}, {id: 'b', x: 0.24, y: 0.25}, {id: 'c', x: 0.24, y: 0.9}, {id: 'd', x: 0.02, y: 0.9},
    {id: 'j', x: 0.44, y: 0.02}, {id: 'e', x: 0.46, y: 0.9}, {id: 'f', x: 0.6, y: 0.4}, {id: 'g', x: 0.74, y: 0.9},
    {id: 'h', x: 0.9, y: 0.55}, {id: 'i', x: 0.98, y: 0.1}],
    edges: ['ab', 'bc', 'cd', 'ad', 'ac', 'bj', 'ce', 'ef', 'fg', 'eg', 'gh', 'hi']};

  // Exercise 6: two triangles joined by a path through g, with a pendant vertex h. Bridges ha, cg, gd.
  const EX6 = {ratio: 0.45, vertices: [
    {id: 'h', x: 0, y: 0.5}, {id: 'a', x: 0.16, y: 0.5}, {id: 'b', x: 0.33, y: 0.08}, {id: 'c', x: 0.33, y: 0.92},
    {id: 'g', x: 0.5, y: 0.92}, {id: 'd', x: 0.67, y: 0.92}, {id: 'e', x: 0.67, y: 0.08}, {id: 'f', x: 0.84, y: 0.5}],
    edges: ['ha', 'ab', 'ac', 'bc', 'cg', 'gd', 'de', 'df', 'ef']};
  const nEX6 = EX6.edges.length;

  // Idea 1: a block of streets on each side of a river, joined by the bridge de.
  const TOWN = {ratio: 0.45, vertices: [
    {id: 'a', x: 0.04, y: 0.5, label: '', who: 'Home'}, {id: 'b', x: 0.2, y: 0.02, label: ''}, {id: 'c', x: 0.2, y: 0.98, label: ''}, {id: 'd', x: 0.36, y: 0.5, label: ''},
    {id: 'e', x: 0.64, y: 0.5, label: ''}, {id: 'f', x: 0.8, y: 0.02, label: ''}, {id: 'g', x: 0.96, y: 0.65, label: '', who: 'School'}
  ], edges: ['ab', 'ac', 'bd', 'cd', 'de', 'ef', 'eg', 'fg']};

  GW.addLesson({
    id: '4-1',
    sec: '4.1',
    title: 'Bridges',

    ideas: [
      {title: 'One bridge over the river',
        body: r`
          Walid lives on one side of a river, and the school is on the other side. The circles are street corners, and the lines are streets. The line in the middle is the only bridge over the river.`,
        figures: [{graph: TOWN, walker: {at: 'a', path: ['b', 'd', 'e', 'g']}, alt: 'Four street corners around a block on the left, one of them Home, and three around a block on the right, one of them School. One line, the bridge, joins the two sides. The walker goes from Home over the bridge to School.'}],
        after: r`
          Suppose one of the streets on either side is closed for repairs. Then there is always a way around. But if the bridge is closed, there is none: every way to school uses it.

          Graph theory has borrowed the word. In this lesson you will find the bridges of a graph, even when there is no river in sight.`},

      {title: 'Bridges',
        body: r`
          For an edge $e$ of a graph $G$, the graph $G - e$ is obtained by deleting $e$ and keeping every vertex. An edge $e$ is a **bridge** of $G$ if $G - e$ has more components than $G$. For a connected graph, this means that $G - e$ is disconnected.

          In the graph below, the highlighted edges $cd$ and $fg$ are the bridges. No other edge is a bridge.`,
        figures: [{graph: IDEA1, caption: 'The bridges are highlighted', alt: 'Two triangles abc and def joined by the edge cd, with a pendant edge fg'}],
        after: r`Deleting a single edge splits at most one component into two pieces. So if $e$ is a bridge, then $G - e$ has **exactly one** more component than $G$.`},

      {title: 'Bridges and cycles',
        body: r`
          **Theorem 4.1.** An edge $e$ of a graph $G$ is a bridge if and only if $e$ lies on no cycle of $G$.

          One direction: if $e = uv$ lies on a cycle $C$, then the rest of $C$ is a $u$–$v$ path that avoids $e$. Any walk that uses $e$ can take this path instead, so deleting $e$ disconnects nothing, and $e$ is not a bridge. You will put the proof of the other direction in order in the practice.`},

      {title: 'Examples',
        body: r`
          Every edge of a path is a bridge, and so is every edge of a star. No edge of a cycle is a bridge, and for $n \ge 3$ no edge of $K_n$ is one, since every edge lies on a triangle. Bridges are highlighted below.`,
        figures: [
          {graph: p4, caption: r`$P_4$: 3 bridges`, small: true, alt: 'Path of order 4, every edge highlighted'},
          {graph: star, caption: r`$K_{1,3}$: 3 bridges`, small: true, alt: 'Star with three edges, every edge highlighted'},
          {graph: c5, caption: r`$C_5$: none`, small: true, alt: 'Five-cycle, no edge highlighted'},
          {graph: k4, caption: r`$K_4$: none`, small: true, alt: 'Complete graph of order 4, no edge highlighted'}
        ]}
    ],

    exercises: [
      {id: 'tap-bridges', name: 'Find the bridges', type: 'pick', pick: 'edges',
        prompt: r`Tap every bridge of this graph.`,
        graph: EX1, alt: 'A graph on ten vertices a to j: tap the edges',
        answer: ['bj', 'ce', 'gh', 'hi'],
        extra: '{item} lies on a cycle, so it is not a bridge: deleting it leaves the graph connected.',
        missing: 'You have not found all the bridges yet. Check every edge: does it lie on a cycle?',
        hints: ['By Theorem 4.1, an edge is a bridge exactly when it lies on no cycle.', 'The square with its diagonal and the triangle $efg$ contain cycles through each of their edges. What about the edges outside them?'],
        explain: r`The bridges are $bj$, $ce$, $gh$ and $hi$. Every edge of the square $abcd$ with diagonal $ac$, and every edge of the triangle $efg$, lies on a cycle, so none of them is a bridge.`},

      {id: 'no-bridges', name: 'Bridgeless graphs', type: 'multi',
        prompt: 'Which of these graphs have **no** bridges?',
        options: [r`$P_5$`, r`$C_5$`, r`$K_4$`, r`$K_{1,3}$`, r`$K_2$`, r`$C_5$ with one extra vertex joined to one vertex of the cycle`],
        answer: [1, 2],
        why: {
          0: 'Every edge of a path is a bridge: a path contains no cycle.',
          3: 'Every edge of a star is a bridge: deleting it isolates a leaf.',
          4: r`$K_2$ has one edge, and deleting it leaves two isolated vertices. So that edge is a bridge.`,
          5: 'The new edge to the extra vertex lies on no cycle, so it is a bridge.'
        },
        missing: 'Another graph in the list has no bridges either.',
        hints: ['Use Theorem 4.1: a graph has no bridges exactly when every edge lies on a cycle.'],
        explain: r`In $C_5$ and in $K_4$ every edge lies on a cycle, so neither has a bridge. Each of the other graphs has an edge on no cycle.`},

      {id: 'why-not-bridge', name: 'Choose the reason', type: 'choice',
        prompt: r`Why is an edge $e = uv$ that lies on a cycle of $G$ never a bridge?`,
        options: [
          r`$G$ is connected, so $G - e$ is connected too.`,
          r`The rest of the cycle is a $u$–$v$ path in $G - e$. Any walk in $G$ that uses $e$ can use this path instead, so $G - e$ has the same components as $G$.`,
          r`Both ends of $e$ have degree at least 2, so neither becomes isolated when $e$ is deleted.`,
          r`A cycle has at least three edges, so deleting one of them still leaves at least two.`
        ],
        answer: 1,
        why: {
          0: 'Deleting an edge can disconnect a connected graph: that is exactly what a bridge does. (Also, $G$ need not be connected.)',
          2: r`Having no isolated vertex does not make a graph connected. In two triangles joined by an edge, the joining edge has two ends of degree 3, yet it is a bridge.`,
          3: r`Counting the edges left on the cycle says nothing about the components of $G - e$.`
        },
        hints: ['What does a bridge do to the components of $G$? Which option talks about the components of $G - e$?'],
        explain: r`Deleting $e$ could only separate $u$ from $v$, and the rest of the cycle still joins them. So every pair of vertices joined by a walk in $G$ is still joined by a walk in $G - e$.`},

      {id: 'order-bridge', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order to prove this direction of Theorem 4.1. Two steps do not belong.',
        claim: r`**Theorem.** If an edge $e = uv$ of $G$ lies on no cycle of $G$, then $e$ is a bridge of $G$.`,
        steps: [
          {id: 's3', text: r`So $G - e$ contains a $u$–$v$ path $P$. Its length is at least 2, because the only edge joining $u$ and $v$ is $e$.`},
          {id: 'x1', text: r`We prove the converse: if $e$ lies on a cycle, then $e$ is not a bridge.`},
          {id: 's1', text: r`We prove the contrapositive: if $e$ is not a bridge, then $e$ lies on a cycle.`},
          {id: 's4', text: r`Adding $e$ to $P$ gives a cycle of $G$ that contains $e$. This proves the contrapositive.`},
          {id: 'x2', text: r`Then $G - e$ is connected, so $G$ contains a cycle.`},
          {id: 's2', text: r`Suppose $e$ is not a bridge. If $u$ and $v$ were in different components of $G - e$, then $G - e$ would have one more component than $G$. So $u$ and $v$ are in the same component of $G - e$.`}
        ],
        answers: [['s1', 's2', 's3', 's4']],
        why: {
          x1: 'That is the converse, the other direction of Theorem 4.1. Proving it does not prove this statement. The contrapositive is the one that is equivalent.',
          x2: r`$G - e$ need not be connected ($G$ itself may be disconnected), and a cycle somewhere in $G$ need not contain $e$.`
        },
        orderMsg: 'All the right steps are there, but not in a valid order. State what you will prove, assume $e$ is not a bridge, find the path, then close the cycle.',
        hints: ['Prove the contrapositive: assume $e$ is not a bridge and find a cycle through $e$.', 'One wrong step proves the converse instead of the contrapositive.'],
        explain: r`If $e = uv$ is not a bridge, then $u$ and $v$ are still joined in $G - e$, by a path $P$ of length at least 2. Then $P$ and $e$ together form a cycle through $e$. Note that a statement and its contrapositive are equivalent, but a statement and its converse are not.`},

      {id: 'build-bridge', name: 'Counterexample', type: 'build',
        prompt: r`**Claim (false).** Every bridge has an end of degree 1.

          Build a connected graph on these six vertices that shows the claim is false: it must have a bridge whose two ends both have degree at least 2.`,
        graph: {square: true, ratio: 0.85, showDeg: true, vertices: ring(['a', 'b', 'c', 'd', 'e', 'f']), edges: []},
        alt: 'Six vertices a to f with degree labels: tap two vertices to join them',
        answer: [['a', 'b'], ['b', 'c'], ['a', 'c'], ['d', 'e'], ['e', 'f'], ['d', 'f'], ['c', 'd']],
        check(g, A) {
          if (A.components(g) > 1) return 'Your graph is not connected. All six vertices belong to the graph, so each must be joined to the rest.';
          const B = A.bridges(g);
          if (!B.length) return 'Your graph has no bridges at all: every edge lies on a cycle.';
          const good = B.find(k => k.split('|').every(v => A.deg(g, v) >= 2));
          if (!good) return `Every bridge of your graph has an end of degree 1, so it agrees with the claim. You need a bridge with both ends of degree at least 2.`;
          return true;
        },
        hints: ['A bridge lies on no cycle. Can a bridge sit between two parts of the graph that both have more than one vertex?', 'Even a path works if you look at its middle edges.'],
        explain: r`Two triangles joined by one edge work: the joining edge is a bridge, and both its ends have degree 3. Even the path $a, b, c, d, e, f$ works: its edge $cd$ is a bridge with both ends of degree 2. One counterexample is enough to show that a claim about every bridge is false.`},

      {id: 'remove-bridges', name: 'One edge to remove all bridges', type: 'build',
        prompt: r`This graph has three bridges: $ah$, $cg$ and $dg$. Add **one** edge so that the graph has no bridges.`,
        graph: {...EX6, showDeg: false}, alt: 'Two triangles abc and def joined through g, with a pendant vertex h at a: tap two vertices to add an edge',
        answer: [['h', 'e']],
        check(g, A) {
          const added = g.E.length - nEX6;
          if (added !== 1) return `Add exactly one edge. You have added ${added}.`;
          const B = A.bridges(g);
          if (B.length) return `${B.map(k => '$' + GW.edgeLabel(k) + '$').join(', ')} ${B.length === 1 ? 'is' : 'are'} still ${B.length === 1 ? 'a bridge' : 'bridges'}: ${B.length === 1 ? 'it lies' : 'they lie'} on no cycle. The new edge removes exactly the bridges on the cycle it creates.`;
          return true;
        },
        hints: ['A new edge $xy$ creates cycles; the bridges that lie on those cycles stop being bridges.', 'You need one cycle through all three bridges. It must pass through the pendant vertex $h$.'],
        explain: r`Joining $h$ to $d$, $e$ or $f$ works. For example, with $he$ the cycle $h, a, c, g, d, e, h$ passes through all three bridges. Joining $h$ to $g$ is not enough: $dg$ stays a bridge.`}
    ]
  });
}

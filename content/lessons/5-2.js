/* Lesson 5.2 Blocks (Chartrand & Zhang, Section 5.2).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const ring = (ids, rad = 0.5, start = -90) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    return {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
  });

  // Idea 1: four blocks, each in its own color: triangle abc, square cdef, bridge fg, triangle ghi.
  const IDEA1 = {ratio: 0.45, vertices: [
    {id: 'a', x: 0, y: 0.1}, {id: 'b', x: 0, y: 0.9}, {id: 'c', x: 0.2, y: 0.5}, {id: 'd', x: 0.4, y: 0.1},
    {id: 'e', x: 0.6, y: 0.5}, {id: 'f', x: 0.4, y: 0.9}, {id: 'g', x: 0.68, y: 0.9}, {id: 'h', x: 0.95, y: 0.6}, {id: 'i', x: 1, y: 0.95}],
    edges: ['ab', 'ac', 'bc', 'cd', 'de', 'ef', 'cf', 'fg', 'gh', 'hi', 'gi'],
    edgeClass: {ab: 1, ac: 1, bc: 1, cd: 2, de: 2, ef: 2, cf: 2, fg: 3, gh: 4, hi: 4, gi: 4}};

  // Exercise 1: a chain of blocks: triangle abc, bridge cd, square defg, bridge fh, triangle hij, pendant edge jk.
  const EX1 = {ratio: 0.42, vertices: [
    {id: 'a', x: 0, y: 0.1}, {id: 'b', x: 0, y: 0.9}, {id: 'c', x: 0.13, y: 0.5}, {id: 'd', x: 0.3, y: 0.5},
    {id: 'e', x: 0.42, y: 0.05}, {id: 'f', x: 0.54, y: 0.5}, {id: 'g', x: 0.42, y: 0.95}, {id: 'h', x: 0.7, y: 0.5},
    {id: 'i', x: 0.82, y: 0.05}, {id: 'j', x: 0.82, y: 0.95}, {id: 'k', x: 1, y: 0.95}],
    edges: ['ab', 'ac', 'bc', 'cd', 'de', 'ef', 'fg', 'dg', 'fh', 'hi', 'ij', 'hj', 'jk']};

  // Exercise 2: K4 on a, b, c, d; a 4-cycle c, e, f, g; a bridge gh; a 4-cycle with a chord on h, i, j, k.
  const EX2 = {ratio: 0.6, vertices: [
    {id: 'a', x: 0, y: 0.05}, {id: 'b', x: 0, y: 0.95}, {id: 'd', x: 0.12, y: 0.5}, {id: 'c', x: 0.3, y: 0.5},
    {id: 'e', x: 0.45, y: 0.05}, {id: 'f', x: 0.6, y: 0.5}, {id: 'g', x: 0.45, y: 0.95},
    {id: 'h', x: 0.7, y: 0.95}, {id: 'i', x: 0.85, y: 0.6}, {id: 'j', x: 1, y: 0.95}, {id: 'k', x: 0.85, y: 0.15}],
    edges: ['ab', 'ac', 'ad', 'bc', 'bd', 'cd', 'ce', 'ef', 'fg', 'cg', 'gh', 'hi', 'ij', 'hk', 'jk', 'ik']};
  const k4 = ['ab', 'ac', 'ad', 'bc', 'bd', 'cd'];

  GW.addLesson({
    id: '5-2',
    sec: '5.2',
    title: 'Blocks',

    ideas: [
      {title: 'Blocks',
        body: r`
          A nontrivial connected graph with no cut-vertex is **nonseparable**. For example, $K_2$, every cycle, and every complete graph are nonseparable.

          A **block** of a graph $G$ is a maximal nonseparable subgraph of $G$: it is nonseparable, and it is not contained in any larger nonseparable subgraph. The graph below has four blocks, each drawn in its own color: two triangles, a 4-cycle, and the bridge $fg$.`,
        figures: [{graph: IDEA1, caption: 'Four blocks, each in its own color', alt: 'Triangle abc, square cdef, bridge fg and triangle ghi'}],
        after: r`Every bridge, together with its two ends, is a block on its own.`},

      {title: 'Nonseparable means cycles everywhere',
        body: r`
          **Theorem.** A graph $G$ of order at least 3 is nonseparable if and only if every two vertices of $G$ lie on a common cycle.

          One direction follows from Theorem 5.3: if $v$ were a cut-vertex, take $u$ and $w$ in different components of $G - v$. Every $u$–$w$ path passes through $v$, but a cycle through $u$ and $w$ would contain two $u$–$w$ paths that share only $u$ and $w$, so one of them avoids $v$. The other direction is harder; it follows from Menger's theorem in Section 5.4.`},

      {title: 'How blocks fit together',
        body: r`
          The blocks of a graph fit together like a tree:

          - every edge lies in exactly one block;
          - two different blocks share at most one vertex, and a shared vertex is a cut-vertex;
          - the cut-vertices are exactly the vertices that lie in more than one block.

          A block that contains exactly one cut-vertex is an **end-block**. Every connected graph with a cut-vertex has at least two end-blocks, just as every nontrivial tree has at least two leaves. In the graph of the first card, the end-blocks are the triangles $abc$ and $ghi$.`}
    ],

    exercises: [
      {id: 'count-blocks', name: 'Count the blocks', type: 'number',
        prompt: 'How many blocks does this graph have?',
        figures: [{graph: EX1, caption: 'A connected graph', alt: 'A chain: triangle abc, edge cd, square defg, edge fh, triangle hij, pendant edge jk'}],
        answer: 6,
        wrong: {
          3: 'Do not forget the bridges: each bridge with its ends is a block too.',
          5: 'Count again, and remember that the pendant edge $jk$ is a bridge.',
          4: 'Each bridge with its ends is a block. How many bridges are there?'
        },
        hints: ['Each cycle-shaped piece is one block, and so is each bridge.', 'There are three bridges.'],
        explain: r`The blocks are the triangle $abc$, the bridge $cd$, the 4-cycle $defg$, the bridge $fh$, the triangle $hij$, and the bridge $jk$: six blocks.`},

      {id: 'largest-block', name: 'The largest block', type: 'pick', pick: 'edges',
        prompt: 'Tap the edges of the block with the **most** edges.',
        graph: EX2, alt: 'A graph on eleven vertices a to k: tap the edges',
        answer: k4,
        extra: '{item} is not in the block with the most edges.',
        missing: 'Some edges of that block are still missing.',
        hints: ['Find the cut-vertices first: they separate the blocks.', 'The cut-vertices are $c$, $g$ and $h$.'],
        explain: r`The blocks are $K_4$ on $a, b, c, d$ (6 edges), the 4-cycle $c, e, f, g$ (4 edges), the bridge $gh$, and the 4-cycle $h, i, j, k$ with the chord $ik$ (5 edges). The largest is the $K_4$.`},

      {id: 'nonseparable', name: 'Which are nonseparable?', type: 'multi',
        prompt: 'Which of these graphs are nonseparable?',
        options: [r`$K_2$`, r`$C_5$`, r`$K_{1,3}$`, r`$K_4$`, 'Two triangles sharing a vertex', 'The Petersen graph'],
        answer: [0, 1, 3, 5],
        why: {
          2: r`The center of $K_{1,3}$ is a cut-vertex.`,
          4: 'The shared vertex is a cut-vertex.'
        },
        missing: 'At least one more graph has no cut-vertex.',
        hints: ['A nonseparable graph is connected, nontrivial, and has no cut-vertex. $K_2$ counts.'],
        explain: r`$K_2$, $C_5$, $K_4$ and the Petersen graph have no cut-vertex. (In the Petersen graph, deleting any one vertex leaves a connected graph.) $K_{1,3}$ and two triangles sharing a vertex each have a cut-vertex.`},

      {id: 'blocks-share', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order to prove this statement. Two steps do not belong.',
        claim: r`**Claim.** Two different blocks $B_1$ and $B_2$ of a graph have at most one vertex in common.`,
        steps: [
          {id: 's3', text: r`Delete any vertex $x$ of $H$. Since $B_1$ and $B_2$ have no cut-vertices, $B_1 - x$ and $B_2 - x$ are connected, and they still share $u$ or $w$. So $H - x$ is connected.`},
          {id: 'x1', text: r`$B_1$ and $B_2$ have no cut-vertices, so they cannot share any vertex.`},
          {id: 's1', text: r`Suppose, for a contradiction, that $B_1$ and $B_2$ share two vertices $u$ and $w$, and let $H$ be the union of $B_1$ and $B_2$.`},
          {id: 's4', text: r`So $H$ is nonseparable. Since $B_1 \ne B_2$ and both are maximal, neither contains the other, so $H$ is a nonseparable subgraph larger than $B_1$. This contradicts the maximality of $B_1$.`},
          {id: 'x2', text: r`$H - x$ is connected because $H$ is connected.`},
          {id: 's2', text: r`$H$ is connected, since $B_1$ and $B_2$ are connected and share a vertex.`}
        ],
        answers: [['s1', 's2', 's3', 's4']],
        why: {
          x1: 'Blocks can share a vertex: two triangles sharing a vertex are two blocks with a common vertex. The claim is only that they share at most one.',
          x2: 'A connected graph can become disconnected when a vertex is deleted; that is exactly what a cut-vertex does.'
        },
        orderMsg: 'All the right steps are there, but not in a valid order. Assume two shared vertices, show the union is connected, then nonseparable, then contradict maximality.',
        hints: ['Suppose they share two vertices, and show that their union has no cut-vertex.'],
        explain: r`Two shared vertices are what make the union robust: deleting one vertex leaves the other shared vertex holding $B_1 - x$ and $B_2 - x$ together. With only one shared vertex, that vertex would be a cut-vertex of the union.`},

      {id: 'all-triangles', name: 'Triangles only', type: 'build',
        prompt: 'Build a connected graph on these seven vertices in which **every block is a triangle**.',
        graph: {square: true, ratio: 0.85, showDeg: true, vertices: ring(['a', 'b', 'c', 'd', 'e', 'f', 'g']), edges: []},
        alt: 'Seven vertices a to g with degree labels: tap two vertices to join them',
        answer: [['a', 'b'], ['b', 'c'], ['a', 'c'], ['c', 'd'], ['d', 'e'], ['c', 'e'], ['e', 'f'], ['f', 'g'], ['e', 'g']],
        check(g, A) {
          if (A.components(g) > 1) return 'Your graph is not connected. All seven vertices belong to the graph.';
          const bad = A.blocks(g).find(b => b.length !== 3 || new Set(b.flatMap(k => k.split('|'))).size !== 3);
          if (bad) return `One block of your graph has the edges ${bad.map(k => '$' + GW.edgeLabel(k) + '$').join(', ')}: it is not a triangle.`;
          return true;
        },
        hints: ['Triangles may share vertices, but not edges. Each new triangle can add two new vertices.', 'Seven vertices: start with one triangle, then attach two more.'],
        explain: r`For example, a chain of three triangles $abc$, $cde$, $efg$, or three triangles sharing one vertex (the friendship graph). Each triangle after the first adds two new vertices, so seven vertices always need exactly three triangles.`},

      {id: 'flaw-two-blocks', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** Every cut-vertex of a connected graph lies in exactly two blocks.`,
        options: [
          r`Let $v$ be a cut-vertex of a connected graph $G$.`,
          r`Then $G - v$ is disconnected.`,
          r`So $G - v$ has exactly two components.`,
          r`Each of these components, together with $v$, contains exactly one block through $v$.`,
          r`So $v$ lies in exactly two blocks.`
        ],
        answer: 2,
        why: {
          0: 'This only sets up notation.',
          1: 'This is the definition of a cut-vertex of a connected graph.',
          3: 'This needs care too, but the first error comes earlier.',
          4: 'This would follow from the lines before. Look earlier.'
        },
        hints: [r`Try the center of the star $K_{1,3}$.`],
        explain: r`$G - v$ can have more than two components. Deleting the center of $K_{1,3}$ leaves three, and the center lies in three blocks (the three edges). What is true: a cut-vertex lies in **at least** two blocks.`}
    ]
  });
}

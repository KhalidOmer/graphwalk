/* Lesson 10.2 Vertex Coloring (Chartrand & Zhang, Section 10.2).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const ring = (ids, rad = 0.5, start = -90, label) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    const v = {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
    if (label !== undefined) v.label = label;
    return v;
  });
  const at = (pos, label) => Object.entries(pos).map(([id, [x, y]]) => { const v = {id, x, y}; if (label !== undefined) v.label = label; return v; });

  // Idea 1: C_5 needs 3 colors.
  const C5 = {square: true, ratio: 0.8, colorNums: true, vertices: ring(['1', '2', '3', '4', '5'], 0.5, -90, ''), edges: ['1-2', '2-3', '3-4', '4-5', '1-5'], colors: {1: 1, 2: 2, 3: 1, 4: 2, 5: 3}};
  const C6 = {square: true, ratio: 0.8, colorNums: true, vertices: ring(['1', '2', '3', '4', '5', '6'], 0.5, -90, ''), edges: ['1-2', '2-3', '3-4', '4-5', '5-6', '1-6'], colors: {1: 1, 2: 2, 3: 1, 4: 2, 5: 1, 6: 2}};
  // Idea 2: the Grötzsch graph: triangle-free with chromatic number 4.
  const GROT = (() => {
    const V = ring([0, 1, 2, 3, 4].map(i => 'o' + i), 0.5, -90, '').concat(ring([0, 1, 2, 3, 4].map(i => 'i' + i), 0.27, -90, ''), [{id: 'c', x: 0.5, y: 0.5, label: ''}]);
    const E = [];
    for (let i = 0; i < 5; i++) E.push(['o' + i, 'o' + (i + 1) % 5], ['i' + i, 'o' + (i + 1) % 5], ['i' + i, 'o' + (i + 4) % 5], ['i' + i, 'c']);
    return {square: true, ratio: 1, dots: true, vertices: V, edges: E};
  })();

  // Exercise 1: the Petersen graph, unlabelled.
  const PET = {square: true, ratio: 1, vertices: ring(['a', 'b', 'c', 'd', 'e'], 0.5, -90, '').concat(ring(['f', 'g', 'h', 'i', 'j'], 0.25, -90, '')),
    edges: ['ab', 'bc', 'cd', 'de', 'ae', 'af', 'bg', 'ch', 'di', 'ej', 'fh', 'hj', 'gj', 'gi', 'fi']};
  // Exercise 2: the crown graph (K_{4,4} minus a perfect matching), with a bad order for the greedy algorithm.
  const CROWN = {ratio: 0.45, vertices: at({u_1: [0, 0], u_2: [1 / 3, 0], u_3: [2 / 3, 0], u_4: [1, 0], w_1: [0, 1], w_2: [1 / 3, 1], w_3: [2 / 3, 1], w_4: [1, 1]}),
    edges: [1, 2, 3, 4].flatMap(i => [1, 2, 3, 4].filter(j => j !== i).map(j => `u_${i}-w_${j}`))};
  // Exercise 3: the Moser spindle: no K_4, but chromatic number 4.
  const MOSER = {square: true, ratio: 0.9, vertices: at({a: [0.5, 1], b: [0.08, 0.62], c: [0.34, 0.5], d: [0.2, 0], e: [0.66, 0.5], f: [0.92, 0.62], g: [0.8, 0]}),
    edges: ['ab', 'ac', 'bc', 'bd', 'cd', 'ae', 'af', 'ef', 'eg', 'fg', 'dg']};
  // Exercise 6: exam scheduling. Two courses conflict when a student takes both.
  const EXAMS = {ratio: 0.6, vertices: at({A: [0.5, 0], B: [1, 0.35], C: [0.82, 1], D: [0.18, 1], E: [0, 0.35], F: [0.68, 0.62], G: [0.36, 0.45]}),
    edges: ['A-B', 'B-C', 'C-D', 'D-E', 'A-E', 'A-F', 'C-F', 'B-G', 'E-G', 'F-G']};

  GW.addLesson({
    id: '10-2',
    sec: '10.2',
    title: 'Vertex Coloring',

    ideas: [
      {title: 'The chromatic number',
        body: r`
          The **chromatic number** $\chi(G)$ is the smallest $k$ for which $G$ is $k$-colorable. In a coloring, the vertices of one color form an **independent set** (no two are adjacent): the **color classes**.

          - $\chi(K_n) = n$, since every two vertices are adjacent.
          - $\chi(C_n) = 2$ if $n$ is even and $3$ if $n$ is odd.
          - $\chi(G) \le 2$ exactly when $G$ is bipartite, that is, when $G$ has no odd cycle.`,
        figures: [
          {graph: C6, caption: r`$\chi(C_6) = 2$`, alt: 'A 6-cycle colored 1, 2, 1, 2, 1, 2'},
          {graph: C5, caption: r`$\chi(C_5) = 3$`, alt: 'A 5-cycle colored 1, 2, 1, 2, 3'}
        ]},

      {title: 'Lower bounds',
        body: r`
          The **clique number** $\omega(G)$ is the order of a largest complete subgraph, and the **independence number** $\alpha(G)$ is the size of a largest independent set. For a graph of order $n$:
          $$\chi(G) \ge \omega(G) \qquad\text{and}\qquad \chi(G) \ge \frac{n}{\alpha(G)}.$$
          The first holds because a clique needs all different colors; the second because each color class has at most $\alpha(G)$ vertices.

          The chromatic number can be much larger than the clique number. $C_5$ has $\omega = 2$ and $\chi = 3$. The Grötzsch graph below has no triangles, so $\omega = 2$, yet $\chi = 4$; and for every $k$ there are graphs without triangles whose chromatic number is $k$.`,
        figures: [{graph: GROT, caption: r`The Grötzsch graph: no triangles, $\chi = 4$`, alt: 'The Groetzsch graph: an outer 5-cycle, five inner vertices each joined to two outer vertices, and a center joined to the five inner vertices'}]},

      {title: 'Upper bounds',
        body: r`
          The **greedy coloring**: list the vertices in some order and give each one the smallest color not already used by its neighbors. A vertex has at most $\Delta(G)$ neighbors, so it never needs a color beyond $\Delta(G) + 1$:
          $$\chi(G) \le \Delta(G) + 1.$$
          The order matters: a bad order can use many more colors than necessary.

          **Brooks' Theorem.** If $G$ is a connected graph that is neither a complete graph nor an odd cycle, then $\chi(G) \le \Delta(G)$.`},

      {title: 'Scheduling',
        body: r`
          Colorings solve scheduling problems. Make each exam a vertex, and join two exams when some student must take both. A coloring assigns time slots so that no student has two exams at once, and $\chi(G)$ is the smallest number of time slots.

          The same idea assigns frequencies to radio transmitters, registers to variables in a program, and platforms to trains.`}
    ],

    exercises: [
      {id: 'color-petersen', name: 'Three colors for Petersen', type: 'color', colors: 3,
        prompt: 'Color the Petersen graph with 3 colors.',
        graph: PET, alt: 'The Petersen graph with an outer 5-cycle, an inner five-pointed star and five spokes: tap a vertex to color it',
        answer: {a: 1, b: 2, c: 1, d: 2, e: 3, f: 2, g: 1, h: 3, i: 3, j: 2},
        hints: ['The outer 5-cycle needs 3 colors. Color it first.', 'Each inner vertex has one outer neighbor and two inner ones; choose a color different from all three.'],
        explain: r`One coloring: outer $1, 2, 1, 2, 3$, inner (below them) $2, 1, 3, 3, 2$. By Brooks' Theorem $\chi \le \Delta = 3$, and the 5-cycles force $\chi \ge 3$, so $\chi = 3$.`},

      {id: 'greedy-crown', name: 'A bad order', type: 'number',
        prompt: r`The greedy coloring colors this bipartite graph in the order $u_1, w_1, u_2, w_2, u_3, w_3, u_4, w_4$, giving each vertex the smallest color not used by its neighbors. How many colors does it use? (Here $u_i$ is adjacent to $w_j$ exactly when $i \ne j$.)`,
        figures: [{graph: CROWN, caption: r`$u_i w_j$ is an edge exactly when $i \ne j$`, alt: 'Four vertices u1 to u4 on top and w1 to w4 below; ui is joined to wj whenever i and j differ'}],
        answer: 4,
        wrong: {
          2: 'Two colors suffice for this graph, since it is bipartite, but the greedy coloring in this order does worse. Follow it step by step.',
          3: r`Follow the order carefully: $u_4$ is adjacent to $w_1, w_2, w_3$.`,
          8: r`$u_1$ and $w_1$ are not adjacent, so they can share color 1.`
        },
        hints: [r`$u_1$ gets 1. $w_1$ is not adjacent to $u_1$, so it gets 1 too. $u_2$ is adjacent to $w_1$, so it gets 2.`],
        explain: r`$u_1, w_1$ get 1; $u_2, w_2$ get 2; $u_3, w_3$ get 3; $u_4, w_4$ get 4. Four colors, though $\chi = 2$. Taking all the $u_i$ first would use only 2. With $n$ pairs, this order uses $n$ colors.`},

      {id: 'moser', name: 'Not just cliques', type: 'number',
        prompt: r`This graph, the Moser spindle, contains no $K_4$. What is its chromatic number?`,
        figures: [{graph: MOSER, caption: 'The Moser spindle', alt: 'Two rhombi abcd and aefg, each made of two triangles, sharing the vertex a, with the edge dg joining their far tips'}],
        answer: 4,
        wrong: {
          3: r`Suppose 3 colors suffice. In the rhombus $a, b, c, d$, $b$ and $c$ use two colors, so $a$ and $d$ both get the third: $a$ and $d$ have the same color. Do the same for the other rhombus.`,
          2: 'The graph has triangles, so it needs at least 3 colors.',
          5: 'Try coloring it: 4 colors are enough.'
        },
        hints: [r`In a 3-coloring, what can you say about the colors of $a$ and $d$?`],
        explain: r`In a 3-coloring, $a$ and $d$ would have the same color (both differ from $b$ and $c$), and so would $a$ and $g$. Then $d$ and $g$ have the same color, but they are adjacent. So $\chi \ge 4$, although $\omega = 3$; and 4 colors suffice.`},

      {id: 'greedy-proof', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order. Two steps do not belong.',
        claim: r`**Theorem.** For every graph $G$, $\chi(G) \le \Delta(G) + 1$.`,
        steps: [
          {id: 's3', text: r`When $v_i$ is colored, at most $\deg v_i \le \Delta(G)$ of its neighbors already have colors.`},
          {id: 'x1', text: r`Each vertex has exactly $\Delta(G)$ neighbors.`},
          {id: 's1', text: r`List the vertices of $G$ as $v_1, v_2, \dots, v_n$.`},
          {id: 's5', text: r`Each vertex avoids the colors of its earlier neighbors, so adjacent vertices get different colors. Hence $\chi(G) \le \Delta(G) + 1$.`},
          {id: 'x2', text: r`The greedy coloring always uses exactly $\chi(G)$ colors.`},
          {id: 's2', text: r`Color $v_1, v_2, \dots, v_n$ in this order, giving each vertex the smallest of the colors $1, 2, \dots, \Delta(G) + 1$ not used by its earlier neighbors.`},
          {id: 's4', text: r`So at least one of the $\Delta(G) + 1$ colors is free, and every vertex receives a color.`}
        ],
        answers: [['s1', 's2', 's3', 's4', 's5']],
        why: {
          x1: r`Only a regular graph has every degree equal to $\Delta(G)$; the proof needs only "at most".`,
          x2: 'False: an earlier exercise showed a bad order using 4 colors on a 2-colorable graph.'
        },
        orderMsg: 'All the right steps are there, but not in a valid order. List the vertices, describe the coloring, count the colored neighbors, then conclude.',
        hints: ['When a vertex is colored, how many colors can its neighbors block?'],
        explain: r`Each vertex has at most $\Delta(G)$ neighbors, so at most $\Delta(G)$ colors are blocked and one of $\Delta(G) + 1$ is free. The greedy coloring is proper by construction.`},

      {id: 'true-false', name: 'True or false?', type: 'multi',
        prompt: 'Which of these statements are true for every graph $G$ of order $n$?',
        options: [
          r`$\chi(G) \ge \omega(G)$.`,
          r`$\chi(G) = \omega(G)$.`,
          r`If $G$ is connected, then $\chi(G) \le \Delta(G)$.`,
          r`$G$ is bipartite if and only if $\chi(G) \le 2$.`,
          r`If $G$ has no triangles, then $\chi(G) \le 3$.`,
          r`$\chi(G) \ge n/\alpha(G)$.`
        ],
        answer: [0, 3, 5],
        why: {
          1: r`$C_5$ has $\omega = 2$ and $\chi = 3$.`,
          2: r`Brooks' Theorem has exceptions: $K_n$ and odd cycles. For $K_4$, $\chi = 4 > 3 = \Delta$.`,
          4: r`The Grötzsch graph has no triangles and $\chi = 4$.`
        },
        missing: 'Another statement in the list is true as well.',
        hints: ['Test each statement on $C_5$, $K_4$ and the Grötzsch graph.'],
        explain: r`The two lower bounds always hold, and $\chi \le 2$ characterizes bipartite graphs. Equality $\chi = \omega$ fails for $C_5$; Brooks' bound fails for complete graphs and odd cycles; and triangle-free graphs can need any number of colors.`},

      {id: 'exams', name: 'Scheduling exams', type: 'number',
        prompt: r`Seven exams, $A$ to $G$, must be scheduled. Two exams joined by an edge have a student in common, so they need different time slots. What is the smallest number of time slots?`,
        figures: [{graph: EXAMS, caption: 'The conflict graph', alt: 'Seven exams A to G: A, B, C, D, E form a 5-cycle; F conflicts with A, C and G; G conflicts with B, E and F'}],
        answer: 3,
        wrong: {
          2: r`$A, B, C, D, E$ form a cycle of length 5, an odd cycle, so 2 slots are not enough.`,
          4: r`Try harder: there is a schedule with 3 slots. Start with the 5-cycle.`,
          7: 'Exams that do not conflict can share a slot.'
        },
        hints: ['Find an odd cycle: it gives a lower bound.', r`Try slots: $A$ and $C$ in slot 1, then fit in the rest.`],
        explain: r`The odd cycle $A, B, C, D, E$ needs 3 slots, and 3 suffice: slot 1 for $A, C$; slot 2 for $B, D, F$; slot 3 for $E$, and $G$ conflicts with $B, E, F$, so it goes in slot 1. The conflict graph has no triangle, yet it still needs 3 slots.`},

      {id: 'flaw-clique', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** Every graph that contains no $K_4$ is 3-colorable.`,
        options: [
          r`Let $G$ be a graph with no subgraph $K_4$. Then $\omega(G) \le 3$.`,
          r`A coloring needs a different color for each vertex of a largest clique, so $\chi(G) \ge \omega(G)$.`,
          r`In fact the chromatic number is exactly the order of a largest clique: $\chi(G) = \omega(G)$.`,
          r`Hence $\chi(G) \le 3$.`
        ],
        answer: 2,
        why: {
          0: 'True: a clique of order 4 would be a copy of $K_4$.',
          1: 'True, and correctly argued.',
          3: 'This would follow from the line before. Look earlier.'
        },
        hints: ['Is a lower bound also an upper bound?'],
        explain: r`$\chi(G) \ge \omega(G)$ is only a lower bound. The Moser spindle has no $K_4$ but needs 4 colors; so does the wheel with 5 spokes, and the Grötzsch graph has $\omega = 2$ and $\chi = 4$.`}
    ]
  });
}

/* Lesson 10.3 Edge Coloring (Chartrand & Zhang, Section 10.3).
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
  const all = ids => ids.flatMap((a, i) => ids.slice(i + 1).map(b => [a, b]));
  const names = GW.paintNames;
  const L = e => '$' + GW.edgeLabel(e) + '$';
  // A proper edge coloring: no two edges of one color share a vertex.
  const proper = classes => {
    for (const [i, E] of Object.entries(classes)) {
      const seen = {};
      for (const e of E) for (const x of e.split('|')) {
        if (seen[x]) return `The ${names[i - 1]} edges ${L(seen[x])} and ${L(e)} both meet $${x}$. Edges that share a vertex need different colors.`;
        seen[x] = e;
      }
    }
    return true;
  };

  // Idea 1: an edge coloring of C_5 needs 3 colors.
  const C5 = {patterns: true, square: true, ratio: 0.8, vertices: ring(['0', '1', '2', '3', '4'], 0.5, -90, ''), edges: ['0-1', '1-2', '2-3', '3-4', '0-4'], edgeClass: {'0-1': 1, '1-2': 2, '2-3': 1, '3-4': 2, '0-4': 3}};
  // Idea 2: K_5 with 5 colors: the edge ij gets color (i + j mod 5) + 1, and each color class has 2 edges.
  const K5c = {patterns: true, square: true, ratio: 0.9, vertices: ring(['0', '1', '2', '3', '4'], 0.5, -90, ''), edges: all(['0', '1', '2', '3', '4']),
    edgeClass: Object.fromEntries(all([0, 1, 2, 3, 4]).map(([i, j]) => [i + '-' + j, (i + j) % 5 + 1]))};

  // Exercise 1: K_{3,3} in two rows.
  const K33 = {ratio: 0.6, vertices: at({a_1: [0, 0], a_2: [0.5, 0], a_3: [1, 0], b_1: [0, 1], b_2: [0.5, 1], b_3: [1, 1]}),
    edges: ['a_1', 'a_2', 'a_3'].flatMap(a => ['b_1', 'b_2', 'b_3'].map(b => a + '-' + b))};
  // Exercise 2: the Petersen graph, labelled.
  const PET = {square: true, ratio: 1, vertices: ring(['a', 'b', 'c', 'd', 'e'], 0.5).concat(ring(['f', 'g', 'h', 'i', 'j'], 0.25)),
    edges: ['ab', 'bc', 'cd', 'de', 'ae', 'af', 'bg', 'ch', 'di', 'ej', 'fh', 'hj', 'gj', 'gi', 'fi']};
  // Exercise 5: K_5, labelled.
  const K5 = {square: true, ratio: 0.85, vertices: ring(['a', 'b', 'c', 'd', 'e']), edges: all(['a', 'b', 'c', 'd', 'e'])};

  GW.addLesson({
    id: '10-3',
    sec: '10.3',
    title: 'Edge Coloring',

    ideas: [
      {title: 'Edge colorings',
        body: r`
          An **edge coloring** of a graph assigns colors to the edges so that edges with a common vertex get different colors. The smallest number of colors in an edge coloring is the **chromatic index** $\chi'(G)$.

          The edges at a vertex of degree $\Delta(G)$ all need different colors, so $\chi'(G) \ge \Delta(G)$. Each color class is a matching. So an $r$-regular graph has $\chi'(G) = r$ exactly when it is 1-factorable (Unit 8).

          The 5-cycle has $\Delta = 2$ but needs 3 colors: two colors would have to alternate around a cycle of odd length.`,
        figures: [{graph: C5, caption: r`$\chi'(C_5) = 3$`, alt: 'A 5-cycle whose edges are colored green, amber, green, amber, violet'}]},

      {title: "Vizing's Theorem",
        body: r`
          **Vizing's Theorem.** For every graph $G$, $\Delta(G) \le \chi'(G) \le \Delta(G) + 1$.

          So there are only two possibilities. $G$ is of **class one** if $\chi'(G) = \Delta(G)$ and of **class two** if $\chi'(G) = \Delta(G) + 1$. Deciding which is hard in general, but some families are known:

          - Every bipartite graph is of class one (König).
          - $\chi'(K_n) = n - 1$ if $n$ is even, and $\chi'(K_n) = n$ if $n$ is odd.
          - The Petersen graph is of class two: $\chi'(P) = 4$.

          In the figure, the edge $ij$ of $K_5$ gets color $(i + j) \bmod 5$; each color class has 2 edges.`,
        figures: [{graph: K5c, caption: r`$\chi'(K_5) = 5$`, alt: 'K5 with its ten edges in five colors, two edges of each color, each color shown with its own line pattern'}]}
    ],

    exercises: [
      {id: 'paint-k33', name: 'Edge coloring K3,3', type: 'paint', colors: 3,
        prompt: r`Give $K_{3,3}$ an edge coloring with 3 colors.`,
        graph: K33, alt: 'K3,3 with a1, a2, a3 on top and b1, b2, b3 below: tap edges to paint them',
        answer: [['a_1-b_1', 'a_2-b_3', 'a_3-b_2'], ['a_1-b_2', 'a_2-b_1', 'a_3-b_3'], ['a_1-b_3', 'a_2-b_2', 'a_3-b_1']],
        check: proper,
        hints: ['Each color class is a matching with 3 edges, one at each vertex.', r`Try: $a_1b_1, a_2b_2, a_3b_3$ green; then shift by one for amber.`],
        explain: r`Color $a_ib_j$ by $(i + j) \bmod 3$. Each color is then a perfect matching, so $\chi'(K_{3,3}) = 3 = \Delta$: class one, as for every bipartite graph.`},

      {id: 'paint-petersen', name: 'Edge coloring the Petersen graph', type: 'paint', colors: 4,
        prompt: r`Give the Petersen graph an edge coloring with 4 colors.`,
        graph: PET, alt: 'The Petersen graph: outer 5-cycle a to e, inner five-pointed star f to j, spokes af, bg, ch, di, ej: tap edges to paint them',
        answer: [['ab', 'fh', 'gi', 'cd', 'ej'], ['af', 'bc', 'hj', 'de'], ['bg', 'ch', 'di', 'ae'], ['fi', 'gj']],
        check: proper,
        hints: ['The outer 5-cycle needs 3 colors, and so does the inner one.', 'Color the outer cycle with green, amber, violet; then the spokes; use teal where nothing else fits.'],
        explain: r`One answer is shown. Three colors are impossible: each color class would be a perfect matching, giving a 1-factorization, and the Petersen graph has none (Unit 8). So $\chi'(P) = 4$.`},

      {id: 'k7-index', name: 'The chromatic index of K7', type: 'number',
        prompt: r`What is $\chi'(K_7)$?`,
        answer: 7,
        wrong: {
          6: r`Each color class is a matching in a graph of order 7, so it has at most 3 edges. $K_7$ has 21 edges.`,
          8: r`By Vizing's Theorem, $\chi'(K_7) \le \Delta + 1 = 7$.`,
          21: 'Edges with no common vertex can share a color.'
        },
        hints: ['How many edges can one color class have in a graph of order 7?'],
        explain: r`$K_7$ has 21 edges and each color class has at most 3 (a matching on 7 vertices), so at least 7 colors are needed; Vizing's Theorem allows at most $\Delta + 1 = 7$. So $\chi'(K_7) = 7$, and $K_7$ is of class two.`},

      {id: 'odd-complete', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order. Two steps do not belong.',
        claim: r`**Theorem.** For every $k \ge 1$, $\chi'(K_{2k+1}) \ge 2k + 1$.`,
        steps: [
          {id: 's3', text: r`A matching in a graph of order $2k + 1$ has at most $k$ edges, since its edges use different vertices, two each.`},
          {id: 'x1', text: r`Each color class is a perfect matching.`},
          {id: 's1', text: r`Take any edge coloring of $K_{2k+1}$. The graph has $\binom{2k+1}{2} = k(2k + 1)$ edges.`},
          {id: 's4', text: r`So the number of colors is at least $\dfrac{k(2k + 1)}{k} = 2k + 1$.`},
          {id: 'x2', text: r`By Vizing's Theorem, at most $\Delta = 2k$ colors are needed.`},
          {id: 's2', text: r`Each color class is a matching.`}
        ],
        answers: [['s1', 's2', 's3', 's4'], ['s1', 's3', 's2', 's4'], ['s3', 's1', 's2', 's4']],
        why: {
          x1: 'A graph of odd order has no perfect matching at all.',
          x2: r`Vizing's Theorem gives at most $\Delta + 1$, not $\Delta$. And this is a lower bound proof.`
        },
        orderMsg: 'All the right steps are there, but not in a valid order. Count the edges, bound the size of each color class, then divide.',
        hints: ['Count the edges, and bound the number of edges of each color.'],
        explain: r`Each color covers at most $k$ of the $k(2k+1)$ edges, so at least $2k + 1$ colors are needed. Together with Vizing's Theorem, $\chi'(K_{2k+1}) = 2k + 1 = \Delta + 1$: odd complete graphs are of class two.`},

      {id: 'true-false', name: 'True or false?', type: 'multi',
        prompt: 'Which of these statements are true?',
        options: [
          r`$\chi'(G) \ge \Delta(G)$ for every graph $G$.`,
          r`$\chi'(G) \le \Delta(G) + 1$ for every graph $G$.`,
          'Every 3-regular graph is of class one.',
          'Every bipartite graph is of class one.',
          r`$\chi'(K_6) = 6$.`,
          r`$\chi'(K_{3,3}) = 3$.`
        ],
        answer: [0, 1, 3, 5],
        why: {
          2: r`The Petersen graph is 3-regular with $\chi' = 4$.`,
          4: r`$K_6$ has even order: $\chi'(K_6) = 5$, the 1-factorization of $K_6$ from Unit 8.`
        },
        missing: 'Another statement in the list is true as well.',
        hints: ['Remember the 1-factorization of $K_{2n}$ from Unit 8.'],
        explain: r`The lower bound is clear and the upper bound is Vizing's Theorem. Bipartite graphs are of class one (so $\chi'(K_{3,3}) = 3$, as in the first exercise); the Petersen graph shows that 3-regular graphs need not be. $\chi'(K_6) = 5$.`},

      {id: 'flaw-petersen', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** The Petersen graph $P$ has chromatic index 3.`,
        options: [
          r`$P$ is 3-regular, so $\Delta(P) = 3$ and $\chi'(P) \ge 3$.`,
          r`By Vizing's Theorem, $\chi'(P)$ is 3 or 4.`,
          r`Since $P$ is regular, $\chi'(P) = \Delta(P) = 3$.`,
          r`So $P$ has an edge coloring with 3 colors.`
        ],
        answer: 2,
        why: {
          0: 'True.',
          1: 'True: this is exactly what Vizing\'s Theorem says.',
          3: 'This would follow from the line before. Look earlier.'
        },
        hints: ['Is every regular graph of class one?'],
        explain: r`Regularity does not decide the class: $C_5$ and $K_5$ are regular and of class two. For a 3-regular graph, a 3-edge coloring is a 1-factorization, and the Petersen graph has none, so $\chi'(P) = 4$.`}
    ]
  });
}

/* Lesson 10.1 The Four Color Problem (Chartrand & Zhang, Section 10.1).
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

  // Idea 2: K_4, a planar graph that needs 4 colors.
  const K4 = {square: true, ratio: 0.8, colorNums: true, vertices: at({a: [0.5, 0], b: [0, 1], c: [1, 1], d: [0.5, 0.64]}, ''), edges: all(['a', 'b', 'c', 'd']), colors: {a: 1, b: 2, c: 3, d: 4}};
  // Idea 4: a Kempe chain (blue and yellow vertices joined through blue and yellow vertices).
  const grid = (() => {
    const ids = 'abcdefghijkl'.split(''), at2 = (r0, c) => ids[r0 * 4 + c], E = [];
    for (let r0 = 0; r0 < 3; r0++) for (let c = 0; c < 4; c++) {
      if (c < 3) E.push([at2(r0, c), at2(r0, c + 1)]);
      if (r0 < 2) E.push([at2(r0, c), at2(r0 + 1, c)]);
      if (r0 < 2 && c < 3) E.push((r0 + c) % 2 ? [at2(r0, c + 1), at2(r0 + 1, c)] : [at2(r0, c), at2(r0 + 1, c + 1)]);
    }
    return {ratio: 0.6, colorNums: true, vertices: ids.map((id, k) => ({id, x: (k % 4) / 3, y: Math.floor(k / 4) / 2})), edges: E,
      colors: {a: 2, b: 3, c: 4, d: 1, e: 3, f: 1, g: 2, h: 3, i: 2, j: 3, k: 4, l: 1}};
  })();
  const KEMPE = ['a', 'f', 'g', 'i'];

  // Exercise 1: the icosahedron, spread out so that its vertices are easy to tap.
  const ICO = {square: true, ratio: 1,
    vertices: at({0: [0.5, 0], 1: [0, 1], 2: [1, 1], 3: [0.292, 0.782], 4: [0.789, 0.871], 5: [0.483, 0.395], 6: [0.632, 0.474], 7: [0.352, 0.507], 8: [0.412, 0.906], 9: [0.544, 0.8], 10: [0.596, 0.639], 11: [0.42, 0.666]}, ''),
    edges: ['0|1', '0|2', '0|5', '0|6', '0|7', '1|2', '1|3', '1|7', '1|8', '2|4', '2|6', '2|8', '3|7', '3|8', '3|9', '3|11', '4|6', '4|8', '4|9', '4|10', '5|6', '5|7', '5|10', '5|11', '6|10', '7|11', '8|9', '9|10', '9|11', '10|11'].map(e => e.split('|'))};
  // Exercise 2: a country surrounded by a ring of five others: the wheel with 5 spokes.
  const W5 = {square: true, ratio: 0.85, vertices: [{id: 'c', x: 0.5, y: 0.53}].concat(ring(['1', '2', '3', '4', '5'], 0.5, -90).map(v => ({...v, label: ''}))),
    edges: ['c-1', 'c-2', 'c-3', 'c-4', 'c-5', '1-2', '2-3', '3-4', '4-5', '1-5']};

  // Idea 1: five countries; three colors are enough, and the triangle abc needs three.
  const MAP5 = {ratio: 0.5, vertices: [{id: 'a', x: 0.06, y: 0.9}, {id: 'b', x: 0.28, y: 0.1}, {id: 'c', x: 0.5, y: 0.9}, {id: 'd', x: 0.72, y: 0.1}, {id: 'e', x: 0.94, y: 0.9}],
    edges: ['ab', 'ac', 'bc', 'bd', 'cd', 'ce', 'de'], colors: {a: 1, b: 2, c: 3, d: 1, e: 2}, colorNums: true};

  GW.addLesson({
    id: '10-1',
    sec: '10.1',
    title: 'The Four Color Problem',

    ideas: [
      {title: 'Coloring a map',
        body: r`
          Vera is coloring a map of five countries, $a$ to $e$. Two countries that share a border need different colors, or the border is hard to see. Here each country is a circle, and a line joins two countries that share a border.`,
        figures: [{graph: MAP5, alt: 'Five countries a to e. Lines join a and b, a and c, b and c, b and d, c and d, c and e, d and e. Countries a and d have color 1, b and e have color 2, and c has color 3.'}],
        after: r`
          Vera could take a new color for every country, five in all. But three are enough: $a$ and $d$ do not touch, so they can share a color, and so can $b$ and $e$. Two colors would be too few, because $a$, $b$ and $c$ all touch each other.

          And a map with a hundred countries? Will it need many more colors? This question kept mathematicians busy for over a hundred years.`},

      {title: 'Maps and colorings',
        body: r`
          Can every map be colored with four colors so that neighboring countries get different colors? Countries are **neighbors** if they share a border line; countries that meet at a single point are not.

          Put a vertex in each country and join neighbors by an edge: the result is a planar graph. So the question is about graphs. A **coloring** of a graph assigns a color to each vertex so that adjacent vertices get different colors. A graph is **$k$-colorable** if it has a coloring with at most $k$ colors.

          Four colors can be necessary: in $K_4$, which is planar, every two vertices are adjacent.`,
        figures: [{graph: K4, caption: r`$K_4$ is planar and needs 4 colors`, alt: 'K4 drawn as a triangle with a vertex inside, its four vertices colored 1, 2, 3 and 4'}]},

      {title: 'A long history',
        body: r`
          - **1852.** Francis Guthrie, coloring a map of the counties of England, asks whether four colors always suffice. The question reaches Augustus De Morgan, and later Arthur Cayley brings it to the London Mathematical Society.
          - **1879.** Alfred Kempe publishes a proof.
          - **1890.** Percy Heawood finds a gap in Kempe's proof, which cannot be repaired. Using Kempe's ideas, he proves that five colors always suffice.
          - **1976.** Kenneth Appel and Wolfgang Haken prove that four colors suffice. Their proof relies on a computer to check a very large number of cases.
          - **1997.** Robertson, Sanders, Seymour and Thomas give a simpler proof, still with a computer.

          **The Four Color Theorem.** Every planar graph is 4-colorable.`},

      {title: 'Five colors and Kempe chains',
        body: r`
          Take a coloring and two of its colors, say blue and yellow. The blue and yellow vertices that can be reached from a vertex $v$ through blue and yellow vertices form the **Kempe chain** of $v$. Swapping blue and yellow on one Kempe chain gives another coloring.

          **The Five Color Theorem.** Every planar graph is 5-colorable.

          In outline: by induction, delete a vertex $v$ of degree at most 5 and color the rest with 5 colors. If the neighbors of $v$ use at most 4 colors, a color is left for $v$. Otherwise its five neighbors $v_1, \dots, v_5$ (in order around $v$) have five different colors. If no Kempe chain of $v_1$'s and $v_3$'s colors joins $v_1$ to $v_3$, swap the colors on $v_1$'s chain; now $v_1$ and $v_3$ match. If one does, it closes a cycle with $v$ that separates $v_2$ from $v_4$, so swapping on $v_2$'s chain (with $v_4$'s colors) frees a color. Either way, $v$ gets a color.

          In the figure, the Kempe chain of $f$ for blue (1) and yellow (2) is $\{a, f, g, i\}$: the blue vertices $d$ and $l$ are not in it.`,
        figures: [{graph: {...grid, highlight: [['a', 'f'], ['f', 'g'], ['f', 'i']]}, caption: r`The blue–yellow Kempe chain of $f$ (marked edges)`, alt: 'A 3 by 4 grid of vertices a to l with diagonals, colored with four colors; the edges af, fg and fi are marked'}]}
    ],

    exercises: [
      {id: 'color-ico', name: 'Four colors for the icosahedron', type: 'color', colors: 4,
        prompt: r`Color the icosahedron with 4 colors. (It cannot be done with 3: every vertex is the center of a wheel with 5 spokes.)`,
        graph: ICO, alt: 'A plane drawing of the icosahedron with 12 vertices: tap a vertex to color it',
        answer: {0: 1, 1: 2, 2: 3, 3: 1, 4: 1, 5: 2, 6: 4, 7: 3, 8: 4, 9: 2, 10: 3, 11: 4},
        hints: ['Start with the outer triangle: it needs three different colors.', 'Work inward. Each inner vertex has 5 neighbors; choose the color its colored neighbors do not use, and use the fourth color when two choices clash.'],
        explain: r`One coloring is shown. In any coloring, a vertex and its 5 neighbors (which form a 5-cycle) need 4 colors, since the 5-cycle alone needs 3.`},

      {id: 'ring-of-five', name: 'A ring of five countries', type: 'number',
        prompt: 'A country is surrounded by a ring of five countries, each bordering the central one and the two next to it in the ring. What is the smallest number of colors for this map?',
        figures: [{graph: W5, caption: 'The graph of the map', alt: 'A central vertex c joined to all five vertices of a 5-cycle'}],
        answer: 4,
        wrong: {
          3: 'The five countries of the ring form an odd cycle, so they already need 3 colors. The central country borders all of them.',
          5: 'Try it: the ring can be colored with 3 colors, and the center gets the fourth.',
          2: 'Two neighbors of the center that are also neighbors of each other need two further colors.'
        },
        hints: ['How many colors does a cycle of length 5 need?'],
        explain: r`The ring is a 5-cycle, which needs 3 colors, and the center is adjacent to all of them, so it needs a fourth: 4 colors. Four suffice: color the ring 1, 2, 1, 2, 3 and the center 4.`},

      {id: 'kempe-chain', name: 'Find the Kempe chain', type: 'pick', pick: 'vertices',
        prompt: r`Tap the vertices of the Kempe chain of $e$ for the colors blue (1) and green (3).`,
        graph: grid, alt: 'A 3 by 4 grid of vertices a to l with diagonals, colored with four colors: tap vertices',
        answer: ['b', 'e', 'f', 'j'],
        check(a) {
          const want = GW.kempe(grid, 'e', 1, 3);
          const wrongColor = a.find(x => ![1, 3].includes(grid.colors[x]));
          if (wrongColor) return `$${wrongColor}$ has color ${grid.colors[wrongColor]} (${GW.colorNames[grid.colors[wrongColor] - 1]}). A blue–green Kempe chain contains only blue (1) and green (3) vertices.`;
          const extra = a.find(x => !want.includes(x));
          if (extra) return `$${extra}$ is blue or green, but every path from $e$ to it passes through a vertex of another color.`;
          const miss = want.find(x => !a.includes(x));
          if (miss) return `The chain is not complete: $${miss}$ can be reached from $e$ through blue and green vertices.`;
          return true;
        },
        hints: ['Start at $e$ (green). Which of its neighbors are blue or green?', 'Keep going from each new vertex, stepping only on blue and green vertices.'],
        explain: r`The chain is $\{b, e, f, j\}$: from $e$ (green) we reach the blue vertex $f$, and from $f$ the green vertices $b$ and $j$. The blue vertices $d$ and $l$ and the green vertex $h$ are not in it: every path from $e$ to them passes through a yellow or violet vertex. Swapping blue and green on the chain gives another coloring.`},

      {id: 'six-colors', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order. Two steps do not belong.',
        claim: r`**Theorem.** Every planar graph is 6-colorable.`,
        steps: [
          {id: 's3', text: r`$G$ has a vertex $v$ of degree at most 5.`},
          {id: 'x1', text: r`$G$ has a vertex $v$ of degree at most 4.`},
          {id: 's1', text: r`We use induction on the order $n$. A graph of order at most 6 is clearly 6-colorable.`},
          {id: 's5', text: r`The neighbors of $v$ use at most 5 colors, so one of the 6 colors is free for $v$. This gives a 6-coloring of $G$.`},
          {id: 'x2', text: r`By the induction hypothesis, $G - v$ is 5-colorable.`},
          {id: 's2', text: r`Let $G$ be a planar graph of order $n \ge 7$, and assume that every planar graph of order $n - 1$ is 6-colorable.`},
          {id: 's4', text: r`$G - v$ is planar of order $n - 1$, so it has a 6-coloring.`}
        ],
        answers: [['s1', 's2', 's3', 's4', 's5']],
        why: {
          x1: r`That is false: the icosahedron is planar with every degree 5. What is true (from $m \le 3n - 6$) is degree at most 5.`,
          x2: 'The induction hypothesis gives 6 colors, not 5.'
        },
        orderMsg: 'All the right steps are there, but not in a valid order. Set up the induction, find $v$, color $G - v$, then color $v$.',
        hints: ['Every planar graph has a vertex of degree at most 5 (Unit 9).'],
        explain: r`Delete a vertex of degree at most 5, color the rest with 6 colors by induction, and give $v$ a color that none of its at most 5 neighbors uses. Getting down to 5 colors needs Kempe chains; 4 needs a computer.`},

      {id: 'history', name: 'True or false?', type: 'multi',
        prompt: 'Which of these statements are true?',
        options: [
          'Francis Guthrie posed the problem in 1852.',
          'Kempe\'s 1879 proof was correct.',
          'The first accepted proof, by Appel and Haken in 1976, relied on a computer.',
          'Every planar graph is 4-colorable.',
          'Every planar graph is 3-colorable.',
          'Heawood proved that every planar graph is 5-colorable.'
        ],
        answer: [0, 2, 3, 5],
        why: {
          1: 'In 1890 Heawood found a gap in Kempe\'s proof.',
          4: r`$K_4$ is planar and needs 4 colors.`
        },
        missing: 'Another statement in the list is true as well.',
        hints: ['Look again at the timeline in the second idea.'],
        explain: r`Guthrie asked in 1852; Kempe's 1879 proof had a gap that Heawood found in 1890, when he proved the Five Color Theorem; Appel and Haken proved the Four Color Theorem in 1976 with a computer. $K_4$ shows that 3 colors are not always enough.`},

      {id: 'flaw-pie', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** Some maps need 6 colors.`,
        options: [
          r`Draw six countries as the slices of a round pie, all meeting at the center point.`,
          r`Any two of the six countries touch (at least at the center), so any two of them are neighbors.`,
          r`So the graph of this map is $K_6$.`,
          r`Since $\chi(K_6) = 6$, this map needs 6 colors.`
        ],
        answer: 1,
        why: {
          0: 'This is a perfectly good map.',
          2: 'This would follow from the line before. Look earlier.',
          3: 'This would follow from the line before. Look earlier.'
        },
        hints: ['When are two countries neighbors?'],
        explain: r`Countries are neighbors only when they share a border line; meeting at a point does not count. Each slice borders just the two slices next to it, so the graph is the cycle $C_6$, and 2 colors suffice. (The claim must be false anyway: the graph of a map is planar, and $K_6$ is not.)`}
    ]
  });

  // The Kempe chain of v for colors x and y in a colored graph spec.
  GW.kempe = (spec, v, x, y) => {
    const g = {V: spec.vertices.map(u => u.id), E: spec.edges.map(e => GW.edgeKey(e))}, c = spec.colors, S = new Set([v]), st = [v];
    while (st.length) { const u = st.pop(); for (const w of GW.G.nbrs(g, u)) if (!S.has(w) && (c[w] === x || c[w] === y)) { S.add(w); st.push(w); } }
    return [...S].sort();
  };
}

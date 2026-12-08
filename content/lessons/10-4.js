/* Lesson 10.4 The Heawood Map Coloring Theorem (Chartrand & Zhang, Section 10.4, an Excursion).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const heawood = k => Math.floor((7 + Math.sqrt(1 + 48 * k)) / 2);
  GW.heawood = heawood;

  // K_7 on the torus (as in 9.2), with its 7 vertices in 7 colors.
  const K7T = (() => {
    const s = 1 / 14, p = i => [(i % 7) / 7 + s, ((3 * i) % 7) / 7 + s];
    const steps = [[1 / 7, 3 / 7], [2 / 7, -1 / 7], [3 / 7, 2 / 7]];
    const V = [0, 1, 2, 3, 4, 5, 6].map(i => ({id: String(i), x: p(i)[0], y: p(i)[1], label: ''}));
    const E = [], wrap = {};
    for (let i = 0; i < 7; i++) steps.forEach((st, d) => {
      const j = (i + d + 1) % 7, [x, y] = p(i), [xj, yj] = p(j);
      E.push([String(i), String(j)]);
      const w = [Math.round(x + st[0] - xj), Math.round(y + st[1] - yj)];
      if (w[0] || w[1]) wrap[i + '-' + j] = w;
    });
    return {torus: true, square: true, ratio: 1, colorNums: true, vertices: V, edges: E, wrap, colors: Object.fromEntries(V.map((v, i) => [v.id, i + 1]))};
  })();

  GW.addLesson({
    id: '10-4',
    sec: '10.4',
    title: 'The Heawood Map Coloring Theorem',

    ideas: [
      {title: 'Coloring on surfaces',
        body: r`
          The **chromatic number of a surface** $S_k$, written $\chi(S_k)$, is the largest chromatic number of a graph that can be embedded on $S_k$. The Four Color Theorem says $\chi(S_0) = 4$.

          In 1890, the same paper in which he found the gap in Kempe's proof, Heawood showed that for $k \ge 1$
          $$\chi(S_k) \le \left\lfloor \frac{7 + \sqrt{1 + 48k}}{2} \right\rfloor.$$
          The idea is the one from the plane: the Euler Identity for $S_k$ limits the number of edges, so every graph on $S_k$ has a vertex of small degree, and induction does the rest.

          On the torus the bound is $\lfloor (7 + 7)/2 \rfloor = 7$, and $K_7$, which embeds on the torus, needs all 7 colors.`,
        figures: [{graph: K7T, caption: r`$K_7$ on the torus needs 7 colors`, alt: 'K7 embedded on the torus, drawn as a square with glued sides; its seven vertices have seven different colors numbered 1 to 7'}]},

      {title: 'The Heawood Map Coloring Theorem',
        body: r`
          Heawood believed his bound was always attained, but his argument for that was incomplete. Attaining it means embedding a complete graph $K_h$ with $h = \lfloor (7 + \sqrt{1 + 48k})/2 \rfloor$ on $S_k$, and that is exactly the genus problem for complete graphs, solved by Ringel and Youngs in 1968.

          **The Heawood Map Coloring Theorem.** For every $k \ge 1$,
          $$\chi(S_k) = \left\lfloor \frac{7 + \sqrt{1 + 48k}}{2} \right\rfloor.$$

          For $k = 0$ the formula gives $\lfloor 8/2 \rfloor = 4$, the right answer, but Heawood's argument does not prove it: in the plane it only gives a vertex of degree at most 5, hence 6 colors (5 with Kempe chains). The sphere turned out to be the hardest surface of all.`}
    ],

    exercises: [
      {id: 'torus-chi', name: 'The torus', type: 'number',
        prompt: r`What is the chromatic number of the torus, $\chi(S_1)$?`,
        answer: 7,
        wrong: {
          4: 'Four colors suffice in the plane. The torus allows more graphs, for example $K_5$, $K_6$ and $K_7$.',
          5: r`$K_7$ embeds on the torus and needs 7 colors.`,
          6: r`$K_7$ embeds on the torus and needs 7 colors.`,
          8: r`Heawood's bound for $k = 1$ is $\lfloor (7 + \sqrt{49})/2 \rfloor = 7$.`
        },
        hints: [r`Put $k = 1$ in the formula: $\sqrt{1 + 48} = 7$.`],
        explain: r`$\lfloor (7 + 7)/2 \rfloor = 7$. Every graph on the torus is 7-colorable, and $K_7$ shows that 7 colors can be needed.`},

      {id: 'heawood-table', name: 'A table of surfaces', type: 'tiles', ordered: true,
        prompt: r`Give $\chi(S_1), \chi(S_2), \dots, \chi(S_6)$, in this order.`,
        tiles: ['5', '6', '7', '8', '9', '10', '11', '12', '13'], open: '(', close: ')', sep: ', ',
        lead: r`$\big(\chi(S_1), \dots, \chi(S_6)\big) =$`,
        answer: [1, 2, 3, 4, 5, 6].map(k => String(heawood(k))),
        check(a) {
          for (let i = 0; i < Math.min(a.length, 6); i++) {
            const k = i + 1, s = Math.sqrt(1 + 48 * k);
            if (+a[i] !== heawood(k)) return `Entry ${i + 1}, $\\chi(S_${k})$: $\\sqrt{1 + 48 \\cdot ${k}} = \\sqrt{${1 + 48 * k}} \\approx ${s.toFixed(2)}$, so $(7 + ${s.toFixed(2)})/2 \\approx ${((7 + s) / 2).toFixed(2)}$, which rounds down to ${heawood(k)}.`;
          }
          if (a.length !== 6) return `There are 6 surfaces, $S_1$ to $S_6$, so 6 entries. You have ${a.length}.`;
          return true;
        },
        hints: [r`$k = 1$: $\sqrt{49} = 7$. $k = 6$: $\sqrt{289} = 17$.`, 'Compute $(7 + \\sqrt{1 + 48k})/2$ for each $k$ and round down.'],
        explain: r`$(7, 8, 9, 10, 11, 12)$. The square roots are $7, 9.85, 12.04, 13.89, 15.52, 17$; add 7, halve, and round down.`},

      {id: 'torus-seven', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order. Two steps do not belong.',
        claim: r`**Theorem.** Every graph that can be embedded on the torus is 7-colorable.`,
        steps: [
          {id: 's3', text: r`So the degrees of $G$ add up to $2m \le 6n$, and $G$ has a vertex $v$ of degree at most 6.`},
          {id: 'x1', text: r`So every vertex of $G$ has degree at most 6.`},
          {id: 's1', text: r`We use induction on the order $n$; a graph of order at most 7 is clearly 7-colorable. Let $G$ of order $n \ge 8$ be embedded on the torus.`},
          {id: 's5', text: r`The neighbors of $v$ use at most 6 colors, so a seventh is free for $v$, and $G$ is 7-colorable.`},
          {id: 'x2', text: r`$G - v$ is planar, so it is 4-colorable.`},
          {id: 's2', text: r`As in 9.2, the Euler Identity on the torus together with $3r \le 2m$ shows that $G$ has at most $3n$ edges.`},
          {id: 's4', text: r`$G - v$ is also embedded on the torus, so by induction it is 7-colorable.`}
        ],
        answers: [['s1', 's2', 's3', 's4', 's5']],
        why: {
          x1: 'The average degree is at most 6, but some vertices can have larger degree. The proof needs only one vertex of small degree.',
          x2: r`Deleting a vertex does not make a graph planar: $K_7$ minus a vertex is $K_6$, which is not planar.`
        },
        orderMsg: 'All the right steps are there, but not in a valid order. Count edges, find a vertex of small degree, color the rest, then color $v$.',
        hints: ['This is the proof of the Six Color Theorem in 10.1, moved to the torus.'],
        explain: r`On the torus $m \le 3n$, so the average degree is at most 6 and some vertex $v$ has degree at most 6. Color $G - v$ by induction and give $v$ a color its at most 6 neighbors do not use.`},

      {id: 'flaw-sphere', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false** as an argument (its conclusion is true, but this does not prove it). Tap the first line that is wrong.`,
        claim: r`**Claim.** Heawood's work proves the Four Color Theorem.`,
        options: [
          r`For $k = 0$, Heawood's formula gives $\lfloor (7 + \sqrt{1})/2 \rfloor = 4$.`,
          r`Heawood proved that $\chi(S_k) \le \lfloor (7 + \sqrt{1 + 48k})/2 \rfloor$ for every $k \ge 0$.`,
          r`So $\chi(S_0) \le 4$: every planar graph is 4-colorable.`
        ],
        answer: 1,
        why: {
          0: r`True: $\sqrt{1} = 1$ and $8/2 = 4$.`,
          2: 'This would follow from the line before. Look earlier.'
        },
        hints: ['For which surfaces did Heawood prove his bound?'],
        explain: r`Heawood's bound is proved only for $k \ge 1$. On the sphere his argument gives a vertex of degree at most 5, hence 6 colors (or 5 with Kempe chains), not 4. The case $k = 0$ had to wait for Appel and Haken in 1976.`}
    ]
  });
}

/* Lesson 2.2 Regular Graphs (Chartrand & Zhang, Section 2.2).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;

  // Place vertices evenly around a circle (inside the unit square), starting at the top.
  const ring = (ids, rad = 0.5, start = -90) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    return {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
  });
  const pairs = ids => ids.flatMap((a, i) => ids.slice(i + 1).map(b => [a, b]));
  const cyc = ids => ids.map((a, i) => [a, ids[(i + 1) % ids.length]]);

  const K5 = {square: true, ratio: 0.9, vertices: ring(['1', '2', '3', '4', '5']), edges: pairs(['1', '2', '3', '4', '5'])};
  const C6 = {square: true, ratio: 0.9, vertices: ring(['1', '2', '3', '4', '5', '6']), edges: cyc(['1', '2', '3', '4', '5', '6'])};
  const outer = ['o0', 'o1', 'o2', 'o3', 'o4'], inner = ['i0', 'i1', 'i2', 'i3', 'i4'];
  const PET = {square: true, ratio: 0.9,
    vertices: ring(outer, 0.5).concat(ring(inner, 0.24)).map(v => ({...v, label: ''})),
    edges: cyc(outer).concat(outer.map((o, k) => [o, inner[k]])).concat(inner.map((v, k) => [v, inner[(k + 2) % 5]]))};

  // A cubic graph of order 8 built by the construction on idea 4: a cycle plus the long diagonals.
  const e8 = ['1', '2', '3', '4', '5', '6', '7', '8'];
  const M8 = {square: true, ratio: 0.9, showDeg: true, vertices: ring(e8), edges: cyc(e8).concat([['1', '5'], ['2', '6'], ['3', '7'], ['4', '8']])};

  const H6 = {square: true, ratio: 0.9, showDeg: true, vertices: ring(['1', '2', '3', '4', '5', '6']), edges: []};
  const C8 = {square: true, ratio: 0.9, showDeg: true, vertices: ring(e8), edges: cyc(e8)};

  GW.addLesson({
    id: '2-2',
    sec: '2.2',
    title: 'Regular Graphs',

    ideas: [
      {title: 'Regular graphs',
        body: r`
          A graph is **regular** if all of its vertices have the same degree. If that degree is $r$, the graph is **$r$-regular**. A 3-regular graph is also called **cubic**.

          A $0$-regular graph is an empty graph, and a $1$-regular graph is a collection of edges with no vertex in common. The interesting cases start at $r = 2$.`},

      {title: 'Two families and a famous graph',
        body: r`
          You will meet these properly in Section 1.3; here is what you need now.

          - The **complete graph** $K_n$ has $n$ vertices, and every two of them are adjacent. Each vertex has the other $n - 1$ as neighbors, so $K_n$ is $(n-1)$-regular.
          - The **cycle** $C_n$, for $n \ge 3$, has vertices $v_1, v_2, \dots, v_n$ and edges $v_1v_2, v_2v_3, \dots, v_{n-1}v_n, v_nv_1$. It is 2-regular.
          - The **Petersen graph** is a cubic graph of order 10. It is a favorite source of examples and counterexamples.`,
        figures: [
          {graph: K5, caption: r`$K_5$ is 4-regular.`, alt: 'Complete graph K5'},
          {graph: C6, caption: r`$C_6$ is 2-regular.`, alt: 'Cycle C6'},
          {graph: PET, caption: 'The Petersen graph is cubic.', alt: 'The Petersen graph'}
        ]},

      {title: 'The size of a regular graph',
        body: r`
          If $G$ is $r$-regular of order $n$ and size $m$, the degrees add up to $nr$. By the First Theorem of Graph Theory,
          $$nr = 2m, \qquad\text{so}\qquad m = \frac{nr}{2}.$$

          In particular $nr$ must be even: **there is no $r$-regular graph of order $n$ when $r$ and $n$ are both odd**. For example, the Petersen graph has $m = \frac{10 \cdot 3}{2} = 15$ edges, and no cubic graph has order 7.`},

      {title: 'When does an r-regular graph exist?',
        body: r`
          Two conditions are clearly necessary for an $r$-regular graph of order $n$: $0 \le r \le n - 1$, and $nr$ even. They are also sufficient.

          **Theorem.** Let $0 \le r \le n - 1$. There is an $r$-regular graph of order $n$ if and only if $r$ and $n$ are not both odd.

          **Construction.** Place $n$ vertices around a circle. If $r$ is even, join each vertex to the $\frac{r}{2}$ nearest vertices on each side. If $r$ is odd, then $n$ is even: join each vertex to the $\frac{r-1}{2}$ nearest on each side, and also to the vertex directly opposite it. $\blacksquare$`,
        figures: [{graph: M8, caption: r`$r = 3$, $n = 8$: each vertex is joined to its two neighbors on the circle and to the opposite vertex.`, alt: 'A cubic graph of order 8 drawn on a circle'}]}
    ],

    exercises: [
      {id: 'size-regular', name: 'Size of a regular graph', type: 'number',
        prompt: r`A graph is 4-regular and has order 9. What is its size?`,
        answer: 18,
        wrong: {36: 'That is the sum of the degrees. Every edge is counted twice in it.', 9: 'That is the order. The size counts edges.'},
        hints: [r`The degrees add up to $9 \cdot 4$, and that sum is $2m$.`],
        explain: r`$nr = 9 \cdot 4 = 36 = 2m$, so $m = 18$.`},

      {id: 'cubic-orders', name: 'Which orders allow a cubic graph?', type: 'multi',
        prompt: r`For which of these orders $n$ is there a cubic graph of order $n$?`,
        options: ['$n = 3$', '$n = 4$', '$n = 5$', '$n = 6$', '$n = 7$', '$n = 8$'],
        answer: [1, 3, 5],
        why: {
          0: r`In a graph of order 3 a vertex has only 2 other vertices to be adjacent to, so its degree is at most 2.`,
          2: r`$3 \cdot 5 = 15$ is odd, but the sum of the degrees, $3n$, must equal $2m$.`,
          4: r`$3 \cdot 7 = 21$ is odd, but the sum of the degrees, $3n$, must equal $2m$.`
        },
        missing: 'At least one more order works. Check both conditions for each one.',
        hints: [r`Two conditions: $3 \le n - 1$, and $3n$ even.`],
        explain: r`A cubic graph of order $n$ exists exactly when $n \ge 4$ and $n$ is even: $K_4$ for $n = 4$, and the construction from the last idea for $n = 6$ and $n = 8$.`},

      {id: 'build-cubic', name: 'Build a cubic graph', type: 'build',
        prompt: r`Build a cubic graph of order 6: every vertex must have degree exactly 3. The yellow labels show the degrees as you work.`,
        graph: H6, alt: 'Six vertices on a circle with degree labels: tap two vertices to join them',
        answer: [['1', '2'], ['2', '3'], ['3', '4'], ['4', '5'], ['5', '6'], ['6', '1'], ['1', '4'], ['2', '5'], ['3', '6']],
        check(g, A) {
          for (const v of g.V) {
            const d = A.deg(g, v);
            if (d !== 3) return `Vertex $${v}$ has degree ${d}. Every vertex needs degree exactly 3.`;
          }
          return true;
        },
        hints: [r`A cubic graph of order 6 has $\frac{6 \cdot 3}{2} = 9$ edges.`, 'Try joining the vertices around the circle first, then add three edges between opposite vertices.'],
        explain: r`Any graph in which every vertex has degree 3 is correct, and there is more than one. Two common answers are the 6-cycle with its three long diagonals, and the "prism": two triangles with corresponding vertices joined. Either way the size is $\frac{6 \cdot 3}{2} = 9$.`},

      {id: 'order-parity', name: 'Order the proof that nr is even', type: 'order', distractors: true,
        prompt: r`Put the steps in order to prove the claim. One step is false and does not belong.`,
        claim: r`**Claim.** If $G$ is an $r$-regular graph of order $n$, then $nr$ is even.`,
        steps: [
          {id: 's3', text: r`By the First Theorem of Graph Theory, $\sum_{v \in V(G)} \deg v = 2m$.`},
          {id: 'x1', text: r`Each vertex is on $r$ edges, so the size of $G$ is $m = nr$.`},
          {id: 's1', text: r`Let $G$ be an $r$-regular graph of order $n$ and size $m$.`},
          {id: 's4', text: r`Hence $nr = 2m$, which is even.`},
          {id: 's2', text: r`Each of the $n$ vertices has degree $r$, so $\sum_{v \in V(G)} \deg v = nr$.`}
        ],
        answers: [['s1', 's2', 's3', 's4'], ['s1', 's3', 's2', 's4']],
        why: {x1: r`That step is false. Each edge lies on two vertices, so adding $r$ over all $n$ vertices counts every edge twice: $nr = 2m$, not $m$.`},
        orderMsg: 'All the right steps are there, but not in a valid order. Introduce $G$ first, find the degree sum in two ways, then conclude.',
        hints: ['Find the sum of the degrees in two different ways, then compare.', 'One step counts every edge twice by mistake.'],
        explain: r`The proof computes $\sum \deg v$ twice: as $nr$ because $G$ is regular, and as $2m$ by the theorem. The two middle steps can come in either order.`},

      {id: 'not-a-cycle', name: 'A 2-regular graph that is not a cycle', type: 'build',
        prompt: r`
          **Claim.** Every 2-regular graph is a cycle.

          Build a counterexample: a 2-regular graph on these six vertices that is **not** a cycle.`,
        graph: H6, alt: 'Six vertices on a circle with degree labels: tap two vertices to join them',
        answer: [['1', '2'], ['2', '3'], ['1', '3'], ['4', '5'], ['5', '6'], ['4', '6']],
        check(g, A) {
          for (const v of g.V) {
            const d = A.deg(g, v);
            if (d !== 2) return `Vertex $${v}$ has degree ${d}. In a 2-regular graph every vertex has degree exactly 2.`;
          }
          if (A.components(g) === 1) return 'Every vertex has degree 2, but your graph is a single cycle through all six vertices. The counterexample must be 2-regular but *not* one cycle.';
          return true;
        },
        hints: ['A 2-regular graph does not have to be in one piece.', 'Three vertices can form a cycle on their own.'],
        explain: r`Two separate triangles form a 2-regular graph that is not a cycle. In fact every 2-regular graph is a collection of cycles with no vertex in common; it is a single cycle exactly when it is connected (Section 1.2).`},

      {id: 'complete-cubic', name: 'Complete the cubic graph', type: 'build',
        prompt: r`The edges of the cycle $C_8$ are already drawn and cannot be removed. Add edges so that the graph becomes cubic.`,
        graph: C8, alt: 'Cycle of order 8 with degree labels: tap two vertices to join them',
        answer: [['1', '5'], ['2', '6'], ['3', '7'], ['4', '8']],
        check(g, A) {
          for (const v of g.V) {
            const d = A.deg(g, v);
            if (d !== 3) return `Vertex $${v}$ has degree ${d}. Every vertex needs degree exactly 3.`;
          }
          return true;
        },
        hints: [r`A cubic graph of order 8 has $\frac{8 \cdot 3}{2} = 12$ edges, and 8 are already drawn. How many more do you need?`, 'Each vertex needs exactly one new edge, and two vertices next to each other on the cycle are already adjacent.'],
        explain: r`You need $12 - 8 = 4$ new edges, and each vertex must be on exactly one of them: the new edges pair up the vertices. Any such pairing of vertices that are not already adjacent works, for example the four long diagonals $\{1,5\}$, $\{2,6\}$, $\{3,7\}$ and $\{4,8\}$.`}
    ]
  });
}

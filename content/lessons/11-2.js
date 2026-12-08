/* Lesson 11.2 Turán's Theorem (Chartrand & Zhang, Section 11.2).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const ring = (ids, rad = 0.5, start = -90, label) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    const v = {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
    if (label !== undefined) v.label = label;
    return v;
  });
  // Size of the Turán graph T_{n,k}: parts as equal as possible.
  const turan = (n, k) => { const q = Math.floor(n / k), rem = n % k, parts = Array(k).fill(q).map((x, i) => i < rem ? x + 1 : x); return (n * n - parts.reduce((s, p) => s + p * p, 0)) / 2; };
  GW.turan = turan;

  // Idea 1: T_{6,3}, three parts of two (the octahedron).
  const T63 = {square: true, ratio: 0.9, colorNums: true, vertices: ring(['1', '2', '3', '4', '5', '6'], 0.5, -90, ''),
    edges: [['1', '2'], ['1', '3'], ['1', '5'], ['1', '6'], ['2', '3'], ['2', '4'], ['2', '6'], ['3', '4'], ['3', '5'], ['4', '5'], ['4', '6'], ['5', '6']],
    colors: {1: 1, 4: 1, 2: 2, 5: 2, 3: 3, 6: 3}};
  // Idea 2: K_{3,3} = T_{6,2}.
  const T62 = {ratio: 0.6, colorNums: true, vertices: [['a', 0, 0], ['b', 0.5, 0], ['c', 1, 0], ['d', 0, 1], ['e', 0.5, 1], ['f', 1, 1]].map(([id, x, y]) => ({id, x, y, label: ''})),
    edges: ['a', 'b', 'c'].flatMap(x => ['d', 'e', 'f'].map(y => [x, y])), colors: {a: 1, b: 1, c: 1, d: 2, e: 2, f: 2}};
  // Exercise 1: six vertices with no edges.
  const SIX = {square: true, ratio: 0.8, vertices: ring(['1', '2', '3', '4', '5', '6']), edges: []};

  GW.addLesson({
    id: '11-2',
    sec: '11.2',
    title: "Turán's Theorem",

    ideas: [
      {title: 'The Turán graph',
        body: r`
          Ramsey numbers ask how many **vertices** force a complete subgraph. Turán's question asks how many **edges** do: what is the largest size of a graph of order $n$ that contains no $K_{k+1}$?

          The **Turán graph** $T_{n,k}$ is the complete $k$-partite graph of order $n$ whose parts are as equal as possible: each part has $\lfloor n/k \rfloor$ or $\lceil n/k \rceil$ vertices. It contains no $K_{k+1}$: among any $k + 1$ vertices, two lie in the same part, and they are not adjacent.

          The figure shows $T_{6,3}$, with the three parts marked by colors 1, 2, 3. It has 12 edges.`,
        figures: [{graph: T63, caption: r`$T_{6,3}$: parts $\{1, 4\}$, $\{2, 5\}$, $\{3, 6\}$`, alt: 'Six vertices on a hexagon in three parts of two opposite vertices; every vertex is joined to the four vertices outside its part'}]},

      {title: "Mantel's Theorem",
        body: r`
          The case $k = 2$ is the oldest.

          **Mantel's Theorem (1907).** A graph of order $n$ with no triangle has at most $\lfloor n^2/4 \rfloor$ edges. Equality holds only for $K_{\lfloor n/2 \rfloor, \lceil n/2 \rceil} = T_{n,2}$.

          So a graph of order $n$ with more than $n^2/4$ edges must contain a triangle, and the complete bipartite graph with equal parts shows that $n^2/4$ cannot be lowered.`,
        figures: [{graph: T62, caption: r`$T_{6,2} = K_{3,3}$: 9 edges, no triangle`, alt: 'K3,3 with three vertices colored 1 on top and three colored 2 below'}]},

      {title: "Turán's Theorem",
        body: r`
          **Turán's Theorem (1941).** If $G$ is a graph of order $n$ that contains no $K_{k+1}$, then $G$ has at most as many edges as $T_{n,k}$, with equality only when $G$ is $T_{n,k}$.

          If $n = qk + s$ with $0 \le s < k$, then $T_{n,k}$ has $s$ parts of size $q + 1$ and $k - s$ parts of size $q$, and its size is
          $$\frac{1}{2}\Big(n^2 - \sum (\text{part size})^2\Big) \approx \Big(1 - \frac{1}{k}\Big)\frac{n^2}{2}.$$
          For $k = 2$ this is Mantel's Theorem. Turán's Theorem is often counted as the start of **extremal graph theory**.`}
    ],

    exercises: [
      {id: 'build-mantel', name: 'Many edges, no triangle', type: 'build',
        prompt: r`Build a graph on these 6 vertices with **9 edges** and **no triangle**.`,
        graph: SIX, alt: 'Six vertices numbered 1 to 6 on a hexagon: tap two vertices to join them',
        answer: [['1', '2'], ['1', '4'], ['1', '6'], ['3', '2'], ['3', '4'], ['3', '6'], ['5', '2'], ['5', '4'], ['5', '6']],
        check(g, A) {
          const tri = A.subsets(g.V, 3).find(([x, y, z]) => A.adj(g, x, y) && A.adj(g, y, z) && A.adj(g, x, z));
          if (tri) return `$${tri[0]}$, $${tri[1]}$ and $${tri[2]}$ form a triangle.`;
          if (g.E.length < 9) return `No triangle so far, but your graph has ${g.E.length} edge${g.E.length === 1 ? '' : 's'}. It needs 9.`;
          return true;
        },
        hints: ['Mantel says 9 is the most a triangle-free graph of order 6 can have, and only one graph achieves it.', 'Split the vertices into two groups of 3 and join every vertex to every vertex of the other group.'],
        explain: r`The only answer is $K_{3,3}$: for example, join each of $1, 3, 5$ to each of $2, 4, 6$. Any two adjacent vertices are in different groups, so a triangle would need a third group.`},

      {id: 't73', name: 'The size of a Turán graph', type: 'number',
        prompt: r`How many edges does the Turán graph $T_{7,3}$ have?`,
        answer: turan(7, 3),
        wrong: {
          21: r`That is $K_7$. In $T_{7,3}$, vertices in the same part are not adjacent.`,
          14: r`The parts of $T_{7,3}$ have sizes 3, 2 and 2. Count the edges between each pair of parts.`,
          12: r`The parts have sizes 3, 2, 2, not 3, 3, 1 or 2, 2, 2.`
        },
        hints: ['The parts have sizes 3, 2 and 2.', r`Edges between parts of sizes $a$ and $b$: $ab$.`],
        explain: r`Parts of sizes 3, 2, 2 give $3 \cdot 2 + 3 \cdot 2 + 2 \cdot 2 = 16$ edges. Equivalently, $\frac{1}{2}(49 - 9 - 4 - 4) = 16$.`},

      {id: 'no-k4', name: 'Most edges without K4', type: 'number',
        prompt: r`What is the largest number of edges in a graph of order 8 that contains no $K_4$?`,
        answer: turan(8, 3),
        wrong: {
          16: r`That is Mantel's bound for no triangle. Here triangles are allowed; only $K_4$ is forbidden.`,
          28: r`That is $K_8$, which contains many copies of $K_4$.`,
          20: r`The best is $T_{8,3}$ with parts 3, 3, 2. Count again.`,
          24: r`Parts 3, 3, 2 give $9 + 6 + 6$ edges.`
        },
        hints: [r`No $K_4$ means $k + 1 = 4$, so $k = 3$: use $T_{8,3}$.`, 'Its parts have sizes 3, 3 and 2.'],
        explain: r`By Turán's Theorem the answer is the size of $T_{8,3}$, with parts 3, 3, 2: $3 \cdot 3 + 3 \cdot 2 + 3 \cdot 2 = 21$.`},

      {id: 'mantel-proof', name: 'Order the proof', type: 'order', distractors: true,
        prompt: "Put the steps in order to prove the inequality in Mantel's Theorem. Two steps do not belong.",
        claim: r`**Theorem.** A graph $G$ of order $n$ and size $m$ with no triangle has $m \le n^2/4$.`,
        steps: [
          {id: 's4', text: r`The left side equals $\sum_{v} (\deg v)^2$, since each vertex $v$ appears once for each of its $\deg v$ edges.`},
          {id: 'x1', text: r`Every vertex has degree at most $n/2$.`},
          {id: 's2', text: r`If $uv$ is an edge, then $u$ and $v$ have no common neighbor, so $\deg u + \deg v \le n$.`},
          {id: 's6', text: r`So $\dfrac{4m^2}{n} \le mn$, which gives $m \le n^2/4$.`},
          {id: 'x2', text: r`The left side equals $2m$.`},
          {id: 's3', text: r`Adding over all $m$ edges: $\sum_{uv \in E} (\deg u + \deg v) \le mn$.`},
          {id: 's5', text: r`By the Cauchy–Schwarz inequality, $\sum_v (\deg v)^2 \ge \dfrac{1}{n}\Big(\sum_v \deg v\Big)^2 = \dfrac{4m^2}{n}$.`}
        ],
        answers: [['s2', 's3', 's4', 's5', 's6'], ['s2', 's3', 's5', 's4', 's6'], ['s2', 's5', 's3', 's4', 's6'], ['s5', 's2', 's3', 's4', 's6']],
        why: {
          x1: r`False: the star $K_{1, n-1}$ has no triangle and a vertex of degree $n - 1$.`,
          x2: r`$\sum_v \deg v = 2m$, but here each degree is counted $\deg v$ times, giving $\sum_v (\deg v)^2$.`
        },
        orderMsg: 'All the right steps are there, but not in a valid order. Bound one edge, add over all edges, rewrite the sum, then use Cauchy–Schwarz and combine.',
        hints: [r`If $u$ and $v$ are adjacent in a triangle-free graph, how many vertices can be adjacent to $u$ or to $v$?`],
        explain: r`Adjacent vertices have disjoint neighborhoods, so $\deg u + \deg v \le n$. Summing over edges gives $\sum (\deg v)^2 \le mn$, and Cauchy–Schwarz gives $\sum (\deg v)^2 \ge 4m^2/n$. Together, $m \le n^2/4$.`},

      {id: 'true-false', name: 'True or false?', type: 'multi',
        prompt: 'Which of these statements are true?',
        options: [
          r`$T_{n,k}$ contains no $K_{k+1}$.`,
          r`$T_{n,1}$ has no edges.`,
          r`$T_{n,2} = K_{\lfloor n/2 \rfloor, \lceil n/2 \rceil}$.`,
          r`Every graph of order $n$ with more than $n^2/4$ edges contains a triangle.`,
          r`Every graph of order $n$ with no $K_4$ has at most $n^2/4$ edges.`,
          r`Every graph of order $n$ with exactly $n^2/4$ edges contains a triangle.`
        ],
        answer: [0, 1, 2, 3],
        why: {
          4: r`$T_{6,3}$ has no $K_4$ and 12 edges, more than $36/4 = 9$.`,
          5: r`$K_{3,3}$ has $36/4 = 9$ edges and no triangle.`
        },
        missing: 'Another statement in the list is true as well.',
        hints: [r`$T_{n,1}$ has a single part.`],
        explain: r`$T_{n,1}$ is one part with no edges, and $T_{n,2}$ is the balanced complete bipartite graph. Mantel's bound $n^2/4$ is for triangles; forbidding only $K_4$ allows $T_{n,3}$, which has more edges. At exactly $n^2/4$ edges, $K_{n/2,n/2}$ still has no triangle.`},

      {id: 'flaw-mantel', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** Every graph of order 6 with 9 edges contains a triangle.`,
        options: [
          r`Let $G$ have order 6 and 9 edges, and suppose $G$ has no triangle.`,
          r`By Mantel's Theorem, a triangle-free graph of order 6 has fewer than $6^2/4 = 9$ edges.`,
          r`So $G$ has fewer than 9 edges, a contradiction.`,
          r`Hence $G$ contains a triangle.`
        ],
        answer: 1,
        why: {
          0: 'This sets up a proof by contradiction correctly.',
          2: 'This would follow from the line before. Look earlier.',
          3: 'This would follow from the line before. Look earlier.'
        },
        hints: ['Does Mantel say "fewer than" or "at most"?'],
        explain: r`Mantel's Theorem says **at most** $\lfloor n^2/4 \rfloor$, and the bound is attained. $K_{3,3}$, which you built in the first exercise, has order 6, 9 edges and no triangle.`}
    ]
  });
}

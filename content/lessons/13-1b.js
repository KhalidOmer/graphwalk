/* Lesson 13.1 (continued) Bounds and Independent Domination (Chartrand & Zhang, Section 13.1), second part.
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const at = list => list.map(([id, x, y, label]) => label === undefined ? {id, x, y} : {id, x, y, label});
  const ed = s => s.split(' ').map(e => [e[0], e[1]]);
  const ring = (ids, rad = 0.5, start = -90) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    return {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
  });

  // Idea 1: a vertex of largest degree with its non-neighbors (the upper bound).
  const UPPER = {ratio: 0.55, colors: {v: 1, f: 1, g: 1}, vertices: at([['v', 0.3, 0.5], ['a', 0.05, 0.1], ['b', 0, 0.5], ['c', 0.05, 0.9], ['d', 0.55, 0.15], ['e', 0.55, 0.85], ['f', 0.85, 0.15], ['g', 0.85, 0.85]]),
    edges: ed('va vb vc vd ve df eg fg')};
  // Idea 2: the corona P4 o K1 (a comb); its four spine vertices dominate.
  const COMB = {ratio: 0.45, colors: {1: 1, 2: 1, 3: 1, 4: 1}, vertices: [1, 2, 3, 4].flatMap(i => [{id: String(i), x: (i - 1) / 3, y: 0, label: ''}, {id: 'p' + i, x: (i - 1) / 3, y: 1, label: ''}]),
    edges: [['1', '2'], ['2', '3'], ['3', '4'], ['1', 'p1'], ['2', 'p2'], ['3', 'p3'], ['4', 'p4']]};
  // Idea 3: the double star with two end-vertices at each center: gamma = 2, i = 3.
  const DS = {ratio: 0.5, colors: {u: 1, c: 1, d: 1}, vertices: at([['u', 0.33, 0.5], ['v', 0.67, 0.5], ['a', 0, 0.1], ['b', 0, 0.9], ['c', 1, 0.1], ['d', 1, 0.9]]), edges: ed('uv ua ub vc vd')};

  // Exercise 3: eight vertices to build on.
  const EIGHT = {square: true, ratio: 0.8, vertices: ring(['1', '2', '3', '4', '5', '6', '7', '8'])};
  EIGHT.edges = [];
  // Exercise 4: a double star with three end-vertices at u and two at v.
  const DS23 = {ratio: 0.5, vertices: at([['u', 0.35, 0.5], ['v', 0.65, 0.5], ['a', 0.05, 0.08], ['b', 0, 0.5], ['c', 0.05, 0.92], ['d', 0.95, 0.15], ['e', 0.95, 0.85]]), edges: ed('uv ua ub uc vd ve')};

  GW.addLesson({
    id: '13-1b',
    sec: '13.1',
    title: 'Bounds and Independent Domination',

    ideas: [
      {title: 'Bounds from the maximum degree',
        body: r`
          **Theorem.** If $G$ has order $n$ and maximum degree $\Delta$, then
          $$\left\lceil \frac{n}{1 + \Delta} \right\rceil \le \gamma(G) \le n - \Delta.$$

          For the upper bound, take a vertex $v$ of degree $\Delta$. Then $v$ dominates itself and its $\Delta$ neighbors, and the $n - 1 - \Delta$ remaining vertices dominate themselves: together, $n - \Delta$ vertices. (In the figure, $v$, $f$ and $g$.) The lower bound is an exercise in the practice.

          Both bounds are attained: $C_{3k}$ has $\gamma = k = 3k/(1 + 2)$, and the star $K_{1, n-1}$ has $\gamma = 1 = n - (n - 1)$.`,
        figures: [{graph: UPPER, caption: r`$v$ with its non-neighbors: a dominating set of size $n - \Delta = 3$`, alt: 'A vertex v joined to a, b, c, d, e; the path d, f, g, e; v, f and g are blue'}]},

      {title: 'When the domination number is n/2',
        body: r`
          By Ore's theorem, $\gamma(G) \le n/2$ when $G$ has no isolated vertices. Which connected graphs reach this bound?

          The **corona** $H \circ K_1$ of a graph $H$ is obtained by attaching one new end-vertex to each vertex of $H$. Each of the $n/2$ end-vertices needs itself or its neighbor in a dominating set, and these are $n/2$ different vertices, so $\gamma(H \circ K_1) = n/2$.

          **Theorem (Payan and Xuong; Fink, Jacobson, Kinch and Roberts).** A connected graph $G$ of even order $n$ has $\gamma(G) = n/2$ if and only if $G = C_4$ or $G$ is the corona $H \circ K_1$ of a connected graph $H$.`,
        figures: [{graph: COMB, caption: r`$P_4 \circ K_1$: $\gamma = 4 = n/2$`, alt: 'A path on four vertices, each with one end-vertex hanging below it; the four path vertices are blue'}]},

      {title: 'Independent domination, and an open problem',
        body: r`
          A dominating set that is also independent is an **independent dominating set**; the smallest size of one is the **independent domination number** $i(G)$. Every maximal independent set is a minimal dominating set (a proof to put in order), so
          $$\gamma(G) \le i(G) \le \alpha(G).$$
          The first inequality can be strict: in the double star below, $\{u, v\}$ dominates but is not independent, and $i = 3$, for example $\{u, c, d\}$.

          Domination still holds famous open problems. **Vizing's conjecture** (1968) says that $\gamma(G \,\square\, H) \ge \gamma(G)\,\gamma(H)$ for the Cartesian product of any two graphs. Clark and Suen (2000) proved $\gamma(G \,\square\, H) \ge \frac{1}{2}\gamma(G)\gamma(H)$, and a 2026 preprint by Steiner raises the factor $\frac{1}{2}$ to about $0.564$. The full conjecture is still open.`,
        figures: [{graph: DS, caption: r`$\gamma = 2$, but $i = 3$: $\{u, c, d\}$`, alt: 'Two adjacent centers u and v; a and b hang from u, c and d from v; u, c and d are blue'}]}
    ],

    exercises: [
      {id: 'lower', name: 'How small can it be?', type: 'number',
        prompt: r`A graph has order 20 and maximum degree 4. What is the **smallest** its domination number can be?`,
        answer: 4,
        wrong: {
          5: r`Use the lower bound $\lceil n/(1 + \Delta) \rceil$ with $n = 20$ and $\Delta = 4$.`,
          16: r`That is the upper bound $n - \Delta$. The question asks how small $\gamma$ can be.`,
          10: r`That is $n/2$, an upper bound when there are no isolated vertices.`
        },
        hints: ['Each vertex of a dominating set dominates at most $1 + \\Delta$ vertices.'],
        explain: r`Each vertex dominates at most $1 + 4 = 5$ vertices, so at least $20/5 = 4$ are needed. Four is possible: take four stars $K_{1,4}$ and join an end-vertex of each star to an end-vertex of the next. The graph is connected, its maximum degree is still 4, and the four centers dominate it.`},

      {id: 'lower-why', name: 'Choose the reason', type: 'choice',
        prompt: r`Which argument proves $\gamma(G) \ge n/(1 + \Delta)$?`,
        options: [
          r`Take a vertex $v$ of degree $\Delta$; the $n - 1 - \Delta$ vertices not dominated by $v$ need at least one more vertex each.`,
          r`Each vertex of a dominating set $S$ dominates itself and at most $\Delta$ others, so $S$ dominates at most $|S|(1 + \Delta)$ vertices. All $n$ vertices are dominated, so $|S|(1 + \Delta) \ge n$.`,
          r`Every vertex has degree at least $\Delta$, so every vertex dominates at least $1 + \Delta$ vertices.`,
          r`Since $\gamma(G) \le n - \Delta$, it follows that $\gamma(G) \ge n/(1 + \Delta)$.`
        ],
        answer: 1,
        why: {
          0: r`This counts vertices left over after choosing $v$, which is the idea behind the **upper** bound $n - \Delta$. It does not show that every dominating set is large.`,
          2: r`False: $\Delta$ is the **maximum** degree. Vertices can have smaller degree.`,
          3: 'An upper bound for γ cannot give a lower bound for it.'
        },
        hints: ['How many vertices can a single vertex dominate?'],
        explain: r`A dominating set $S$ must reach all $n$ vertices, and each of its vertices reaches at most $1 + \Delta$. So $n \le |S|(1 + \Delta)$ for every dominating set, in particular a minimum one.`},

      {id: 'build-half', name: 'As large as possible', type: 'build',
        prompt: r`Build a **connected** graph on these 8 vertices with domination number $\gamma = 4$.`,
        graph: EIGHT, alt: 'Eight vertices numbered 1 to 8 on a circle: tap two vertices to join them',
        answer: [['1', '2'], ['2', '3'], ['3', '4'], ['1', '8'], ['2', '7'], ['3', '6'], ['4', '5']],
        check(g, A) {
          if (A.components(g) > 1) return 'Your graph is not connected yet. Every vertex must be joined in.';
          const k = A.gamma(g);
          if (k < 4) { const S = A.subsets(g.V, k).find(T => !A.undominated(g, T).length); return `Your graph has $\\gamma = ${k}$: for example $\\{${S.join(', ')}\\}$ dominates it. It needs $\\gamma = 4$.`; }
          return true;
        },
        hints: ['By Ore\'s theorem, $\\gamma \\le 8/2 = 4$, so you are looking for a graph that reaches the bound. Look at Idea 2.', 'Join 1, 2, 3, 4 in a path, then give each of them its own end-vertex.'],
        explain: r`The graphs that work are exactly the coronas $H \circ K_1$ of connected graphs $H$ of order 4 (for example, the path 1, 2, 3, 4 with end-vertices 8, 7, 6, 5 attached). Each end-vertex needs itself or its neighbor, and these are 4 different vertices.`},

      {id: 'ind-dom', name: 'Independent domination', type: 'dominate',
        prompt: r`Tap a **smallest independent dominating set** of this double star.`,
        graph: DS23, alt: 'Two adjacent centers u and v; a, b and c hang from u; d and e hang from v: tap vertices to put them into S',
        answer: ['u', 'd', 'e'],
        check(S, g, A) {
          const und = A.undominated(g, S);
          if (und.length) return `$${und[0]}$ is not dominated.`;
          const bad = A.subsets(S, 2).find(([x, y]) => A.adj(g, x, y));
          if (bad) return `$S$ dominates, but $${bad[0]}$ and $${bad[1]}$ are adjacent, so $S$ is not independent.`;
          const k = A.indDom(g);
          if (S.length > k) return `$S$ is an independent dominating set, but it has ${S.length} vertices, and there is one with ${k}.`;
          return true;
        },
        hints: ['Both centers together are not independent. So one center is in $S$ and the other is not. Which one should it be?', 'If the center $u$ is in $S$, which vertices are still undominated?'],
        explain: r`$\{u, d, e\}$: the center with more end-vertices, plus the end-vertices of the other center. Taking $v$ instead would force $a$, $b$ and $c$ in as well, 4 vertices. So $i = 3$, while $\gamma = 2$ (the two centers).`},

      {id: 'mis-proof', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order to prove the theorem. Two steps do not belong.',
        claim: r`**Theorem.** Every maximal independent set of a graph is a minimal dominating set.`,
        steps: [
          {id: 's4', text: r`Let $u \in I$. Since $I$ is independent, $u$ has no neighbor in $I$.`},
          {id: 'x1', text: r`Since $I$ is maximal, $|I| = \alpha(G)$.`},
          {id: 's2', text: r`Let $v \notin I$. Since $I$ is maximal, $I \cup \{v\}$ is not independent, so $v$ is adjacent to a vertex of $I$.`},
          {id: 's1', text: r`Let $I$ be a maximal independent set of $G$.`},
          {id: 'x2', text: r`So every vertex of $G$ has a neighbor in $I$.`},
          {id: 's5', text: r`So $I - \{u\}$ does not dominate $u$, and $I$ is a minimal dominating set.`},
          {id: 's3', text: r`So $I$ is a dominating set.`}
        ],
        answers: [['s1', 's2', 's3', 's4', 's5']],
        why: {
          x1: r`Maximal (nothing can be added) is not maximum (largest possible). In the double star of Idea 3, $\{u, c, d\}$ is maximal independent with 3 vertices, while $\alpha = 4$.`,
          x2: r`False for the vertices of $I$ themselves: they have no neighbor in $I$. They dominate themselves.`
        },
        orderMsg: 'All the right steps are there, but not in a valid order. First show that I dominates, then that no vertex of I can be removed.',
        hints: ['Two things to show: $I$ dominates, and no vertex of $I$ can be dropped.'],
        explain: r`Maximality means every vertex outside $I$ has a neighbor in $I$, so $I$ dominates. Independence means each $u \in I$ is dominated only by itself, so $I - \{u\}$ fails. Hence $\gamma(G) \le i(G)$, and $i(G) \le \alpha(G)$ since a maximum independent set is maximal.`},

      {id: 'flaw-half', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** Every graph $G$ of order $n$ has $\gamma(G) \le n/2$.`,
        options: [
          r`Let $S$ be a minimal dominating set of $G$.`,
          r`By Ore's theorem, $V(G) - S$ is also a dominating set.`,
          r`One of $S$ and $V(G) - S$ has at most $n/2$ vertices.`,
          r`So $\gamma(G) \le n/2$.`
        ],
        answer: 1,
        why: {
          0: 'Every graph has a minimal dominating set, so this is fine.',
          2: 'If both are dominating sets, this is true.',
          3: 'This would follow from the lines before. Look earlier.'
        },
        hints: [r`Check the hypotheses of Ore's theorem.`, r`What is $\gamma$ of a graph with no edges?`],
        explain: r`Ore's theorem needs **no isolated vertices**. An isolated vertex must be in every dominating set, so it can never be in $V(G) - S$. The empty graph $\overline{K_n}$ has $\gamma = n$, and $K_1 \cup K_2$ has $\gamma = 2 > 3/2$.`}
    ]
  });
}

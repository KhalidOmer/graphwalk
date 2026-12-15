/* Lesson 12.1 The Center of a Graph (Chartrand & Zhang, Section 12.1).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const at = list => list.map(([id, x, y, label]) => label === undefined ? {id, x, y} : {id, x, y, label});
  const ed = s => s.split(' ').map(e => [e[0], e[1]]);
  const ring = (ids, rad = 0.5, start = -90) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    return {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
  });

  // Idea 2: ten towns on a ladder; the center is {c, h}.
  const TOWNS = {ratio: 0.42, vertices: at([['a', 0, 0], ['b', 0.25, 0], ['c', 0.5, 0], ['d', 0.75, 0], ['e', 1, 0], ['f', 0, 1], ['g', 0.25, 1], ['h', 0.5, 1], ['i', 0.75, 1], ['j', 1, 1]]),
    edges: ed('ab bc cd de af bg ch fg gh hi ij')};
  // Idea 3: P5, C6, K_{2,3}.
  const P5 = {ratio: 0.8, dots: true, vertices: [0, 1, 2, 3, 4].map(i => ({id: String(i), x: i / 4, y: 0.5, label: ''})), edges: [['0', '1'], ['1', '2'], ['2', '3'], ['3', '4']]};
  const C6 = {square: true, ratio: 0.8, dots: true, vertices: ring([0, 1, 2, 3, 4, 5]).map(v => ({...v, label: ''})), edges: [0, 1, 2, 3, 4, 5].map(i => [String(i), String((i + 1) % 6)])};
  const K23 = {ratio: 0.8, dots: true, vertices: at([['a', 0.25, 0, ''], ['b', 0.75, 0, ''], ['c', 0, 1, ''], ['d', 0.5, 1, ''], ['e', 1, 1, '']]),
    edges: ed('ac ad ae bc bd be')};
  // Idea 4: H = the path xyz; u1, u2 are joined to all of H, and v1, v2 hang from them.
  const CEN = {ratio: 0.55, vertices: at([['v1', 0, 0.5, 'v_1'], ['u1', 0.25, 0.5, 'u_1'], ['x', 0.5, 0, 'x'], ['y', 0.5, 0.5, 'y'], ['z', 0.5, 1, 'z'], ['u2', 0.75, 0.5, 'u_2'], ['v2', 1, 0.5, 'v_2']]),
    edges: [['v1', 'u1'], ['u1', 'x'], ['u1', 'y'], ['u1', 'z'], ['x', 'y'], ['y', 'z'], ['u2', 'x'], ['u2', 'y'], ['u2', 'z'], ['u2', 'v2']], highlight: [['x', 'y'], ['y', 'z']]};
  // Idea 5: a tree whose center is the single vertex c.
  const TREE9 = {ratio: 0.55, vertices: at([['a', 0, 0.15], ['b', 0.25, 0.3], ['h', 0.15, 0.85], ['c', 0.5, 0.45], ['d', 0.75, 0.3], ['e', 1, 0.15], ['i', 0.88, 0.75], ['f', 0.5, 0.75], ['g', 0.4, 1]]),
    edges: ed('ab bc cd de cf fg bh di')};

  // Exercise 1: a hub h of degree 5, a diamond efgi, and a tail ijk. The center is {f, g}.
  const HUB = {ratio: 0.75, vertices: at([['a', 0.05, 0.03], ['b', 0, 0.36], ['c', 0, 0.67], ['d', 0.05, 1], ['h', 0.18, 0.52], ['e', 0.33, 0.52], ['f', 0.48, 0.18], ['g', 0.48, 0.86], ['i', 0.63, 0.52], ['j', 0.8, 0.52], ['k', 0.97, 0.52]]),
    edges: ed('ha hb hc hd he ef eg fg fi gi ij jk')};
  // Exercise 5: six vertices to build on.
  const SIX = {square: true, ratio: 0.8, vertices: ring(['1', '2', '3', '4', '5', '6']), edges: []};
  // Exercise 6: a tree of order 12 with diameter 7; its center is {d, e}.
  const TREE12 = {ratio: 0.72, vertices: at([['a', 0, 0.1], ['b', 0.13, 0.32], ['c', 0.27, 0.5], ['i', 0.07, 0.75], ['j', 0.27, 0.95], ['d', 0.42, 0.32], ['e', 0.57, 0.5], ['f', 0.72, 0.32], ['g', 0.85, 0.12], ['h', 1, 0.3], ['k', 0.79, 0.68], ['l', 0.95, 0.92]]),
    edges: ed('ab bc cd de ef fg gh ci cj fk kl')};

  const gOf = s => ({V: s.vertices.map(v => String(v.id)), E: s.edges.map(GW.edgeKey)});
  // A message for a vertex tapped as central (or peripheral) that is not.
  const notCentral = (s, x) => {
    const g = gOf(s), e = GW.G.ecc(g), rad = Math.min(...Object.values(e));
    const far = g.V.filter(v => GW.G.dists(g, x)[v] === e[x]);
    return `$e(${x}) = ${e[x]}$ (it is ${e[x]} away from ${GW.andList(far.map(v => '$' + v + '$'))}), but some vertices have eccentricity ${rad}. So $${x}$ is not central.`;
  };
  const centerCheck = (s, extraNote) => (sel) => {
    const want = GW.G.center(gOf(s));
    const extra = sel.find(x => !want.includes(x));
    if (extra) return (extraNote && extraNote[extra] ? extraNote[extra] + ' ' : '') + notCentral(s, extra);
    if (sel.length < want.length) return 'Those are central, but there is another central vertex.';
    return true;
  };

  // Idea 1: six homes; from Walid's home w nobody is more than two streets away.
  const HOMES = {ratio: 0.45, vertices: [
    {id: 'u', x: 0.04, y: 0.3, label: '', who: 'Uma'}, {id: 'v', x: 0.27, y: 0.3, label: '', who: 'Vera'}, {id: 'w', x: 0.5, y: 0.3, label: '', who: 'Walid', side: 'above'},
    {id: 'x', x: 0.73, y: 0.3, label: '', who: 'Xia'}, {id: 'y', x: 0.96, y: 0.3, label: '', who: 'Yara'}, {id: 'z', x: 0.5, y: 0.95, label: '', who: 'Zaki', side: 'right'}
  ], edges: ['uv', 'vw', 'wx', 'xy', 'wz']};

  GW.addLesson({
    id: '12-1',
    sec: '12.1',
    title: 'The Center of a Graph',

    ideas: [
      {title: 'Where shall we meet?',
        body: r`
          Six friends want to meet at one of their homes, and nobody should have to walk far. Each line is one street. Whose home is the best place?`,
        figures: [{graph: HOMES, dist: 'plain', caption: 'Tap a home to see how many streets away the others are.', alt: 'The homes of Uma, Vera, Walid, Xia and Yara in a row, each joined to the next, and the home of Zaki joined to the home of Walid'}],
        after: r`
          If they meet at Uma's home, Yara has to walk four streets. At Walid's home, nobody walks more than two. Every other home is worse.

          So Walid lives in the middle. In this lesson you will find the middle of any connected graph.`},

      {title: 'Eccentricity, radius and diameter',
        body: r`
          Recall from 5.1 that the **distance** $d(u, v)$ between two vertices of a connected graph is the length of a shortest $u$–$v$ path. Distance is a **metric**: $d(u, v) \ge 0$, with equality only when $u = v$; $d(u, v) = d(v, u)$; and the **triangle inequality** $d(u, w) \le d(u, v) + d(v, w)$ holds.

          The **eccentricity** $e(v)$ of a vertex $v$ is the distance from $v$ to a vertex farthest from $v$. The **radius** $\operatorname{rad}(G)$ is the smallest eccentricity and the **diameter** $\operatorname{diam}(G)$ the largest. A vertex $v$ is **central** if $e(v) = \operatorname{rad}(G)$, and the subgraph induced by the central vertices is the **center** $\operatorname{Cen}(G)$.

          Think of the vertices as towns and the edges as roads. A fire station in a central town keeps the farthest town as close as possible.`,
        figures: [{graph: TOWNS, dist: true, caption: 'Ten towns. Tap a town to see how far every town is from it.', alt: 'Ten vertices in two rows of five: a to e on top and f to j below, joined along each row, with rungs af, bg and ch'}]},

      {title: 'How far apart eccentricities can be',
        body: r`
          **Theorem.** If $u$ and $v$ are adjacent vertices of a connected graph, then $|e(u) - e(v)| \le 1$.

          *Proof.* For every vertex $x$, $d(u, x) \le d(u, v) + d(v, x) = 1 + d(v, x) \le 1 + e(v)$. So $e(u) \le e(v) + 1$, and in the same way $e(v) \le e(u) + 1$. $\blacksquare$

          The same argument gives $|e(u) - e(v)| \le d(u, v)$ for any two vertices. Walking from a central vertex to a vertex of largest eccentricity, the eccentricity changes by at most 1 at each step, so **every integer from $\operatorname{rad}(G)$ to $\operatorname{diam}(G)$ is the eccentricity of some vertex**.

          **Theorem.** For every connected graph $G$, $\operatorname{rad}(G) \le \operatorname{diam}(G) \le 2\operatorname{rad}(G)$.

          The first inequality is clear; you will put the proof of the second in order in the practice. Both can be equalities: a graph with $\operatorname{rad}(G) = \operatorname{diam}(G)$, in which every vertex is central, is called **self-centered**.`,
        figures: [
          {graph: P5, small: true, caption: r`$P_5$: radius 2, diameter 4`, alt: 'A path on five vertices'},
          {graph: C6, small: true, caption: r`$C_6$: radius 3, diameter 3`, alt: 'A 6-cycle'},
          {graph: K23, small: true, caption: r`$K_{2,3}$: radius 2, diameter 2`, alt: 'K2,3 with two vertices on top and three below'}]},

      {title: 'Every graph is a center',
        body: r`
          Which graphs can be the center of a graph? All of them.

          **Theorem (Hedetniemi).** For every graph $H$ there is a connected graph $G$ with $\operatorname{Cen}(G) \cong H$.

          *Construction.* Add two new vertices $u_1$ and $u_2$, each joined to every vertex of $H$, and two more vertices $v_1$ and $v_2$, with $v_1$ joined to $u_1$ and $v_2$ to $u_2$. Every vertex of $H$ has eccentricity 2, the vertices $u_1$ and $u_2$ have eccentricity 3, and $v_1$ and $v_2$ have eccentricity 4. So the center is exactly $H$.

          Since $H$ can be any graph, **the center of a connected graph need not be connected**.`,
        figures: [{graph: CEN, dist: true, caption: r`$H$ is the path $xyz$ (thick edges). Tap "Show every eccentricity".`, alt: 'The path x, y, z in the middle; u1 on the left and u2 on the right are each joined to x, y and z; v1 hangs from u1 and v2 from u2'}]},

      {title: 'The center of a tree',
        body: r`
          For trees the answer is very different.

          **Theorem (Jordan, 1869).** The center of every tree is $K_1$ or $K_2$.

          *Idea of the proof.* Let $T$ be a tree of order at least 3, and delete all its end-vertices to get a tree $T'$. For each remaining vertex $v$, every vertex farthest from $v$ in $T$ is an end-vertex, so deleting the end-vertices lowers $e(v)$ by exactly 1. Hence $T$ and $T'$ have the same central vertices. Repeat until only $K_1$ or $K_2$ is left: that is the center.

          The center is $K_1$ exactly when $\operatorname{diam}(T) = 2\operatorname{rad}(T)$, and $K_2$ exactly when $\operatorname{diam}(T) = 2\operatorname{rad}(T) - 1$.`,
        figures: [{graph: TREE9, dist: true, caption: 'Strip the end-vertices twice and only the center is left.', alt: 'A tree on nine vertices: the path a, b, c, d, e, with f and then g below c, h hanging from b and i hanging from d'}]}
    ],

    exercises: [
      {id: 'center-tap', name: 'Find the center', type: 'pick', pick: 'vertices',
        prompt: r`Tap all the **central** vertices of this graph.`,
        graph: HUB, alt: 'A vertex h with four end-vertices a, b, c, d on the left; h is joined to e; e, f, g, i form a diamond with the edge fg across it; then the path i, j, k to the right',
        answer: ['f', 'g'],
        check: centerCheck(HUB, {h: 'Having the most neighbors does not make a vertex central.'}),
        hints: ['Work out the eccentricity of $e$, $f$ and $i$ first. Which vertices are far from everything?', 'The farthest vertices are the end-vertices on the left and $k$ on the right. A central vertex must balance the two.'],
        explain: r`$e(f) = e(g) = 3$: from $f$, the vertices $a, b, c, d$ are 3 away ($f, e, h, a$) and so is $k$ ($f, i, j, k$). Every other vertex has eccentricity at least 4, so $\operatorname{rad}(G) = 3$ and $\operatorname{Cen}(G)$ is the edge $fg$. The vertex $h$ has the largest degree, but $e(h) = 5$.`},

      {id: 'families', name: 'Radius and diameter', type: 'multi',
        prompt: 'Which of these are correct?',
        options: [
          r`$P_7$: radius 3, diameter 6.`,
          r`$C_8$: radius 4, diameter 4.`,
          r`$K_{3,5}$: radius 3, diameter 5.`,
          r`The Petersen graph: radius 2, diameter 2.`,
          r`$K_{1,6}$: radius 1, diameter 1.`,
          r`The cube $Q_3$: radius 3, diameter 3.`
        ],
        answer: [0, 1, 3, 5],
        why: {
          2: r`In $K_{3,5}$ two vertices of the same part have a common neighbor, so every distance is 1 or 2. The radius and the diameter are both 2.`,
          4: r`The center of the star has eccentricity 1, but two end-vertices are at distance 2, so the diameter is 2.`
        },
        missing: 'Another statement in the list is correct as well.',
        hints: [r`In $P_n$ the middle vertex is central; in a cycle every vertex is.`, r`In the Petersen graph, two nonadjacent vertices always have exactly one common neighbor.`],
        explain: r`$P_7$ has its middle vertex 3 from both ends and the ends 6 apart. Every vertex of $C_8$ is 4 from the opposite vertex. In the Petersen graph and in $K_{3,5}$ every distance is 1 or 2. In $Q_3$ each vertex is 3 from the opposite corner. $C_8$, $Q_3$ and the Petersen graph are self-centered.`},

      {id: 'neighbor-ecc', name: 'Choose the reason', type: 'choice',
        prompt: r`In a connected graph, $u$ and $v$ are adjacent and $e(u) = 4$. Which argument shows that $e(v) \ge 3$?`,
        options: [
          r`Take a vertex $x$ with $d(v, x) = e(v)$. Then $d(u, x) \le d(u, v) + d(v, x) = 1 + e(v)$, so $e(v) \ge 3$.`,
          r`Take a vertex $x$ with $d(u, x) = 4$. Then $4 = d(u, x) \le d(u, v) + d(v, x) = 1 + d(v, x)$, so $e(v) \ge d(v, x) \ge 3$.`,
          r`Since $u$ and $v$ are adjacent, every vertex is as far from $u$ as it is from $v$.`,
          r`Adjacent vertices have the same eccentricity.`
        ],
        answer: 1,
        why: {
          0: r`This bounds $d(u, x)$ only for the vertex $x$ farthest from $v$, and that $d(u, x)$ need not be 4. Start from a vertex that is far from $u$.`,
          2: r`False: $v$ itself is 1 away from $u$ and 0 away from $v$.`,
          3: r`False: in $P_3$ the middle vertex has eccentricity 1 and the end-vertices have eccentricity 2.`
        },
        hints: ['To show that $e(v)$ is large, you need one vertex that is far from $v$. Which vertex do you know is far from $u$?'],
        explain: r`A vertex $x$ at distance 4 from $u$ is at distance at least 3 from $v$, by the triangle inequality. So $e(v) \ge 3$. In the same way $e(v) \le 5$, which is the theorem $|e(u) - e(v)| \le 1$.`},

      {id: 'diam-proof', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order to prove the theorem. Two steps do not belong.',
        claim: r`**Theorem.** For every connected graph $G$, $\operatorname{diam}(G) \le 2\operatorname{rad}(G)$.`,
        steps: [
          {id: 's3', text: r`By the triangle inequality, $d(u, v) \le d(u, w) + d(w, v)$.`},
          {id: 'x1', text: r`Each of $d(u, w)$ and $d(w, v)$ is at most $\operatorname{diam}(G)/2$.`},
          {id: 's1', text: r`Let $u$ and $v$ be vertices with $d(u, v) = \operatorname{diam}(G)$.`},
          {id: 's5', text: r`So $\operatorname{diam}(G) = d(u, v) \le 2\operatorname{rad}(G)$.`},
          {id: 'x2', text: r`The vertex $w$ lies on a shortest $u$–$v$ path.`},
          {id: 's2', text: r`Let $w$ be a central vertex, so $e(w) = \operatorname{rad}(G)$.`},
          {id: 's4', text: r`Each of $d(u, w)$ and $d(w, v)$ is at most $e(w) = \operatorname{rad}(G)$.`}
        ],
        answers: [['s1', 's2', 's3', 's4', 's5'], ['s2', 's1', 's3', 's4', 's5']],
        why: {
          x1: r`That is what we are trying to prove, in disguise. What we know about distances from $w$ is that they are at most $e(w)$.`,
          x2: r`Nothing says so: a central vertex need not lie between $u$ and $v$. The triangle inequality works without it.`
        },
        orderMsg: 'All the right steps are there, but not in a valid order. Choose the two vertices and the central vertex first, then use the triangle inequality, then bound each term.',
        hints: ['Go from $u$ to $v$ through a central vertex.'],
        explain: r`Take $u$, $v$ at distance $\operatorname{diam}(G)$ and a central vertex $w$. Then $\operatorname{diam}(G) = d(u, v) \le d(u, w) + d(w, v) \le 2e(w) = 2\operatorname{rad}(G)$.`},

      {id: 'build-center', name: 'A disconnected center', type: 'build',
        prompt: r`Build a **connected** graph on these 6 vertices whose center consists of **two nonadjacent vertices**.`,
        graph: SIX, alt: 'Six vertices numbered 1 to 6 on a hexagon: tap two vertices to join them',
        answer: [['1', '2'], ['2', '4'], ['2', '3'], ['1', '6'], ['6', '4'], ['6', '5']],
        check(g, A) {
          if (A.components(g) > 1) return 'Your graph is not connected yet, so some distances are not defined. Every vertex must be joined in.';
          const C = A.center(g), rad = Math.min(...Object.values(A.ecc(g)));
          const list = C.map(v => '$' + v + '$').join(', ');
          if (C.length !== 2) return `The central vertices of your graph are ${list}, with eccentricity ${rad}. The center should have exactly two vertices.`;
          if (A.adj(g, C[0], C[1])) return `The center is $${C[0]}$ and $${C[1]}$, but they are adjacent. They should not be.`;
          return true;
        },
        hints: [r`Use the construction from Idea 4, with $H$ two vertices and no edge.`, r`Take $H = \{1, 4\}$. Join 2 and 6 to both 1 and 4, then hang 3 from 2 and 5 from 6.`],
        explain: r`With $H = \{1, 4\}$: vertices 2 and 6 are joined to 1 and 4, and 3 and 5 hang from 2 and 6. Then $e(1) = e(4) = 2$, $e(2) = e(6) = 3$ and $e(3) = e(5) = 4$, so the center is $\{1, 4\}$, two vertices with no edge between them.`},

      {id: 'tree-center', name: 'The center of a tree', type: 'pick', pick: 'vertices',
        prompt: r`Tap all the **central** vertices of this tree.`,
        graph: TREE12, alt: 'A tree on twelve vertices: the path a, b, c, d, e, f, g, h, with i and j hanging from c and the path f, k, l',
        answer: ['d', 'e'],
        check: centerCheck(TREE12, {c: 'Having the most neighbors does not make a vertex central.'}),
        hints: ['Delete all the end-vertices, then do it again, and again.', 'A longest path runs from $a$ to $h$ and has length 7. Where is its middle?'],
        explain: r`Stripping the end-vertices three times leaves the edge $de$, so $\operatorname{Cen}(T) = K_2$ on $d$ and $e$. Both have eccentricity 4. The longest paths ($a$ to $h$, $a$ to $l$) have length 7, which is odd: their middle is the edge $de$, not a vertex.`},

      {id: 'flaw-tree', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** Every tree $T$ has $\operatorname{diam}(T) = 2\operatorname{rad}(T)$.`,
        options: [
          r`Let $P$ be a longest path in $T$. Its length is $d = \operatorname{diam}(T)$.`,
          r`Let $w$ be the vertex in the middle of $P$, at distance $d/2$ from both of its ends.`,
          r`No vertex of $T$ is farther than $d/2$ from $w$, or $P$ would not be a longest path.`,
          r`So $\operatorname{rad}(T) \le e(w) = d/2$. Together with $\operatorname{diam}(T) \le 2\operatorname{rad}(T)$, this gives equality.`
        ],
        answer: 1,
        why: {
          0: 'This is fine: in a tree there is only one path between two vertices, so a longest path joins two vertices at distance diam(T).',
          2: 'When the middle vertex exists, this is true. Look earlier.',
          3: 'This follows from the lines before. Look earlier.'
        },
        hints: ['Try the claim on $P_4$.', 'Does every path have a middle vertex?'],
        explain: r`If $d$ is odd, $P$ has no middle vertex: its middle is an edge. $P_4$ has diameter 3 and radius 2. The argument does prove the claim for trees with even diameter, and those are exactly the trees whose center is $K_1$.`}
    ]
  });
}

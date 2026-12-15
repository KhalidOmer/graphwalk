/* Lesson 8.1 Matchings (Chartrand & Zhang, Section 8.1).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const K = e => GW.edgeKey(e);
  const ring = (ids, rad = 0.5, start = -90, label) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    const v = {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
    if (label !== undefined) v.label = label;
    return v;
  });
  const row = (ids, y, label) => ids.map((id, k) => { const v = {id, x: ids.length > 1 ? k / (ids.length - 1) : 0.5, y}; if (label !== undefined) v.label = label; return v; });
  // Is a set of edge keys a matching? Returns a vertex met twice (with its two edges), or null.
  const clash = M => { const at = {}; for (const e of M) for (const x of e.split('|')) { if (at[x]) return [x, at[x], e]; at[x] = e; } return null; };
  const lab = k => '$' + GW.edgeLabel(k) + '$';

  // Idea 2: a path with a maximal matching and a maximum one.
  const P6 = {ratio: 0.25, vertices: row(['a', 'b', 'c', 'd', 'e', 'f'], 0.5, '')};
  const P6a = {...P6, edges: ['ab', 'bc', 'cd', 'de', 'ef'], edgeClass: {bc: 1, de: 1}};
  const P6b = {...P6, edges: ['ab', 'bc', 'cd', 'de', 'ef'], edgeClass: {ab: 1, cd: 1, ef: 1}};
  // Idea 3: an augmenting path, before and after the swap.
  const P4 = {ratio: 0.3, vertices: row(['a', 'b', 'c', 'd'], 0.5)};
  const P4a = {...P4, edges: ['ab', 'bc', 'cd'], edgeClass: {bc: 2}};
  const P4b = {...P4, edges: ['ab', 'bc', 'cd'], edgeClass: {ab: 1, cd: 1}};
  // Idea 4: a bipartite graph with a matching that covers U.
  const HALL = {ratio: 0.45, vertices: row(['u_1', 'u_2', 'u_3'], 0).map(v => ({...v, x: 0.15 + v.x * 0.7})).concat(row(['w_1', 'w_2', 'w_3', 'w_4'], 1)),
    edges: ['u_1-w_1', 'u_1-w_2', 'u_2-w_2', 'u_2-w_3', 'u_3-w_2', 'u_3-w_4'], edgeClass: {'u_1-w_1': 1, 'u_2-w_3': 1, 'u_3-w_2': 1}};
  // Idea 5: the star K_{1,3}, and the Petersen graph with its spokes as a perfect matching.
  const STAR = {square: true, ratio: 1, vertices: [{id: 'c', x: 0.5, y: 0.55, label: ''}].concat(ring(['1', '2', '3'], 0.5, -90, '').map(v => ({...v, y: v.y + 0.05}))), edges: ['c-1', 'c-2', 'c-3']};
  const PET = (() => {
    const V = ring([0, 1, 2, 3, 4].map(i => 'p' + i), 0.5, -90, '').concat(ring([5, 6, 7, 8, 9].map(i => 'p' + i), 0.24, -90, ''));
    const E = [], cls = {};
    for (let i = 0; i < 5; i++) { E.push(`p${i}-p${(i + 1) % 5}`, `p${i}-p${i + 5}`, `p${i + 5}-p${(i + 2) % 5 + 5}`); cls[`p${i}-p${i + 5}`] = 1; }
    return {square: true, ratio: 1, vertices: V, edges: E, edgeClass: cls};
  })();

  // Exercise 1: a hexagon with two pendant vertices (one maximum matching; maximal ones of sizes 2 and 3 too).
  const HEX = {ratio: 0.55, vertices: [
    {id: 'p', x: 0, y: 0.5}, {id: 'a', x: 0.22, y: 0.5}, {id: 'b', x: 0.36, y: 0.05}, {id: 'c', x: 0.64, y: 0.05},
    {id: 'd', x: 0.78, y: 0.5}, {id: 'e', x: 0.64, y: 0.95}, {id: 'f', x: 0.36, y: 0.95}, {id: 'q', x: 1, y: 0.5}],
    edges: ['ab', 'bc', 'cd', 'de', 'ef', 'af', 'pa', 'qd']};
  // Exercise 2: a 2-by-4 ladder with a maximal matching M = {bc, ef, gh}.
  const M2 = ['bc', 'ef', 'gh'].map(K);
  const LADDER = {ratio: 0.42, vertices: row(['a', 'b', 'c', 'd'], 0).concat(row(['e', 'f', 'g', 'h'], 1)),
    edges: ['ab', 'bc', 'cd', 'ef', 'fg', 'gh', 'ae', 'bf', 'cg', 'dh'], edgeClass: {bc: 2, ef: 2, gh: 2}};
  // Exercise 3: Hall's condition fails only for S = {u_1, u_2, u_3}.
  const U3 = ['u_1', 'u_2', 'u_3', 'u_4'];
  const HALL3 = {ratio: 0.45, vertices: row(U3, 0).concat(row(['w_1', 'w_2', 'w_3', 'w_4'], 1)),
    edges: ['u_1-w_1', 'u_1-w_2', 'u_2-w_1', 'u_3-w_2', 'u_4-w_2', 'u_4-w_3', 'u_4-w_4']};
  // Exercise 4: a vertex joined to three triangles.
  const TRI = (() => {
    const V = [{id: 'c', x: 0.5, y: 0.5}], E = [];
    [-90, 30, 150].forEach((t, i) => {
      const at = (deg, d) => [0.5 + d * Math.cos(deg * Math.PI / 180), 0.5 + d * Math.sin(deg * Math.PI / 180)];
      const ids = ['t' + i + 'a', 't' + i + 'b', 't' + i + 'c'];
      const [x0, y0] = at(t, 0.23), [x1, y1] = at(t - 21, 0.5), [x2, y2] = at(t + 21, 0.5);
      V.push({id: ids[0], x: x0, y: y0, label: ''}, {id: ids[1], x: x1, y: y1, label: ''}, {id: ids[2], x: x2, y: y2, label: ''});
      E.push(['c', ids[0]], [ids[0], ids[1]], [ids[1], ids[2]], [ids[0], ids[2]]);
    });
    return {square: true, ratio: 0.9, vertices: V, edges: E};
  })();

  GW.addLesson({
    id: '8-1',
    sec: '8.1',
    title: 'Matchings',

    ideas: [
      {title: 'Two boats for four people',
        body: r`
          Uma, Vera, Walid and Xia rent two small boats with two seats each. Nobody wants to share a boat with a stranger. Who goes with whom?`,
        figures: [
          {graph: {...GW.friends, edgeClass: {uw: 1}}, caption: 'Uma goes with Walid. Vera and Xia are left, and they do not know each other.', alt: 'The four people of Lesson 1.1 with the line between Uma and Walid marked'},
          {graph: {...GW.friends, edgeClass: {uv: 1, wx: 1}}, caption: 'Uma goes with Vera, and Walid with Xia. Everyone has a seat.', alt: 'The same drawing with the line between Uma and Vera and the line between Walid and Xia marked'}
        ],
        after: r`
          The first pair looks fine, but it spoils the rest. The second plan works. Xia knows only Walid, so those two must share a boat, and then Uma and Vera take the other one.

          In this lesson we choose pairs along the lines of a graph, as many as possible, with nobody in two pairs.`},

      {title: 'Matchings',
        body: r`
          Two edges are **independent** if they have no vertex in common. A **matching** in a graph $G$ is a set $M$ of pairwise independent edges; $M$ **covers** the ends of its edges.

          A matching is **maximal** if no edge of $G$ can be added to it, and **maximum** if no matching of $G$ has more edges. Every maximum matching is maximal, but not the other way round. The size of a maximum matching is the **matching number** (or edge independence number) $\alpha'(G)$.

          A **perfect matching** covers every vertex of $G$, so a graph with a perfect matching has even order.`,
        figures: [
          {graph: P6a, caption: 'Maximal, 2 edges', small: true, alt: 'A path on six vertices with its second and fourth edges marked'},
          {graph: P6b, caption: 'Maximum, 3 edges', small: true, alt: 'A path on six vertices with its first, third and fifth edges marked: a perfect matching'}
        ]},

      {title: 'Augmenting paths',
        body: r`
          Let $M$ be a matching. An **$M$-alternating path** uses edges that are alternately not in $M$ and in $M$. An **$M$-augmenting path** is an $M$-alternating path whose two ends are not covered by $M$. Its first and last edges are not in $M$, so it has one more edge outside $M$ than inside.

          Swap along it: remove its edges in $M$ and add its other edges. The result is a matching with one more edge.

          **Berge's Theorem.** A matching $M$ in a graph $G$ is maximum if and only if $G$ has no $M$-augmenting path.`,
        figures: [
          {graph: P4a, caption: r`$M = \{bc\}$ and the augmenting path $a, b, c, d$`, small: true, alt: 'A path a, b, c, d with the middle edge bc in the matching'},
          {graph: P4b, caption: r`After the swap: $\{ab, cd\}$`, small: true, alt: 'The same path with the edges ab and cd in the matching'}
        ]},

      {title: "Hall's Theorem",
        body: r`
          Let $G$ be a bipartite graph with partite sets $U$ and $W$. For $S \subseteq U$, let $N(S)$ be the set of vertices adjacent to at least one vertex of $S$. A matching that covers every vertex of $U$ must send the vertices of $S$ to different vertices of $N(S)$, so it needs $|N(S)| \ge |S|$.

          **Hall's Theorem.** $G$ has a matching that covers every vertex of $U$ if and only if $|N(S)| \ge |S|$ for every nonempty subset $S$ of $U$.

          **Corollary.** Every $r$-regular bipartite graph with $r \ge 1$ has a perfect matching.`,
        figures: [{graph: HALL, caption: r`A matching that covers $U = \{u_1, u_2, u_3\}$`, alt: 'A bipartite graph with three vertices on top and four below, with a matching covering the top three'}]},

      {title: "Tutte's and Petersen's Theorems",
        body: r`
          A component is **odd** if it has odd order; write $k_o(H)$ for the number of odd components of $H$. If $G$ has a perfect matching and we delete a set $S$ of vertices, each odd component of $G - S$ must have a vertex matched into $S$, so $k_o(G - S) \le |S|$.

          **Tutte's Theorem.** A graph $G$ has a perfect matching if and only if $k_o(G - S) \le |S|$ for every proper subset $S$ of $V(G)$.

          **Petersen's Theorem.** Every 3-regular graph without bridges has a perfect matching.`,
        figures: [
          {graph: STAR, caption: r`$K_{1,3}$: deleting the center leaves 3 odd components`, small: true, alt: 'The star with a center and three leaves'},
          {graph: PET, caption: 'Petersen graph: the 5 spokes form a perfect matching', small: true, alt: 'The Petersen graph with its five spokes marked'}
        ]}
    ],

    exercises: [
      {id: 'max-matching', name: 'A maximum matching', type: 'pick', pick: 'edges',
        prompt: 'Tap the edges of a **maximum** matching in this graph.',
        graph: HEX, alt: 'A hexagon a, b, c, d, e, f with an extra vertex p joined to a and an extra vertex q joined to d: tap edges',
        answer: ['pa', 'bc', 'qd', 'ef'],
        check(a) {
          const c = clash(a);
          if (c) return `${lab(c[1])} and ${lab(c[2])} both meet $${c[0]}$, so they are not independent: this is not a matching.`;
          const covered = new Set(a.flatMap(e => e.split('|')));
          const maximal = HEX.edges.map(K).every(e => a.includes(e) || e.split('|').some(x => covered.has(x)));
          if (a.length < 4) return maximal
            ? `That is a matching with ${a.length} edges, and no edge can be added to it: it is maximal. But a matching with more edges exists, so it is not maximum.`
            : `That is a matching with ${a.length} edge${a.length > 1 ? 's' : ''}, but you can still add an edge to it.`;
          return true;
        },
        hints: ['The vertex $p$ has only one neighbor. If $p$ is to be matched at all, which edge must the matching use?', 'Use $pa$ and $qd$. Which edges can still cover $b$, $c$, $e$ and $f$?'],
        explain: r`The only maximum matching is $\{pa, bc, ef, dq\}$, which is perfect. The vertices $p$ and $q$ have degree 1, so they force the edges $pa$ and $dq$, and then $bc$ and $ef$ are the only edges left for $b, c, e, f$. Greedy choices such as $\{af, cd\}$ get stuck at 2 edges.`},

      {id: 'augment', name: 'An augmenting path', type: 'walk',
        prompt: r`The amber edges form a matching $M = \{bc, ef, gh\}$. It is maximal, since no edge can be added. Trace an **$M$-augmenting path**.`,
        graph: LADDER, alt: 'A ladder with top row a, b, c, d and bottom row e, f, g, h; the edges bc, ef and gh are in the matching: tap vertices along a path',
        note: 'Tap the vertices of the path one at a time along edges. Tap the last vertex again to step back.',
        answer: ['a', 'b', 'c', 'd'],
        check(seq) {
          const covered = new Set(M2.flatMap(e => e.split('|')));
          const rep = seq.find((x, i) => seq.indexOf(x) !== i);
          if (rep) return `Your walk visits $${rep}$ twice, so it is not a path.`;
          if (covered.has(seq[0])) return `$${seq[0]}$ is covered by $M$ (it lies on an amber edge). An augmenting path starts at a vertex that $M$ does not cover.`;
          for (let i = 1; i < seq.length; i++) {
            const e = GW.ekey(seq[i - 1], seq[i]), inM = M2.includes(e);
            if (i % 2 === 1 && inM) return `Edge ${i} of your path, $${seq[i - 1]}${seq[i]}$, is in $M$, but the edges must alternate, starting with an edge not in $M$.`;
            if (i % 2 === 0 && !inM) return `Edge ${i} of your path, $${seq[i - 1]}${seq[i]}$, is not in $M$, and neither is the edge before it. The edges must alternate between not in $M$ and in $M$.`;
          }
          if (seq.length % 2 === 1) return `Your path ends with an edge of $M$. An augmenting path ends at a vertex that $M$ does not cover, so its last edge is not in $M$: go one step further.`;
          if (covered.has(seq[seq.length - 1])) return `Your path ends at $${seq[seq.length - 1]}$, which $M$ covers. Continue along its amber edge.`;
          return true;
        },
        hints: ['Only $a$ and $d$ are not covered by $M$, so the path runs from one to the other.', 'From $a$, take an edge not in $M$, then the amber edge at its other end, and so on.'],
        explain: r`For example $a, b, c, d$: the edges $ab$ and $cd$ are not in $M$, and $bc$ is. Swapping gives $\{ab, cd, ef, gh\}$, a perfect matching. Longer paths such as $a, e, f, g, h, d$ work too. By Berge's Theorem, the existence of an augmenting path shows that $M$ was not maximum.`},

      {id: 'hall-fails', name: "Where Hall's condition fails", type: 'pick', pick: 'vertices',
        prompt: r`This bipartite graph has no matching that covers $U = \{u_1, u_2, u_3, u_4\}$ (the top row). Tap a set $S \subseteq U$ with $|N(S)| < |S|$.`,
        graph: HALL3, alt: 'A bipartite graph with u1 to u4 on top and w1 to w4 below: tap vertices',
        answer: ['u_1', 'u_2', 'u_3'],
        check(a) {
          const show = xs => '$\\{' + xs.join(', ') + '\\}$';
          const bad = a.filter(x => !U3.includes(x));
          if (bad.length) return `$${bad[0]}$ is in the bottom row. The set $S$ must be a subset of $U$, the top row.`;
          const g = {V: HALL3.vertices.map(v => v.id), E: HALL3.edges.map(K)};
          const S = U3.filter(x => a.includes(x)), N = [...new Set(S.flatMap(u => GW.G.nbrs(g, u)))].sort();
          if (N.length >= S.length) return `For $S =$ ${show(S)}, $N(S) =$ ${show(N)} has ${N.length} vertices, which is at least $|S| = ${S.length}$. Hall's condition holds for this set.`;
          return true;
        },
        hints: [r`$u_2$ and $u_3$ each have only one neighbor.`, r`Which vertex of $U$ shares its neighbors with $u_2$ and $u_3$?`],
        explain: r`$S = \{u_1, u_2, u_3\}$ has $N(S) = \{w_1, w_2\}$, so $|N(S)| = 2 < 3 = |S|$. Three vertices cannot be matched to two, so by Hall's Theorem no matching covers $U$. This is the only such set here.`},

      {id: 'three-triangles', name: 'The matching number', type: 'number',
        prompt: r`A vertex $c$ is joined to one vertex of each of three disjoint triangles. What is the matching number $\alpha'(G)$ of this graph?`,
        figures: [{graph: TRI, caption: r`$c$ and three triangles: order 10`, alt: 'A central vertex c joined by an edge to one vertex of each of three triangles'}],
        answer: 4,
        wrong: {
          5: r`That would be a perfect matching. Delete $c$: three odd components remain, but only one vertex was deleted, so Tutte's condition fails.`,
          3: r`You can do better: match $c$ to the triangle vertex next to it, then use the opposite edge of that triangle.`,
          6: 'A matching of 6 edges would need 12 vertices.'
        },
        hints: ['A triangle can contribute at most one edge of its own to a matching.', 'Can $c$ be matched as well?'],
        explain: r`Each triangle holds at most one matching edge inside it, and $c$ adds at most one more: $\alpha'(G) \le 4$. Matching $c$ into one triangle, the opposite edge of that triangle, and one edge in each of the other two triangles gives 4. There is no perfect matching: $G - c$ has three odd components.`},

      {id: 'regular-hall', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order to prove the Corollary of Hall\'s Theorem. Two steps do not belong.',
        claim: r`**Theorem.** If $G$ is an $r$-regular bipartite graph with $r \ge 1$, then $G$ has a perfect matching.`,
        steps: [
          {id: 's3', text: r`Every vertex of $N(S)$ also has degree $r$, so at most $r|N(S)|$ edges have an end in $N(S)$.`},
          {id: 'x1', text: r`Every vertex of $S$ has $r$ neighbors, so $|N(S)| = r|S|$.`},
          {id: 's1', text: r`Let $U$ and $W$ be the partite sets of $G$, and let $S$ be a nonempty subset of $U$.`},
          {id: 's4', text: r`So $r|S| \le r|N(S)|$, and since $r \ge 1$, $|N(S)| \ge |S|$. By Hall's Theorem, $G$ has a matching that covers $U$.`},
          {id: 'x2', text: r`Every vertex of $N(S)$ is adjacent only to vertices of $S$, so exactly $r|N(S)|$ edges have an end in $N(S)$.`},
          {id: 's2', text: r`Exactly $r|S|$ edges have an end in $S$, and the other end of each of them lies in $N(S)$.`},
          {id: 's5', text: r`Counting the edges from each side gives $r|U| = r|W|$, so $|U| = |W|$, and a matching that covers $U$ is perfect.`}
        ],
        answers: [['s1', 's2', 's3', 's4', 's5'], ['s1', 's3', 's2', 's4', 's5']],
        why: {
          x1: r`Two vertices of $S$ may share neighbors, so $N(S)$ can be smaller than $r|S|$.`,
          x2: r`A vertex of $N(S)$ may also be adjacent to vertices of $U$ outside $S$. That is why the argument says "at most".`
        },
        orderMsg: 'All the right steps are there, but not in a valid order. Choose $S$, count the edges at $S$ and at $N(S)$, compare, and only then conclude.',
        hints: ['Count the edges with one end in $S$ in two ways.'],
        explain: r`The $r|S|$ edges at $S$ all end in $N(S)$, and $N(S)$ has room for at most $r|N(S)|$ edge ends. So $|N(S)| \ge |S|$ for every $S$, and Hall's Theorem applies. Since $|U| = |W|$, covering $U$ means covering everything.`},

      {id: 'true-false', name: 'True or false?', type: 'multi',
        prompt: 'Which of these statements are true?',
        options: [
          'Every maximum matching is maximal.',
          'Every maximal matching is maximum.',
          'A graph with a perfect matching has even order.',
          'Every 3-regular graph has a perfect matching.',
          'Every 3-regular graph without bridges has a perfect matching.',
          'Every graph of even order has a perfect matching.'
        ],
        answer: [0, 2, 4],
        why: {
          1: r`In the path $a, b, c, d$, the matching $\{bc\}$ is maximal (no edge can be added) but not maximum ($\{ab, cd\}$ is larger).`,
          3: r`Some 3-regular graphs with bridges have none. One has 16 vertices: a vertex joined to three copies of $K_4$, each with one edge subdivided. Deleting the central vertex leaves 3 odd components.`,
          5: r`$K_{1,3}$ has order 4, but every edge contains the center, so no matching has more than one edge.`
        },
        missing: 'Another statement in the list is true as well.',
        hints: ['Petersen\'s Theorem needs a hypothesis. Which one?'],
        explain: r`A maximum matching cannot be enlarged, so it is maximal; the converse fails for the path $P_4$. A perfect matching pairs up all the vertices, so the order is even; the converse fails for $K_{1,3}$. Petersen's Theorem needs the graph to be bridgeless.`},

      {id: 'flaw-greedy', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** Every maximal matching is a maximum matching.`,
        options: [
          r`Let $M$ be a maximal matching of $G$: no edge of $G$ can be added to $M$.`,
          r`Suppose $M$ is not maximum. Then $G$ has a matching $M'$ with $|M'| > |M|$.`,
          r`Since $|M'| > |M|$, some edge $e$ of $M'$ is not in $M$.`,
          r`Then $M \cup \{e\}$ is a matching with more edges than $M$.`,
          r`This contradicts the maximality of $M$, so $M$ is maximum.`
        ],
        answer: 3,
        why: {
          0: 'This is the definition of a maximal matching.',
          1: 'This sets up a proof by contradiction correctly.',
          2: r`True: $M'$ has more edges than $M$, so not all of them can be in $M$.`,
          4: 'This would follow from the line before. Look earlier.'
        },
        hints: [r`The edge $e$ is independent of the other edges of $M'$. Is it independent of the edges of $M$?`],
        explain: r`The edge $e$ may share a vertex with an edge of $M$, and then $M \cup \{e\}$ is not a matching. In the path $a, b, c, d$ with $M = \{bc\}$ and $M' = \{ab, cd\}$, both edges of $M'$ meet $bc$. Berge's Theorem gives the correct test: look for an augmenting path, not for a single edge.`}
    ]
  });
}

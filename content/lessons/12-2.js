/* Lesson 12.2 Distant Vertices (Chartrand & Zhang, Section 12.2).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const at = list => list.map(([id, x, y, label]) => label === undefined ? {id, x, y} : {id, x, y, label});
  const ed = s => s.split(' ').map(e => [e[0], e[1]]);
  const ring = (ids, rad = 0.5, start = -90) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    return {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
  });

  // Idea 1: the wheel C5 + K1; its periphery is the rim.
  const WHEEL = {square: true, ratio: 0.75, vertices: ring(['a', 'b', 'c', 'd', 'e']).concat([{id: 'h', x: 0.5, y: 0.5}]),
    edges: ed('ab bc cd de ea ha hb hc hd he')};
  // Idea 2: K4 - e. b and c have eccentricity 1; c is an eccentric vertex of b.
  const DIAMOND = {square: true, ratio: 0.75, vertices: at([['a', 0.5, 0], ['b', 0, 0.5], ['c', 1, 0.5], ['d', 0.5, 1]]), edges: ed('ab ac bc bd cd')};
  // Idea 3: C6 with a pendant x; x is a boundary vertex of u but not an eccentric vertex of u.
  const HEXP = {square: true, ratio: 0.75, vertices: ring(['u', 'a', 'b', 'c', 'd', 'e'], 0.42).concat([{id: 'x', x: 1, y: 0.04}]),
    edges: ed('ua ab bc cd de eu ax')};

  // Exercises 1 to 3: one graph, with the vertex u marked.
  const G8 = {ratio: 0.62, colors: {u: 2}, vertices: at([['a', 0, 0], ['b', 0.5, 0], ['u', 1, 0], ['c', 0, 0.5], ['d', 0.5, 0.5], ['e', 1, 0.5], ['f', 0, 1], ['g', 1, 1]]),
    edges: ed('ac ab ad fd bd bu dg ue eg')};
  const G8alt = 'Eight vertices in three rows: a, b, u on top; c, d, e in the middle; f and g at the bottom. Edges ab, bu, ac, ad, bd, df, dg, ue, eg. The vertex u is yellow';
  // Exercise 5: the path abcd, with two spare vertices.
  const PATH = {ratio: 0.55, vertices: at([['a', 0, 0.9], ['b', 0.33, 0.9], ['c', 0.67, 0.9], ['d', 1, 0.9], ['e', 0.3, 0.1], ['f', 0.7, 0.1]]), edges: ed('ab bc cd')};

  const gOf = s => ({V: s.vertices.map(v => String(v.id)), E: s.edges.map(GW.edgeKey)});
  const g8 = gOf(G8), du = GW.G.dists(g8, 'u'), ecc8 = GW.G.ecc(g8);
  const diam8 = Math.max(...Object.values(ecc8));
  const nb = v => GW.G.nbrs(g8, v);
  const eccOfU = g8.V.filter(v => v !== 'u' && du[v] === ecc8.u);
  const bndOfU = g8.V.filter(v => v !== 'u' && nb(v).every(w => du[w] <= du[v]));
  const periph = g8.V.filter(v => ecc8[v] === diam8);
  const self = r`An eccentric or boundary vertex of $u$ is another vertex, so $u$ itself does not count.`;

  GW.addLesson({
    id: '12-2',
    sec: '12.2',
    title: 'Distant Vertices',

    ideas: [
      {title: 'The periphery',
        body: r`
          A vertex $v$ is **peripheral** if $e(v) = \operatorname{diam}(G)$, and the subgraph induced by the peripheral vertices is the **periphery** $\operatorname{Per}(G)$. Unlike the center, not every graph is a periphery.

          **Theorem (Bielak and Sysło).** A graph $H$ is the periphery of some connected graph if and only if every vertex of $H$ has eccentricity 1 or no vertex of $H$ has eccentricity 1.

          In other words: $H$ is complete, or no vertex of $H$ is adjacent to all the other vertices of $H$.

          *One direction.* If $H$ is complete, then $\operatorname{Per}(H) = H$. If no vertex of $H$ is adjacent to all the others, join a new vertex $w$ to every vertex of $H$. Then $e(w) = 1$, and every vertex of $H$ has a nonneighbor in $H$, at distance 2 through $w$. So the vertices of $H$ are exactly the peripheral ones. The other direction is a proof you will put in order.

          So among trees of order $n \ge 3$, only the star $K_{1,n-1}$ is not a periphery.`,
        figures: [{graph: WHEEL, dist: true, caption: r`$C_5$ with a new vertex $h$ joined to all of it. Tap "Show every eccentricity".`, alt: 'A wheel: the 5-cycle a, b, c, d, e with a hub h joined to all five'}]},

      {title: 'Eccentric vertices',
        body: r`
          A vertex $v$ is an **eccentric vertex** of $u$ if $d(u, v) = e(u)$: no vertex is farther from $u$ than $v$. The subgraph induced by the vertices that are eccentric vertices of some vertex is the **eccentric subgraph** $\operatorname{Ecc}(G)$.

          Every peripheral vertex $u$ has an eccentric vertex $v$, and $e(v) \ge d(v, u) = e(u) = \operatorname{diam}(G)$. So **an eccentric vertex of a peripheral vertex is peripheral**, and $\operatorname{Per}(G) \subseteq \operatorname{Ecc}(G)$ (as sets of vertices).

          But an eccentric vertex need not be peripheral. In $K_4 - e$ below, $e(b) = 1$, so every other vertex is an eccentric vertex of $b$, including $c$. Yet $e(c) = 1 < 2 = \operatorname{diam}$.`,
        figures: [{graph: DIAMOND, dist: true, caption: r`$K_4 - e$: tap $b$.`, alt: 'K4 minus an edge: a on top, b on the left, c on the right, d at the bottom; edges ab, ac, bc, bd, cd, with a and d not adjacent'}]},

      {title: 'Boundary vertices',
        body: r`
          A vertex $v$ is a **boundary vertex** of $u$ if no neighbor of $v$ is farther from $u$ than $v$ is: $d(u, w) \le d(u, v)$ for every neighbor $w$ of $v$. Walking away from $u$, you cannot go on past $v$. The subgraph induced by the vertices that are boundary vertices of some vertex is the **boundary** $\partial(G)$ (Chartrand, Erwin, Johns and Zhang, 2003).

          An eccentric vertex of $u$ has no neighbor farther from $u$, so it is a boundary vertex of $u$. Hence
          $$\operatorname{Per}(G) \subseteq \operatorname{Ecc}(G) \subseteq \partial(G)$$
          as sets of vertices. Every nontrivial connected graph has at least two boundary vertices, and in a tree the boundary vertices are exactly the end-vertices.

          In the figure, $e(u) = 3$ and the only eccentric vertex of $u$ is $c$. But $x$, at distance 2, is also a boundary vertex of $u$: its only neighbor is closer to $u$.`,
        figures: [{graph: HEXP, dist: true, caption: r`Tap $u$: $x$ is a boundary vertex of $u$.`, alt: 'A 6-cycle u, a, b, c, d, e with an extra vertex x hanging from a'}]}
    ],

    exercises: [
      {id: 'per-tap', name: 'The periphery', type: 'pick', pick: 'vertices',
        prompt: r`Tap all the **peripheral** vertices of this graph.`,
        graph: G8, alt: G8alt,
        answer: periph,
        check(sel) {
          const x = sel.find(v => !periph.includes(v));
          if (x) return `$e(${x}) = ${ecc8[x]}$, but $\\operatorname{diam}(G) = ${diam8}$. So $${x}$ is not peripheral${GW.G.deg(g8, x) === 1 ? ', even though it is an end-vertex' : ''}.`;
          if (sel.length < periph.length) return 'Those are peripheral, but there is another peripheral vertex.';
          return true;
        },
        hints: ['First find the diameter: which two vertices are farthest apart?', r`$d(c, e) = 4$. Is any other vertex 4 away from something?`],
        explain: r`$\operatorname{diam}(G) = 4$, reached only by $c$ and $e$ ($c, a, b, u, e$ or $c, a, d, g, e$). The end-vertex $f$ has eccentricity 3, so not every end-vertex is peripheral.`},

      {id: 'ecc-tap', name: 'Eccentric vertices of u', type: 'pick', pick: 'vertices',
        prompt: r`Tap all the **eccentric vertices of $u$**.`,
        graph: G8, alt: G8alt,
        answer: eccOfU,
        check(sel) {
          if (sel.includes('u')) return self;
          const x = sel.find(v => !eccOfU.includes(v));
          if (x) return `$d(u, ${x}) = ${du[x]}$, but $e(u) = ${ecc8.u}$. An eccentric vertex of $u$ is as far from $u$ as possible.`;
          if (sel.length < eccOfU.length) return `There is another vertex at distance ${ecc8.u} from $u$.`;
          return true;
        },
        hints: [r`Find $e(u)$ first.`, r`$e(u) = 3$. Which vertices are 3 away from $u$?`],
        explain: r`$e(u) = 3$, and the vertices at distance 3 from $u$ are $c$ and $f$. $c$ is peripheral, but $f$ is not ($e(f) = 3$): an eccentric vertex need not be peripheral.`},

      {id: 'bnd-tap', name: 'Boundary vertices of u', type: 'pick', pick: 'vertices',
        prompt: r`Tap all the **boundary vertices of $u$**: vertices $v$ with no neighbor farther from $u$ than $v$.`,
        graph: G8, alt: G8alt,
        answer: bndOfU,
        check(sel) {
          if (sel.includes('u')) return self;
          const x = sel.find(v => !bndOfU.includes(v));
          if (x) { const w = nb(x).find(y => du[y] > du[x]); return `$${x}$ is ${du[x]} away from $u$, but its neighbor $${w}$ is farther, ${du[w]} away. So $${x}$ is not a boundary vertex of $u$.`; }
          if (sel.length < bndOfU.length) return r`Those are boundary vertices of $u$, but there is another. Look beyond the eccentric vertices of $u$.`;
          return true;
        },
        hints: [r`Write the distance from $u$ next to each vertex. A boundary vertex has no neighbor with a larger number.`, r`Look at $g$: it is 2 away from $u$. How far are its neighbors?`],
        explain: r`The boundary vertices of $u$ are $c$ and $f$ (the eccentric vertices, at distance 3) and also $g$: it is 2 away from $u$, and its neighbors $d$ and $e$ are 2 and 1 away. So $g$ is a boundary vertex of $u$ without being an eccentric vertex of $u$.`},

      {id: 'which-per', name: 'Which graphs are peripheries?', type: 'multi',
        prompt: 'Which of these graphs are the periphery of some connected graph?',
        options: [r`$P_4$`, r`$K_{1,3}$`, r`$C_5$`, r`$K_4$`, r`$P_3$`, r`$2K_2$ (two disjoint edges)`, r`$K_4 - e$`],
        answer: [0, 2, 3, 5],
        why: {
          1: r`The center of $K_{1,3}$ is adjacent to all the other vertices, but $K_{1,3}$ is not complete.`,
          4: r`The middle vertex of $P_3$ is adjacent to both others, but $P_3$ is not complete.`,
          6: r`The two vertices of degree 3 in $K_4 - e$ are adjacent to all the others, but $K_4 - e$ is not complete.`
        },
        missing: 'Another graph in the list is a periphery as well.',
        hints: [r`Use the theorem: $H$ must be complete, or have no vertex adjacent to all the others.`],
        explain: r`$K_4$ is complete. In $P_4$, $C_5$ and $2K_2$ no vertex is adjacent to all the others, so joining one new vertex to everything makes each of them a periphery. $K_{1,3}$, $P_3$ and $K_4 - e$ have such a vertex and are not complete.`},

      {id: 'build-per', name: 'Make a periphery', type: 'build',
        prompt: r`Add edges so that the **periphery** of your graph is exactly the path $a\,b\,c\,d$. You may use the vertices $e$ and $f$, but you do not have to; a vertex with no edges is left out of the graph.`,
        graph: PATH, alt: 'The path a, b, c, d along the bottom, and two spare vertices e and f above it',
        answer: [['e', 'a'], ['e', 'b'], ['e', 'c'], ['e', 'd']],
        check(g, A) {
          const P = ['a', 'b', 'c', 'd'];
          if (g.E.some(k => k.split('|').every(x => P.includes(x)) && !['a|b', 'b|c', 'c|d'].includes(k))) return r`Leave the path as it is: an edge among $a, b, c, d$ changes the graph they induce, and that has to be the path $a\,b\,c\,d$.`;
          const V = g.V.filter(v => P.includes(v) || g.E.some(k => k.split('|').includes(v)));
          const h = {V, E: g.E};
          if (A.components(h) > 1) return 'Your graph is not connected, so its distances are not all defined. Join every vertex you use to the rest.';
          const e = A.ecc(h), dm = Math.max(...Object.values(e)), per = V.filter(v => e[v] === dm);
          if (A.sameSet(per, P)) return true;
          return `The peripheral vertices of your graph are ${GW.andList(per.map(v => '$' + v + '$'))}, with eccentricity ${dm}. ${per.some(v => !P.includes(v)) ? 'Only $a, b, c, d$ should be peripheral.' : 'All four of $a, b, c, d$ should be peripheral.'}`;
        },
        hints: [r`No vertex of $P_4$ is adjacent to all the others. Look at the construction in Idea 1.`, r`Join $e$ to all four of $a, b, c, d$.`],
        explain: r`Join $e$ to $a, b, c, d$ (this is $P_4 + K_1$). Then $e(e) = 1$, and each of $a, b, c, d$ has a vertex of the path at distance 2, so all four have eccentricity 2, the diameter.`},

      {id: 'per-proof', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order to prove the theorem. Two steps do not belong.',
        claim: r`**Theorem.** Let $H$ be a graph that is not complete, with a vertex $v$ adjacent to all the other vertices of $H$. Then $H$ is not the periphery of any connected graph.`,
        steps: [
          {id: 's3', text: r`Then $e(w) \ge d(v, w) = d$, so $e(w) = d$ and $w$ is peripheral as well: $w$ is a vertex of $H$.`},
          {id: 'x1', text: r`Every peripheral vertex of $G$ is adjacent to all the other vertices of $H$.`},
          {id: 's1', text: r`Suppose $H = \operatorname{Per}(G)$ for a connected graph $G$, and let $d = \operatorname{diam}(G)$.`},
          {id: 's5', text: r`So every two vertices of $G$ are adjacent: $G$ is complete, and $\operatorname{Per}(G) = G$ is complete.`},
          {id: 's2', text: r`The vertex $v$ is peripheral, so $e(v) = d$, and there is a vertex $w$ with $d(v, w) = d$.`},
          {id: 'x2', text: r`So $d = 2$, since $H$ is not complete.`},
          {id: 's4', text: r`Since $v$ is adjacent to every other vertex of $H$, it is adjacent to $w$, so $d = d(v, w) = 1$.`},
          {id: 's6', text: r`This contradicts the assumption that $H$ is not complete.`}
        ],
        answers: [['s1', 's2', 's3', 's4', 's5', 's6']],
        why: {
          x1: r`Nothing says so. Only $v$ is known to be adjacent to all the other vertices of $H$.`,
          x2: r`The argument shows $d = 1$, not 2: $v$ is adjacent to its eccentric vertex $w$.`
        },
        orderMsg: 'All the right steps are there, but not in a valid order. Suppose H is a periphery, find a vertex w far from v, show w is in H, then conclude that the diameter is 1.',
        hints: [r`Start from $v$: it is peripheral, so some vertex is $\operatorname{diam}(G)$ away from it.`, 'An eccentric vertex of a peripheral vertex is peripheral (Idea 2).'],
        explain: r`If $H = \operatorname{Per}(G)$, then $v$ is peripheral and so is its eccentric vertex $w$. Both lie in $H$, so they are adjacent and $\operatorname{diam}(G) = 1$. Then $G$ is complete and so is its periphery, contradicting the assumption on $H$.`},

      {id: 'flaw-ecc', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** Every eccentric vertex of a connected graph is peripheral.`,
        options: [
          r`Let $v$ be an eccentric vertex of a vertex $u$, so $d(u, v) = e(u)$.`,
          r`Then $e(v) \ge d(v, u) = e(u)$.`,
          r`Since $e(u) = \operatorname{diam}(G)$, this gives $e(v) \ge \operatorname{diam}(G)$.`,
          r`So $e(v) = \operatorname{diam}(G)$, and $v$ is peripheral.`
        ],
        answer: 2,
        why: {
          0: 'This is the definition of an eccentric vertex.',
          1: 'This is true: the eccentricity of v is at least its distance to u.',
          3: 'This would follow from the line before. Look earlier.'
        },
        hints: [r`Is every vertex $u$ peripheral?`],
        explain: r`Nothing says $u$ is peripheral. The argument is correct when it is, and then it shows that an eccentric vertex of a peripheral vertex is peripheral. In general the claim fails: in $K_4 - e$, a vertex of degree 3 is an eccentric vertex of the other one but has eccentricity 1, while the diameter is 2. In the graph of the earlier exercises, $f$ is an eccentric vertex of $u$ but not peripheral.`}
    ]
  });
}

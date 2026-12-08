/* Lesson 3.2 Isomorphism as a Relation (Chartrand & Zhang, Section 3.2).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const ring = (ids, rad = 0.5, start = -90) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    return {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a), label: ''};
  });
  const cyc = ids => ids.map((a, i) => [a, ids[(i + 1) % ids.length]]);

  // Idea 2: one drawing from each of the eleven isomorphism classes of order 4 (corners p, q, r, s).
  const corners = [{id: 'p', x: 0, y: 0, label: ''}, {id: 'q', x: 1, y: 0, label: ''}, {id: 'r', x: 1, y: 1, label: ''}, {id: 's', x: 0, y: 1, label: ''}];
  const four = [[], ['pq'], ['pq', 'rs'], ['pq', 'qr'], ['pq', 'qr', 'pr'], ['pq', 'pr', 'ps'], ['pq', 'qr', 'rs'],
    ['pq', 'qr', 'rs', 'ps'], ['pq', 'qr', 'pr', 'rs'], ['pq', 'qr', 'rs', 'ps', 'pr'], ['pq', 'qr', 'rs', 'ps', 'pr', 'qs']];
  const order4 = four.map(es => ({graph: {square: true, ratio: 1, vertices: corners, edges: es}, caption: `size ${es.length}`, small: true, alt: `A graph of order 4 and size ${es.length}`}));

  // Idea 3: P4 and its complement (same vertex positions), C5 and its complement.
  const abcd = [{id: 'a', x: 0, y: 0}, {id: 'b', x: 1, y: 0}, {id: 'c', x: 1, y: 1}, {id: 'd', x: 0, y: 1}];
  const five = ['0', '1', '2', '3', '4'];

  // Exercise 1: the house, and three drawings to compare with it.
  const HOUSE = {square: true, ratio: 1, vertices: [
    {id: 't', x: 0.5, y: 0, label: ''}, {id: 'p', x: 0.08, y: 0.42, label: ''}, {id: 'q', x: 0.92, y: 0.42, label: ''},
    {id: 'r', x: 0.92, y: 1, label: ''}, {id: 's', x: 0.08, y: 1, label: ''}], edges: ['tp', 'tq', 'pq', 'qr', 'rs', 'ps']};
  const DA = {square: true, ratio: 1, vertices: ring(five), edges: cyc(five).concat([['0', '2']])};
  const DB = {square: true, ratio: 1, vertices: [
    {id: 'x', x: 0.25, y: 0, label: ''}, {id: 'y', x: 0.75, y: 0, label: ''},
    {id: 'p', x: 0, y: 1, label: ''}, {id: 'q', x: 0.5, y: 1, label: ''}, {id: 'r', x: 1, y: 1, label: ''}],
    edges: ['xp', 'xq', 'xr', 'yp', 'yq', 'yr']};
  const pos = ring(['p', 'r', 't', 'q', 's']);
  const DC = {square: true, ratio: 1, vertices: pos, edges: ['pq', 'qr', 'rs', 'ps', 'tp', 'tq']};

  GW.addLesson({
    id: '3-2',
    sec: '3.2',
    title: 'Isomorphism as a Relation',

    ideas: [
      {title: 'An equivalence relation',
        body: r`
          **Theorem.** Isomorphism is an equivalence relation on graphs. That is, for all graphs $F$, $G$ and $H$:

          - **reflexive:** $G \cong G$;
          - **symmetric:** if $G \cong H$, then $H \cong G$;
          - **transitive:** if $F \cong G$ and $G \cong H$, then $F \cong H$.

          For reflexivity, the identity map on $V(G)$ is an isomorphism from $G$ to itself. For symmetry, if $\varphi$ is an isomorphism from $G$ to $H$, then its inverse $\varphi^{-1}$ is an isomorphism from $H$ to $G$. For transitivity, compose the two isomorphisms. You will check the details of the last two in the practice.`},

      {title: 'Isomorphism classes',
        body: r`
          Because $\cong$ is an equivalence relation, it splits all graphs into **isomorphism classes**: two graphs lie in the same class exactly when they are isomorphic.

          When we speak of "the" path $P_4$, or say there are eleven graphs of order 4, we mean classes. A drawing without vertex names stands for a whole class. Here is one drawing from each of the eleven classes of order 4:`,
        figures: order4,
        after: r`Count them by size: $1, 1, 2, 3, 2, 1, 1$. The list reads the same backwards, because taking complements pairs each class of size $m$ with a class of size $6 - m$ (Section 3.1).`},

      {title: 'Self-complementary graphs',
        body: r`
          A graph $G$ is **self-complementary** if $G \cong \overline{G}$. The path $P_4$ is one: its complement, drawn on the same vertices, is again a path.`,
        figures: [
          {graph: {square: true, ratio: 1, vertices: abcd, edges: ['ab', 'bc', 'cd']}, caption: r`$P_4$`, small: true, alt: 'Path a, b, c, d'},
          {graph: {square: true, ratio: 1, vertices: abcd, edges: ['ac', 'ad', 'bd']}, caption: r`$\overline{P_4}$`, small: true, alt: 'Its complement: path c, a, d, b'},
          {graph: {square: true, ratio: 1, vertices: ring(five), edges: cyc(five)}, caption: r`$C_5$`, small: true, alt: 'Pentagon'},
          {graph: {square: true, ratio: 1, vertices: ring(five), edges: [['0', '2'], ['2', '4'], ['4', '1'], ['1', '3'], ['3', '0']]}, caption: r`$\overline{C_5}$`, small: true, alt: 'Pentagram'}
        ],
        after: r`
          $\overline{P_4}$ is the path $c, a, d, b$, so $a \to c$, $b \to a$, $c \to d$, $d \to b$ is an isomorphism from $P_4$ to $\overline{P_4}$. The complement of the pentagon $C_5$ is a pentagram, which is again a 5-cycle.

          Self-complementary graphs are rare: there are none of order 2 or 3, exactly one of order 4 ($P_4$), and two of order 5 ($C_5$ and one more). Which orders are possible at all? The practice starts on that question.`}
    ],

    exercises: [
      {id: 'same-class', name: 'Same class?', type: 'multi',
        prompt: r`Which of the drawings A, B and C are isomorphic to the first graph? Select all that apply.`,
        figures: [
          {graph: HOUSE, caption: 'The graph', small: true, alt: 'A 4-cycle with a triangle on its top edge'},
          {graph: DA, caption: 'A', small: true, alt: 'Drawing A'},
          {graph: DB, caption: 'B', small: true, alt: 'Drawing B'},
          {graph: DC, caption: 'C', small: true, alt: 'Drawing C'}
        ],
        options: ['A', 'B', 'C'],
        answer: [0, 2],
        why: {1: r`B has the same order, size and degree sequence, but it contains no triangle: it is $K_{2,3}$, which is bipartite. The first graph contains a triangle.`},
        missing: 'Another drawing is also isomorphic to the first graph. Look for a triangle that shares an edge with a 4-cycle.',
        hints: ['All four drawings have order 5 and size 6. Compare degree sequences, then look for triangles.', 'The first graph is a 4-cycle with a triangle on one of its edges. Find that shape in each drawing.'],
        explain: r`A is a 5-cycle with one chord; the chord cuts it into a triangle and a 4-cycle that share an edge, which is exactly the first graph. C is the same graph again, drawn with crossings. B is $K_{2,3}$: it has the same degree sequence $3, 3, 2, 2, 2$ but no triangle, so it lies in a different isomorphism class.`},

      {id: 'symmetry-gap', name: 'Find the gap', type: 'choice', numbered: true,
        prompt: r`The claim is **true**, but the argument below is not a valid proof. Tap the first line that is wrong.`,
        claim: r`**Claim.** If $G \cong H$, then $H \cong G$.`,
        options: [
          r`Suppose $G \cong H$, and let $\varphi: V(G) \to V(H)$ be an isomorphism.`,
          r`To show $H \cong G$, we need a bijection from $V(H)$ to $V(G)$ that preserves adjacency and nonadjacency.`,
          r`The map $\varphi$ is such a bijection, because $uv \in E(G)$ if and only if $\varphi(u)\varphi(v) \in E(H)$.`,
          r`Therefore $H \cong G$.`
        ],
        answer: 2,
        why: {
          0: 'This is the right way to start.',
          1: 'This is exactly what the definition asks for.',
          3: 'This would follow if the previous line were right. Look earlier.'
        },
        hints: [r`Which set is the domain of $\varphi$? Which set must the domain of the needed bijection be?`],
        explain: r`$\varphi$ goes the wrong way: it maps $V(G)$ to $V(H)$. The right map is $\varphi^{-1}: V(H) \to V(G)$, which is a bijection. For $x, y \in V(H)$, put $u = \varphi^{-1}(x)$ and $v = \varphi^{-1}(y)$; then $xy = \varphi(u)\varphi(v) \in E(H)$ if and only if $uv \in E(G)$, that is, $\varphi^{-1}(x)\varphi^{-1}(y) \in E(G)$. A true conclusion does not make an argument correct.`},

      {id: 'transitive-proof', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order to prove transitivity. Two steps do not belong.',
        claim: r`**Theorem.** If $F \cong G$ and $G \cong H$, then $F \cong H$.`,
        steps: [
          {id: 's3', text: r`For all vertices $u, v$ of $F$: $uv \in E(F) \iff \varphi(u)\varphi(v) \in E(G) \iff \theta(\varphi(u))\,\theta(\varphi(v)) \in E(H)$.`},
          {id: 'x1', text: r`The composition $\varphi \circ \theta$ is a bijection from $V(F)$ to $V(H)$.`},
          {id: 's1', text: r`Let $\varphi: V(F) \to V(G)$ and $\theta: V(G) \to V(H)$ be isomorphisms.`},
          {id: 's4', text: r`So $\theta \circ \varphi$ is an isomorphism from $F$ to $H$, and $F \cong H$.`},
          {id: 'x2', text: r`$F$ and $G$ have the same order, and so do $G$ and $H$. So $F$ and $H$ have the same order, and $F \cong H$.`},
          {id: 's2', text: r`The composition $\theta \circ \varphi$, given by $(\theta \circ \varphi)(u) = \theta(\varphi(u))$, is a bijection from $V(F)$ to $V(H)$, since a composition of bijections is a bijection.`}
        ],
        answers: [['s1', 's2', 's3', 's4'], ['s1', 's3', 's2', 's4']],
        why: {
          x1: r`$\varphi \circ \theta$ means "first $\theta$, then $\varphi$". But $\theta$ is defined on $V(G)$, not on $V(F)$, and $\varphi$ is not defined on $V(H)$. The composition that makes sense here is $\theta \circ \varphi$.`,
          x2: 'Having the same order does not make two graphs isomorphic. The proof needs a bijection that preserves adjacency and nonadjacency.'
        },
        orderMsg: 'All the right steps are there, but the conclusion must come last, and the isomorphisms must be named first.',
        hints: [r`Name the two isomorphisms first, then combine them into one map from $V(F)$ to $V(H)$.`, 'Two steps are wrong: one composes the maps in the wrong order, and one uses order alone.'],
        explain: r`Compose the isomorphisms: $\theta \circ \varphi$ is a bijection, and it preserves adjacency and nonadjacency because each of $\varphi$ and $\theta$ does. The second and third steps can come in either order.`},

      {id: 'sc-size', name: 'How many edges?', type: 'number',
        prompt: r`A self-complementary graph has order 8. What is its size?`,
        answer: 14,
        wrong: {28: r`$\binom{8}{2} = 28$ is the size of $K_8$. The graph and its complement share these 28 pairs between them.`},
        hints: [r`Isomorphic graphs have the same size, so $G$ and $\overline{G}$ have the same number of edges.`, r`Every one of the $\binom{8}{2}$ pairs of vertices is an edge of exactly one of $G$ and $\overline{G}$.`],
        explain: r`Every pair of vertices is an edge of exactly one of $G$ and $\overline{G}$, so their sizes add up to $\binom{8}{2} = 28$. Since $G \cong \overline{G}$, the sizes are equal, so each is 14. The same argument shows that a self-complementary graph of order $n$ has size $n(n-1)/4$.`},

      {id: 'sc-order-6', name: 'Order 6?', type: 'choice',
        prompt: r`Is there a self-complementary graph of order 6? Choose the correct answer **and** reason.`,
        options: [
          r`Yes: the path $P_6$ is isomorphic to its complement.`,
          r`No: a self-complementary graph must have odd order, and 6 is even.`,
          r`No: such a graph and its complement would have the same size, and their sizes add up to $\binom{6}{2} = 15$, which is odd.`,
          r`We cannot tell without checking every graph of order 6.`
        ],
        answer: 2,
        why: {
          0: r`$P_6$ has 5 edges, and its complement has $15 - 5 = 10$, so they are not isomorphic.`,
          1: r`$P_4$ is self-complementary and has order 4, so even orders are possible.`,
          3: 'One invariant, the size, rules out every graph of order 6 at once. No search is needed.'
        },
        hints: ['Use your answer to the previous exercise: what would the size have to be?'],
        explain: r`Such a graph would have size $15/2$, which is not a whole number. So no graph of order 6 is self-complementary. In the end-of-unit proof you will find exactly which orders allow a whole number here.`},

      {id: 'build-sc', name: 'Build one', type: 'build',
        prompt: r`Build a self-complementary graph of order 4. As you add edges, its complement appears on the right.`,
        canvasCaption: 'Your graph', complementCaption: 'Its complement', showComplement: true,
        graph: {square: true, ratio: 1, showDeg: true, vertices: [{id: 'a', x: 0, y: 0}, {id: 'b', x: 1, y: 0}, {id: 'c', x: 1, y: 1}, {id: 'd', x: 0, y: 1}], edges: []},
        alt: 'Four vertices a, b, c, d: tap two vertices to join them',
        answer: [['a', 'b'], ['b', 'c'], ['c', 'd']],
        check(g, A) {
          const m = g.E.length;
          if (m !== 3) return r`A self-complementary graph of order 4 has exactly half of the $\binom{4}{2} = 6$ possible edges. Yours has ${m}.`;
          const ds = g.V.map(v => A.deg(g, v)).sort((x, y) => y - x);
          const cs = g.V.map(v => 3 - A.deg(g, v)).sort((x, y) => y - x);
          if (ds.join() !== cs.join()) return `Your graph has degree sequence $${ds.join(', ')}$, but its complement has degree sequence $${cs.join(', ')}$. So they are not isomorphic.`;
          const comp = {V: g.V, E: []};
          for (let i = 0; i < g.V.length; i++) for (let j = i + 1; j < g.V.length; j++) if (!A.adj(g, g.V[i], g.V[j])) comp.E.push(GW.ekey(g.V[i], g.V[j]));
          return A.isomorphic(g, comp) ? true : 'Your graph is not isomorphic to its complement.';
        },
        hints: ['How many edges must it have? Use the argument from the exercise on order 8.', 'Try a path.'],
        explain: r`The path $a, b, c, d$ works: its complement has edges $ac, ad, bd$, which form the path $c, a, d, b$. Up to isomorphism it is the only one. The other graphs of order 4 and size 3 are $K_3$ with an isolated vertex and the star $K_{1,3}$, and each is the complement of the other.`}
    ]
  });
}

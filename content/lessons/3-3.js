/* Lesson 3.3 Excursion: Graphs and Groups (Chartrand & Zhang, Section 3.3).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const ring = (ids, rad = 0.5, start = -90) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    return {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
  });
  const cyc = ids => ids.map((a, i) => [a, ids[(i + 1) % ids.length]]);

  // Idea 1: P4. Idea 3: K4 minus an edge (a, c of degree 3; b, d of degree 2).
  const P4 = {ratio: 0.3, vertices: [{id: 'a', x: 0, y: 0.5}, {id: 'b', x: 1 / 3, y: 0.5}, {id: 'c', x: 2 / 3, y: 0.5}, {id: 'd', x: 1, y: 0.5}], edges: ['ab', 'bc', 'cd']};
  const DIAMOND = {square: true, ratio: 0.7, vertices: [{id: 'a', x: 0.5, y: 0}, {id: 'b', x: 0, y: 0.5}, {id: 'c', x: 0.5, y: 1}, {id: 'd', x: 1, y: 0.5}], edges: ['ab', 'ad', 'cb', 'cd', 'ac']};

  // Exercise 1: the house graph of Section 3.2, drawn on a pentagon with crossings.
  const G1 = {square: true, ratio: 0.85, vertices: ring(['a', 'b', 'c', 'd', 'e']), edges: ['ad', 'bd', 'be', 'ae', 'ac', 'cd']};
  // Exercise 2: a path a, ..., e with a pendant vertex f at its middle.
  const SPIDER = {ratio: 0.42, vertices: [{id: 'a', x: 0, y: 0.1}, {id: 'b', x: 0.25, y: 0.1}, {id: 'c', x: 0.5, y: 0.1}, {id: 'd', x: 0.75, y: 0.1}, {id: 'e', x: 1, y: 0.1}, {id: 'f', x: 0.5, y: 0.95}],
    edges: ['ab', 'bc', 'cd', 'de', 'cf']};
  const five = ['1', '2', '3', '4', '5'];
  const C5 = {square: true, ratio: 0.7, vertices: ring(five), edges: cyc(five)};
  const STAR = {square: true, ratio: 0.7, vertices: [{id: 'c', x: 0.5, y: 0.62, label: ''}, {id: 'x', x: 0.5, y: 0, label: ''}, {id: 'y', x: 0.02, y: 0.95, label: ''}, {id: 'z', x: 0.98, y: 0.95, label: ''}], edges: ['cx', 'cy', 'cz']};

  GW.addLesson({
    id: '3-3',
    sec: '3.3',
    title: 'Excursion: Graphs and Groups',
    blurb: 'An optional excursion, as in the book: the symmetries of a graph.',

    ideas: [
      {title: 'Automorphisms',
        body: r`
          This section is an optional excursion, as in the book. It connects graphs with groups.

          An **automorphism** of a graph $G$ is an isomorphism from $G$ to itself: a permutation $\varphi$ of $V(G)$ such that
          $$uv \in E(G) \quad\text{if and only if}\quad \varphi(u)\varphi(v) \in E(G).$$
          Automorphisms are the symmetries of a graph. The path $P_4$ has exactly two: the identity, and the reversal $a \to d$, $b \to c$, $c \to b$, $d \to a$.`,
        figures: [{graph: P4, caption: r`$P_4$`, alt: 'Path a, b, c, d'}],
        after: r`An automorphism depends only on which vertices are adjacent, not on a drawing. A graph can have symmetries that a particular drawing hides.`},

      {title: 'The automorphism group',
        body: r`
          Write $\operatorname{Aut}(G)$ for the set of all automorphisms of $G$. By Section 3.2:

          - the identity is an automorphism;
          - the composition of two automorphisms is an automorphism;
          - the inverse of an automorphism is an automorphism.

          Composition of functions is also associative. A set with an associative operation, an identity element and an inverse for each element is a **group**, so $\operatorname{Aut}(G)$ is a group under composition: the **automorphism group** of $G$.

          Two extremes: every permutation of $V(K_n)$ is an automorphism, so $K_n$ has $n!$ automorphisms. A path $P_n$ with $n \ge 2$ has exactly two.`},

      {title: 'Counting automorphisms',
        body: r`
          An automorphism sends each vertex to a vertex of the **same degree** (you will choose the reason in the practice), and adjacent vertices to adjacent vertices. These two facts usually pin it down.

          In the graph below, $a$ and $c$ are the only vertices of degree 3, so an automorphism either fixes both or swaps them. In the same way it fixes or swaps $b$ and $d$. Each of the $2 \cdot 2 = 4$ choices preserves adjacency and nonadjacency, so this graph has exactly 4 automorphisms.`,
        figures: [{graph: DIAMOND, caption: r`$K_4$ minus the edge $bd$`, alt: 'Four vertices: a top, b left, c bottom, d right; every pair adjacent except b and d'}]}
    ],

    exercises: [
      {id: 'find-auto', name: 'Find a symmetry', type: 'match', notIdentity: true,
        prompt: r`Find an automorphism of $G$ other than the identity: pair each vertex with the vertex it goes to.`,
        G: G1, H: G1, capG: r`$G$: tap a vertex`, capH: r`$G$: tap where it goes`,
        altG: 'Graph G on a, b, c, d, e: tap a vertex', altH: 'The same graph G: tap where the vertex goes',
        note: 'Tap a vertex on the left, then the vertex it goes to on the right. Each vertex shows its partner in a yellow label.',
        answer: {a: 'd', d: 'a', b: 'e', e: 'b', c: 'c'},
        hints: [r`$a$ and $d$ are the only vertices of degree 3, so an automorphism either fixes both or swaps them.`, r`Try swapping $a$ and $d$. Vertex $c$ is adjacent to both; where must it go?`],
        explain: r`The only automorphism other than the identity is $a \to d$, $d \to a$, $b \to e$, $e \to b$, $c \to c$. In fact $G$ is the house graph from Section 3.2 drawn with crossings: $c$ is the top of the roof, and this automorphism is the left-right reflection of the house. The obvious mirror image of this drawing is **not** an automorphism.`},

      {id: 'fixed', name: 'Fixed by every symmetry', type: 'pick', pick: 'vertices',
        prompt: r`Tap every vertex that **every** automorphism of this graph sends to itself.`,
        graph: SPIDER, alt: 'Path a, b, c, d, e with an extra vertex f joined to c: tap the vertices',
        answer: ['c', 'f'],
        extraFor: {
          a: r`The reflection $a \to e$, $b \to d$, $c \to c$, $d \to b$, $e \to a$, $f \to f$ is an automorphism, and it moves $a$.`,
          b: r`The reflection $a \to e$, $b \to d$, $c \to c$, $d \to b$, $e \to a$, $f \to f$ is an automorphism, and it moves $b$.`,
          d: r`The reflection $a \to e$, $b \to d$, $c \to c$, $d \to b$, $e \to a$, $f \to f$ is an automorphism, and it moves $d$.`,
          e: r`The reflection $a \to e$, $b \to d$, $c \to c$, $d \to b$, $e \to a$, $f \to f$ is an automorphism, and it moves $e$.`
        },
        missing: r`Another vertex is fixed by every automorphism. Once $c$ is fixed, where can each neighbor of $c$ go?`,
        hints: [r`$c$ is the only vertex of degree 3.`, r`The neighbors of $c$ are $b$, $d$ and $f$. Which of them could change places?`],
        explain: r`Every automorphism fixes $c$, the only vertex of degree 3, so it sends the neighbors $b, d, f$ of $c$ to neighbors of $c$ of the same degree. Only $f$ has degree 1, so $f$ is fixed too. The graph has two automorphisms: the identity and the reflection that swaps $a$ with $e$ and $b$ with $d$.`},

      {id: 'aut-c5', name: 'Symmetries of a pentagon', type: 'number',
        prompt: r`How many automorphisms does the cycle $C_5$ have?`,
        figures: [{graph: C5, caption: r`$C_5$`, alt: 'Five-cycle on 1, 2, 3, 4, 5'}],
        answer: 10,
        wrong: {
          5: 'Rotations give 5 automorphisms, but reflections are automorphisms too.',
          120: r`Not every permutation preserves adjacency: swapping 1 and 2 alone sends the edge 23 to 13, which is not an edge.`,
          2: 'Reflections are not the only ones: rotations are automorphisms too.'
        },
        hints: ['Vertex 1 can go to any of the 5 vertices. Once you know where it goes, where can vertex 2 go?'],
        explain: r`Vertex 1 can go to any of the 5 vertices; then its neighbor 2 must go to one of the 2 neighbors of that vertex; after that every other vertex is forced, going round the cycle. So there are at most $5 \cdot 2 = 10$ automorphisms, and all 10 occur: 5 rotations (including the identity) and 5 reflections. In general $C_n$ has $2n$ automorphisms for $n \ge 3$.`},

      {id: 'aut-star', name: 'Symmetries of a star', type: 'number',
        prompt: r`How many automorphisms does the star $K_{1,3}$ have?`,
        figures: [{graph: STAR, caption: r`$K_{1,3}$`, alt: 'A center joined to three leaves'}],
        answer: 6,
        wrong: {
          24: 'The center is the only vertex of degree 3, so every automorphism fixes it.',
          3: r`The three leaves can be arranged in $3! = 6$ ways, not 3.`,
          4: 'The center cannot move: it is the only vertex of degree 3.'
        },
        hints: ['Where can the center go?', 'Once the center is fixed, can the three leaves be permuted in any way?'],
        explain: r`The center is the only vertex of degree 3, so it is fixed. The three leaves can then be permuted in any way, and every such permutation preserves adjacency. So $K_{1,3}$ has $3! = 6$ automorphisms. In general $K_{1,n}$ has $n!$ automorphisms for $n \ge 2$.`},

      {id: 'why-degree', name: 'Choose the reason', type: 'choice',
        prompt: r`Let $\varphi$ be an automorphism of $G$, and let $u$ be a vertex of degree $k$ with neighbors $v_1, \dots, v_k$. Which argument correctly shows that $\deg \varphi(u) = k$?`,
        options: [
          r`The vertices $\varphi(v_1), \dots, \varphi(v_k)$ are neighbors of $\varphi(u)$, so $\deg \varphi(u) = k.$`,
          r`$\varphi$ is a bijection from $V(G)$ to $V(G)$, so it keeps every degree the same.`,
          r`$\varphi(v_1), \dots, \varphi(v_k)$ are $k$ distinct neighbors of $\varphi(u)$. Every other vertex is $\varphi(x)$ for some $x$ not adjacent to $u$, so it is not adjacent to $\varphi(u)$. So $\deg \varphi(u) = k.$`,
          r`$u$ and $\varphi(u)$ sit in symmetric positions in the drawing, so they have the same degree.`
        ],
        answer: 2,
        why: {
          0: r`This shows only that $\varphi(u)$ has **at least** $k$ neighbors (and only if the $\varphi(v_i)$ are distinct). You must also rule out other neighbors of $\varphi(u)$.`,
          1: 'A bijection alone can send a vertex of degree 3 to a vertex of degree 1. The argument has to use the edges.',
          3: 'Automorphisms depend only on adjacency, not on a drawing. In the first exercise, the automorphism was not a symmetry of the drawing.'
        },
        hints: ['A correct argument shows two things: $\varphi(u)$ has at least $k$ neighbors, and it has no others.'],
        explain: r`Two facts are needed. Since $\varphi$ is injective and preserves adjacency, $\varphi(v_1), \dots, \varphi(v_k)$ are $k$ different neighbors of $\varphi(u)$. Since $\varphi$ is onto and preserves nonadjacency, no other vertex is a neighbor of $\varphi(u)$. Together these give $\deg \varphi(u) = k$.`},

      {id: 'true-statements', name: 'True or false?', type: 'multi',
        prompt: 'Which of these statements are true for every graph $G$?',
        options: [
          r`$G$ has at least one automorphism.`,
          r`Every permutation of $V(G)$ is an automorphism of $G$.`,
          r`$G$ and $\overline{G}$ have exactly the same automorphisms.`,
          r`If $G$ has at least two vertices, then $G$ has an automorphism other than the identity.`
        ],
        answer: [0, 2],
        why: {
          1: r`In $P_3$ with edges $ab$ and $bc$, swapping $a$ and $b$ sends the edge $bc$ to $ac$, which is not an edge. Only $K_n$ and $\overline{K_n}$ have every permutation as an automorphism.`,
          3: 'Some graphs have only the identity automorphism; they are called **asymmetric**. The smallest ones have six vertices.'
        },
        missing: 'One more statement is true. Remember that an automorphism preserves nonadjacency as well as adjacency.',
        hints: [r`Write out what "$\varphi$ is an automorphism of $\overline{G}$" means, using the definition of the complement.`],
        explain: r`The identity is always an automorphism. And $\varphi$ preserves adjacency and nonadjacency in $G$ exactly when it preserves nonadjacency and adjacency in $\overline{G}$, so $\operatorname{Aut}(G) = \operatorname{Aut}(\overline{G})$. The other two statements fail: most permutations of $V(P_3)$ are not automorphisms, and asymmetric graphs exist from order 6 on.`}
    ]
  });
}

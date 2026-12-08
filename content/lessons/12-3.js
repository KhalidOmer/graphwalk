/* Lesson 12.3 Excursion: Locating Numbers (Chartrand & Zhang, Section 12.3).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const at = list => list.map(([id, x, y, label]) => label === undefined ? {id, x, y} : {id, x, y, label});
  const ed = s => s.split(' ').map(e => [e[0], e[1]]);
  const ring = (ids, rad = 0.5, start = -90, label) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    const v = {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
    if (label !== undefined) v.label = label;
    return v;
  });

  // Idea 1: the house, with W = (a, d) in blue.
  const HOUSE = {square: true, ratio: 0.75, colors: {a: 1, d: 1}, vertices: at([['a', 0.5, 0], ['b', 0.1, 0.4], ['c', 0.9, 0.4], ['d', 0.1, 1], ['e', 0.9, 1]]), edges: ed('ab ac bc bd ce de')};
  // Idea 2: P5 located by an end-vertex; C6 located by two adjacent vertices.
  const P5 = {ratio: 0.8, dots: true, colors: {0: 1}, vertices: [0, 1, 2, 3, 4].map(i => ({id: String(i), x: i / 4, y: 0.5, label: ''})), edges: [['0', '1'], ['1', '2'], ['2', '3'], ['3', '4']]};
  const C6 = {square: true, ratio: 0.8, dots: true, colors: {0: 1, 1: 1}, vertices: ring([0, 1, 2, 3, 4, 5], 0.5, -90, ''), edges: [0, 1, 2, 3, 4, 5].map(i => [String(i), String((i + 1) % 6)])};
  // Idea 3: a tree with exterior major vertices x and y (yellow) and a smallest locating set {a, c, e} (blue).
  const TREE = {ratio: 0.55, colors: {x: 2, y: 2, a: 1, c: 1, e: 1}, vertices: at([['a', 0, 0.1], ['b', 0.1, 0.55], ['c', 0, 1], ['d', 0.3, 0.95], ['x', 0.26, 0.4], ['m', 0.48, 0.4], ['n', 0.68, 0.4], ['y', 0.86, 0.4], ['e', 1, 0.05], ['f', 1, 0.85]]),
    edges: ed('xa xb bc xd xm mn ny ye yf')};

  // Exercise 1: W = (a, d) locates this graph.
  const CODE = {ratio: 0.55, colors: {a: 1, d: 1}, vertices: at([['a', 0, 0.5], ['b', 0.33, 0], ['c', 0.67, 0], ['d', 1, 0.5], ['e', 0.2, 1], ['f', 0.5, 1], ['g', 0.8, 1]]), edges: ed('ab bc cd ae ef fg gd bf')};
  // Exercise 2: C6.
  const HEX = {square: true, ratio: 0.75, vertices: ring(['a', 'b', 'c', 'd', 'e', 'f'], 0.45), edges: ed('ab bc cd de ef fa')};
  // Exercise 5: a tree with exterior major vertices x, y, z; loc = 5 - 3 = 2.
  const TREE2 = {ratio: 0.55, vertices: at([['a', 0, 0.1], ['b', 0, 0.9], ['x', 0.18, 0.5], ['m', 0.36, 0.5], ['y', 0.54, 0.5], ['e', 0.54, 0.05], ['n', 0.7, 0.5], ['z', 0.84, 0.5], ['c', 1, 0.3], ['d', 1, 0], ['f', 1, 0.9]]),
    edges: ed('xa xb xm my ye yn nz zc cd zf')};
  // Exercise 6: the Petersen graph.
  const PET = {square: true, ratio: 1, vertices: ring(['a', 'b', 'c', 'd', 'e'], 0.5).concat(ring(['f', 'g', 'h', 'i', 'j'], 0.25)),
    edges: ['ab', 'bc', 'cd', 'de', 'ae', 'af', 'bg', 'ch', 'di', 'ej', 'fh', 'hj', 'gj', 'gi', 'fi']};

  GW.addLesson({
    id: '12-3',
    sec: '12.3',
    title: 'Excursion: Locating Numbers',

    ideas: [
      {title: 'Locating a vertex by its distances',
        body: r`
          Suppose a robot is at an unknown vertex, and a few vertices have sensors that report how far away it is. Which sensors are enough to tell where the robot is?

          For an ordered set $W = (w_1, w_2, \dots, w_k)$ of vertices, the **code** of a vertex $v$ is
          $$r(v \mid W) = \big(d(v, w_1), d(v, w_2), \dots, d(v, w_k)\big).$$
          $W$ is a **locating set** of $G$ if different vertices have different codes. The smallest size of a locating set is the **locating number** $\operatorname{loc}(G)$.

          In the house below, with $W = (a, d)$: $r(a \mid W) = (0, 2)$, $r(b \mid W) = (1, 1)$, $r(c \mid W) = (1, 2)$, $r(d \mid W) = (2, 0)$ and $r(e \mid W) = (2, 1)$. These are all different, so $W$ is a locating set. A single vertex is not enough (you will see why in the next idea), so $\operatorname{loc}(G) = 2$.

          The idea goes back to Slater (1975), who used it to place sonar stations, and to Harary and Melter (1976), who called it the **metric dimension**.`,
        figures: [{graph: HOUSE, caption: r`$W = (a, d)$ in blue`, alt: 'A house: roof vertex a on top joined to b and c; b, c, d, e form the square below, with d and e at the bottom. a and d are blue'}]},

      {title: 'The smallest and largest locating numbers',
        body: r`
          A vertex of $W$ has a 0 in its code, so it is always told apart from the others. At the extremes:

          - $\operatorname{loc}(G) = 1$ exactly when $G$ is a path $P_n$: an end-vertex locates it.
          - $\operatorname{loc}(G) = n - 1$ exactly when $G$ is $K_n$.
          - $\operatorname{loc}(C_n) = 2$ for every $n \ge 3$.

          Two vertices $u$ and $v$ are **distance similar** if $d(u, x) = d(v, x)$ for every other vertex $x$. If neither is in $W$, they get the same code. So **a locating set contains all but at most one vertex from each set of mutually distance-similar vertices**. In $K_n$ all the vertices are distance similar, which gives $\operatorname{loc}(K_n) = n - 1$.

          Another bound: $\operatorname{loc}(G) \le n - \operatorname{diam}(G)$. (Take a path $u = x_0, x_1, \dots, x_d$ with $d = \operatorname{diam}(G)$, and let $W$ be every vertex except $x_1, \dots, x_d$. Then $x_i$ is the only vertex outside $W$ at distance $i$ from $u$.)`,
        figures: [
          {graph: P5, small: true, caption: r`$\operatorname{loc}(P_5) = 1$`, alt: 'A path on five vertices with the left end blue'},
          {graph: C6, small: true, caption: r`$\operatorname{loc}(C_6) = 2$`, alt: 'A 6-cycle with two adjacent vertices blue'}]},

      {title: 'Trees',
        body: r`
          For trees there is a formula. In a tree $T$, a **major vertex** has degree at least 3. Following a path from an end-vertex until it first meets a major vertex $w$ gives a **leg** of $w$. A major vertex with at least one leg is an **exterior major vertex**.

          **Theorem.** If $T$ is a tree that is not a path, then $\operatorname{loc}(T) = \sigma(T) - \operatorname{ex}(T)$, where $\sigma(T)$ is the number of end-vertices and $\operatorname{ex}(T)$ the number of exterior major vertices.

          A smallest locating set: at each exterior major vertex, take the end-vertices of all its legs but one. In the tree below, $x$ has three legs and $y$ has two, so $\operatorname{loc}(T) = 5 - 2 = 3$.

          For general graphs no such formula is known: computing $\operatorname{loc}(G)$ is NP-hard.`,
        figures: [{graph: TREE, caption: r`Exterior major vertices $x$, $y$ (yellow); $W = \{a, c, e\}$ (blue)`, alt: 'A tree: x has legs a, b-c and d; the path x, m, n, y; y has legs e and f. x and y are yellow; a, c and e are blue'}]}
    ],

    exercises: [
      {id: 'code', name: 'Read a code', type: 'choice',
        prompt: r`Here $W = (a, d)$ (in blue). Which vertex has code $r(v \mid W) = (2, 1)$?`,
        figures: [{graph: CODE, alt: 'The path a, b, c, d across the top and the path a, e, f, g, d along the bottom, with the extra edge bf. a and d are blue'}],
        options: [r`$b$`, r`$c$`, r`$f$`, r`$g$`],
        answer: 1,
        why: {
          0: r`$r(b \mid W) = (1, 2)$: the first number is the distance to $a$, the second the distance to $d$.`,
          2: r`$r(f \mid W) = (2, 2)$: $f$ is 2 away from $d$ (through $g$).`,
          3: r`$r(g \mid W) = (3, 1)$: $g$ is 3 away from $a$.`
        },
        hints: ['The first coordinate is the distance to $a$, the second the distance to $d$.'],
        explain: r`$c$ is 2 away from $a$ and 1 away from $d$. In fact all seven codes are different ($a$: (0, 3), $b$: (1, 2), $c$: (2, 1), $d$: (3, 0), $e$: (1, 3), $f$: (2, 2), $g$: (3, 1)), so $W$ is a locating set and $\operatorname{loc}(G) \le 2$. Since $G$ is not a path, $\operatorname{loc}(G) = 2$.`},

      {id: 'c6', name: 'Locate the hexagon', type: 'locate',
        prompt: r`Tap **two** vertices of $C_6$ that form a locating set.`,
        graph: HEX, alt: 'A 6-cycle a, b, c, d, e, f: tap vertices to put them into W', size: 2,
        answer: ['a', 'b'],
        hints: ['Try two opposite vertices first and watch the codes.', 'Two opposite vertices leave a mirror symmetry. Choose two vertices that do not.'],
        explain: r`Any two vertices that are not opposite work, for example $W = (a, b)$: the codes are $(0, 1), (1, 0), (2, 1), (3, 2), (2, 3), (1, 2)$. Two opposite vertices, such as $a$ and $d$, fail: $b$ and $f$ both get $(1, 2)$. So $\operatorname{loc}(C_6) = 2$.`},

      {id: 'twins', name: 'Choose the reason', type: 'choice',
        prompt: r`Why does every locating set of $K_{3,5}$ contain at least 2 of the 3 vertices in the smaller part?`,
        options: [
          r`Two vertices in the same part are distance similar: both are 1 away from the other part and 2 away from the rest of their own part. If neither is in $W$, they have the same code.`,
          r`Vertices of $W$ have a 0 in their code, so $W$ must contain a vertex of each part.`,
          r`$K_{3,5}$ has diameter 2, so the codes use only 0, 1 and 2, and there are not enough codes otherwise.`,
          r`The smaller part has odd size.`
        ],
        answer: 0,
        why: {
          1: 'This would only show that W meets each part, not that it contains 2 of the 3 vertices.',
          2: 'Counting codes alone does not decide it: codes of length 7 using 0, 1, 2 are plentiful. The obstacle is that some vertices are at the same distance from everything.',
          3: 'Parity has nothing to do with it.'
        },
        hints: ['Take two vertices $x$ and $y$ of the same part, neither in $W$. Compare their distances to every vertex of $W$.'],
        explain: r`Any two vertices of one part have the same distance to every other vertex. So $W$ can leave out at most one vertex of each part: it contains at least 2 of the 3, and at least 4 of the 5.`},

      {id: 'k35', name: 'Locating number of K3,5', type: 'number',
        prompt: r`What is $\operatorname{loc}(K_{3,5})$?`,
        answer: 6,
        wrong: {
          7: r`That would be $n - 1$, which happens only for $K_n$. Here one vertex of **each** part can be left out.`,
          8: r`You can leave out one vertex of each part and still tell every vertex apart.`,
          2: r`Two vertices of the same part, both outside $W$, would have the same code.`,
          4: r`$W$ must contain all but one vertex of the part of size 5, and that is already 4 vertices. What about the part of size 3?`
        },
        hints: ['$W$ must contain all but at most one vertex of each part.', 'Check that leaving out exactly one vertex of each part works: the two left out are in different parts.'],
        explain: r`$W$ needs at least $2 + 4 = 6$ vertices. Six suffice: the vertex $x$ left out of the small part and the vertex $y$ left out of the large part have codes with 2 at the vertices of their own part and 1 at the others, and these differ. So $\operatorname{loc}(K_{3,5}) = 6 = s + t - 2$.`},

      {id: 'tree-loc', name: 'Locate a tree', type: 'locate',
        prompt: r`Tap a **smallest** locating set of this tree.`,
        graph: TREE2, alt: 'A tree: x has legs a and b; the path x, m, y, n, z; y has the leg e; z has legs c-d and f: tap vertices to put them into W',
        answer: ['a', 'd'],
        hints: ['Count the end-vertices and the exterior major vertices.', r`There are 5 end-vertices and 3 exterior major vertices ($x$, $y$, $z$), so $\operatorname{loc}(T) = 2$. $y$ has only one leg, so it needs nothing.`],
        explain: r`$\sigma(T) = 5$ ($a, b, d, e, f$) and $\operatorname{ex}(T) = 3$ ($x$ with 2 legs, $y$ with 1, $z$ with 2), so $\operatorname{loc}(T) = 2$. Take one leg of $x$ and one leg of $z$, for example $W = (a, d)$; the vertex $c$ on the leg $z\,c\,d$ works in place of $d$.`},

      {id: 'petersen-loc', name: 'Locate the Petersen graph', type: 'locate',
        prompt: r`$\operatorname{loc}(PG) = 3$. Tap **three** vertices of the Petersen graph that form a locating set.`,
        graph: PET, alt: 'The Petersen graph: outer 5-cycle a to e, inner five-pointed star f to j, spokes af, bg, ch, di, ej: tap vertices to put them into W', size: 3,
        answer: ['a', 'c', 'i'],
        hints: ['Every distance in the Petersen graph is 1 or 2, so outside $W$ each code is made of 1s and 2s. Watch which vertices share a code and change one vertex of $W$ at a time.', 'Choose three vertices, no two of them adjacent, that are not the three neighbors of a single vertex.'],
        explain: r`For example $W = (a, c, i)$. Only 20 of the 120 sets of three vertices work: exactly the sets of three pairwise nonadjacent vertices that are not the neighborhood of one vertex. Two vertices can never be enough: the 8 other vertices would need 8 different codes made of 1s and 2s, and there are only 4.`},

      {id: 'loc1-proof', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order to prove the theorem. Two steps do not belong.',
        claim: r`**Theorem.** If $G$ is a connected graph of order $n$ with $\operatorname{loc}(G) = 1$, then $G = P_n$.`,
        steps: [
          {id: 's4', text: r`For $i \ge 1$, the vertex $v_i$ has a neighbor at distance $i - 1$ from $w$, and that neighbor must be $v_{i-1}$.`},
          {id: 'x1', text: r`Every vertex other than $w$ has degree 2.`},
          {id: 's1', text: r`Let $W = (w)$ be a locating set.`},
          {id: 's3', text: r`So $e(w) = n - 1$, and for each $i$ there is exactly one vertex $v_i$ with $d(v_i, w) = i$.`},
          {id: 's5', text: r`A vertex at distance $i$ from $w$ can only be adjacent to vertices at distance $i - 1$, $i$ or $i + 1$, so $v_i$ has no neighbors except $v_{i-1}$ and $v_{i+1}$.`},
          {id: 'x2', text: r`Since $G$ is connected, $G$ is a tree.`},
          {id: 's2', text: r`The $n$ codes $d(v, w)$ are $n$ different numbers in $\{0, 1, \dots, e(w)\}$, and each of these numbers occurs.`},
          {id: 's6', text: r`So the edges of $G$ are exactly $v_0v_1, v_1v_2, \dots, v_{n-2}v_{n-1}$, and $G = P_n$.`}
        ],
        answers: [['s1', 's2', 's3', 's4', 's5', 's6'], ['s1', 's2', 's3', 's5', 's4', 's6']],
        why: {
          x1: r`False: $w$ and $v_{n-1}$ are end-vertices of the path.`,
          x2: 'Connected graphs need not be trees. That G has no cycle is what the proof shows, at the end.'
        },
        orderMsg: 'All the right steps are there, but not in a valid order. Use the codes to get one vertex at each distance, then find the edges.',
        hints: [r`With one vertex in $W$, the code of $v$ is just $d(v, w)$. How many different values can that take?`],
        explain: r`One vertex $w$ locates $G$ only if the $n$ distances from $w$ are all different, so there is exactly one vertex at each distance $0, 1, \dots, n - 1$. Each is joined to the one before it and to no one else except the one after it, so $G$ is the path $v_0 v_1 \cdots v_{n-1}$.`},

      {id: 'flaw-sub', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** If $H$ is a connected spanning subgraph of $G$, then $\operatorname{loc}(G) \le \operatorname{loc}(H)$. (Adding edges never increases the locating number.)`,
        options: [
          r`Let $W$ be a locating set of $H$ with $|W| = \operatorname{loc}(H)$.`,
          r`Take two different vertices $x$ and $y$. Since $W$ locates $H$, some $w$ in $W$ has $d_H(x, w) \ne d_H(y, w)$.`,
          r`Adding edges can only make distances shorter, so $d_G(x, w) \ne d_G(y, w)$ as well.`,
          r`So $W$ locates $G$, and $\operatorname{loc}(G) \le |W| = \operatorname{loc}(H)$.`
        ],
        answer: 2,
        why: {
          0: 'This is a fine start.',
          1: 'This is what it means for W to locate H.',
          3: 'This would follow from the line before. Look earlier.'
        },
        hints: [r`Try $H = P_6$ inside $G = C_6$, with $W$ an end-vertex of the path.`],
        explain: r`Distances do get shorter, but two different distances can become equal. In $P_6 = v_0 v_1 \cdots v_5$ the end-vertex $v_0$ locates the path, with codes 0 to 5. Adding the edge $v_5 v_0$ gives $C_6$, where $v_1$ and $v_5$ both have code (1). So $\operatorname{loc}(C_6) = 2 > 1 = \operatorname{loc}(P_6)$.`}
    ]
  });
}

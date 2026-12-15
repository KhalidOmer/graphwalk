/* Lesson 9.1 Planar Graphs and the Euler Identity (Chartrand & Zhang, Section 9.1, first part).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const ring = (ids, rad = 0.5, start = -90, label) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    const v = {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
    if (label !== undefined) v.label = label;
    return v;
  });
  const all = ids => ids.flatMap((a, i) => ids.slice(i + 1).map(b => [a, b]));
  const at = (pos, label) => Object.entries(pos).map(([id, [x, y]]) => { const v = {id, x, y}; if (label !== undefined) v.label = label; return v; });

  // Idea 2: K_4 drawn with a crossing, and as a plane graph.
  const K4x = {square: true, ratio: 1, vertices: at({a: [0, 0], b: [1, 0], c: [1, 1], d: [0, 1]}, ''), edges: all(['a', 'b', 'c', 'd'])};
  const K4p = {square: true, ratio: 1, vertices: at({a: [0.5, 0], b: [0, 1], c: [1, 1], d: [0.5, 0.64]}, ''), edges: all(['a', 'b', 'c', 'd'])};
  // Idea 3: the prism: n = 6, m = 9, r = 5.
  const PRISM = {ratio: 0.55, vertices: at({a: [0.5, 0], b: [0, 1], c: [1, 1], d: [0.5, 0.36], e: [0.3, 0.78], f: [0.7, 0.78]}), edges: ['ab', 'bc', 'ac', 'de', 'ef', 'df', 'ad', 'be', 'cf']};
  // Idea 4: K_5 and K_{3,3}.
  const K5 = {square: true, ratio: 1, vertices: ring(['1', '2', '3', '4', '5'], 0.5, -90, ''), edges: all(['1', '2', '3', '4', '5'])};
  const K33 = {ratio: 0.7, vertices: at({a1: [0, 0], a2: [0.5, 0], a3: [1, 0], b1: [0, 1], b2: [0.5, 1], b3: [1, 1]}, ''), edges: ['a1', 'a2', 'a3'].flatMap(a => ['b1', 'b2', 'b3'].map(b => [a, b]))};
  // Idea 5: a plane drawing of the icosahedron (5-regular, n = 12, m = 30).
  const ICO = {square: true, ratio: 1, dots: true,
    vertices: at({0: [0.5, 0], 1: [0.067, 0.75], 2: [0.933, 0.75], 3: [0.337, 0.594], 4: [0.663, 0.594], 5: [0.5, 0.311], 6: [0.679, 0.396], 7: [0.321, 0.396], 8: [0.5, 0.707], 9: [0.5, 0.576], 10: [0.566, 0.462], 11: [0.434, 0.462]}, ''),
    edges: ['0|1', '0|2', '0|5', '0|6', '0|7', '1|2', '1|3', '1|7', '1|8', '2|4', '2|6', '2|8', '3|7', '3|8', '3|9', '3|11', '4|6', '4|8', '4|9', '4|10', '5|6', '5|7', '5|10', '5|11', '6|10', '7|11', '8|9', '9|10', '9|11', '10|11'].map(e => e.split('|'))};

  // Exercise 1: the cube Q_3, tangled. Answer: two squares, one inside the other.
  const QE = ['ab', 'bc', 'cd', 'ad', 'ef', 'fg', 'gh', 'eh', 'ae', 'bf', 'cg', 'dh'];
  const CUBE = {square: true, ratio: 0.9, vertices: ring(['a', 'h', 'c', 'f', 'b', 'g', 'd', 'e'], 0.5, -90).map(v => ({...v, x: 0.5 + (v.x - 0.5) * 0.95})), edges: QE};
  // Exercise 2: a plane graph with a bridge and a pendant edge: n = 8, m = 10, r = 4.
  const REG = {ratio: 0.45, vertices: at({a: [0, 0.15], b: [0, 0.85], c: [0.3, 0.5], d: [0.5, 0.5], e: [0.72, 0.08], f: [0.94, 0.5], g: [0.72, 0.92], h: [1, 1]}),
    edges: ['ab', 'bc', 'ac', 'cd', 'de', 'ef', 'fg', 'dg', 'df', 'gh']};
  // Exercise 5: the octahedron, drawn as a hexagon with a six-pointed star inside.
  const OCT = {square: true, ratio: 0.9, vertices: ring(['1', '2', '3', '4', '5', '6']), edges: ['1-2', '1-3', '1-5', '1-6', '2-3', '2-4', '2-6', '3-4', '3-5', '4-5', '4-6', '5-6']};
  const octAnswer = Object.fromEntries(ring(['1', '3', '5'], 0.5, -90).concat(ring(['2', '4', '6'], 0.16, -30)).map(v => [v.id, [v.x, v.y]]));

  // Idea 1: three houses and water, gas and power: K_{3,3} without the edge 3p, drawn with no crossings. House 3 is inside the ring 1, w, 2, g.
  const PIPES = {ratio: 0.8, vertices: [
    {id: '1', x: 0.06, y: 0.6}, {id: '2', x: 0.94, y: 0.6}, {id: '3', x: 0.5, y: 0.64},
    {id: 'w', x: 0.5, y: 0.38, label: '', who: 'Water', side: 'above'}, {id: 'g', x: 0.5, y: 0.9, label: '', who: 'Gas'}, {id: 'p', x: 0.5, y: 0.06, label: '', who: 'Power', side: 'above'}
  ], edges: ['1w', '1g', '1p', '2w', '2g', '2p', '3w', '3g']};

  GW.addLesson({
    id: '9-1',
    sec: '9.1',
    title: 'Planar Graphs and the Euler Identity',

    ideas: [
      {title: 'Three houses, nine lines',
        body: r`
          Three houses, 1, 2 and 3, each need water, gas and power. That makes nine lines, and no two of them may cross. Here are the first eight.`,
        figures: [{graph: PIPES, alt: 'Houses 1 and 2 are joined to Water, Gas and Power. House 3 is joined to Water and Gas only, and lies inside the ring formed by house 1, Water, house 2 and Gas. Power lies outside that ring. No two lines cross.'}],
        after: r`
          Only one line is missing: power for house 3. But the lines from houses 1 and 2 to water and gas form a ring. House 3 is inside it, and the power station is outside. In this drawing the ninth line has to cross another one.

          Would a better drawing help? Try it on paper before you go on. At the end of this lesson you will know the answer for certain.`},

      {title: 'Planar graphs and regions',
        body: r`
          A graph is **planar** if it can be drawn in the plane so that no two edges cross (edges meet only at common ends). Such a drawing is a **plane graph**. The same graph may also have drawings with crossings: $K_4$ is planar even though its usual drawing has one.

          A plane graph divides the plane into **regions**. Exactly one of them is unbounded, the **exterior region**. The vertices and edges that touch a region form its **boundary**. An edge on a cycle lies on the boundary of two regions; a bridge lies on the boundary of only one.`,
        figures: [
          {graph: K4x, caption: r`$K_4$ drawn with a crossing`, small: true, alt: 'K4 drawn as a square with both diagonals, which cross'},
          {graph: K4p, caption: r`$K_4$ as a plane graph: 4 regions`, small: true, alt: 'K4 drawn as a triangle with a vertex inside joined to the corners, with no crossings'}
        ]},

      {title: 'The Euler Identity',
        body: r`
          **The Euler Identity.** If $G$ is a connected plane graph of order $n$ and size $m$ with $r$ regions, then
          $$n - m + r = 2.$$

          The proof is by induction on $m$. If $G$ is a tree, then $m = n - 1$ and $r = 1$. Otherwise some edge lies on a cycle; deleting it keeps $G$ connected and merges the two regions on either side of it into one, so $m$ and $r$ both drop by 1.

          In particular, every plane drawing of a connected planar graph has the same number of regions, $r = 2 - n + m$.`,
        figures: [{graph: PRISM, caption: r`$n = 6$, $m = 9$, $r = 5$, and $6 - 9 + 5 = 2$`, alt: 'A prism drawn as a triangle inside a triangle, with five regions'}]},

      {title: 'Too many edges',
        body: r`
          **Theorem.** If $G$ is a planar graph of order $n \ge 3$ and size $m$, then $m \le 3n - 6$.

          For a connected plane graph with $m \ge 3$ (smaller cases are clear): each region has at least 3 edges on its boundary, and each edge lies on the boundary of at most two regions, so $3r \le 2m$. With $r = 2 - n + m$ this gives $m \le 3n - 6$. (A disconnected planar graph can be joined up by adding edges.)

          If $G$ has no triangles, each region has at least 4 boundary edges, and the same argument gives $m \le 2n - 4$.

          So $K_5$ is not planar ($10 > 3 \cdot 5 - 6 = 9$), and neither is $K_{3,3}$ ($9 > 2 \cdot 6 - 4 = 8$).`,
        figures: [
          {graph: K5, caption: r`$K_5$: $m = 10$, $3n - 6 = 9$`, small: true, alt: 'The complete graph K5'},
          {graph: K33, caption: r`$K_{3,3}$: $m = 9$, $2n - 4 = 8$`, small: true, alt: 'The complete bipartite graph K3,3'}
        ]},

      {title: 'Small degrees and maximal planar graphs',
        body: r`
          **Corollary.** Every planar graph has a vertex of degree at most 5.

          If every degree were at least 6, then $2m \ge 6n$, so $m \ge 3n > 3n - 6$.

          A planar graph is **maximal planar** if adding any edge joining two nonadjacent vertices makes it nonplanar. In a plane drawing of a maximal planar graph of order $n \ge 3$, every region is a triangle, so $3r = 2m$ and $m = 3n - 6$ exactly.

          The icosahedron is maximal planar: $n = 12$ and $m = 30 = 3 \cdot 12 - 6$. It is 5-regular, so the bound 5 in the Corollary cannot be lowered.`,
        figures: [{graph: ICO, caption: r`The icosahedron: 12 vertices, all of degree 5`, alt: 'A plane drawing of the icosahedron, with every region a triangle'}]}
    ],

    exercises: [
      {id: 'drag-cube', name: 'Untangle the cube', type: 'drag',
        prompt: r`This is the cube $Q_3$, drawn badly. Drag the vertices until no two edges cross.`,
        graph: CUBE, alt: 'The cube Q3 with its vertices placed around a circle so that many edges cross: drag the vertices',
        answer: {a: [0, 0], b: [1, 0], c: [1, 1], d: [0, 1], e: [0.28, 0.28], f: [0.72, 0.28], g: [0.72, 0.72], h: [0.28, 0.72]},
        hints: [r`Start with the 4-cycle $a, b, c, d$: put it on the outside as a square.`, r`$e, f, g, h$ form another 4-cycle, and each of them is joined to one corner of the square. Put them in a smaller square inside.`],
        explain: r`One plane drawing puts the 4-cycle $a, b, c, d$ outside and $e, f, g, h$ inside, with $e$ near $a$, $f$ near $b$, and so on. It has $r = 2 - 8 + 12 = 6$ regions, like the six faces of a cube.`},

      {id: 'count-regions', name: 'Counting regions', type: 'number',
        prompt: 'How many regions does this plane graph have?',
        figures: [{graph: REG, caption: 'A connected plane graph', alt: 'A triangle a, b, c joined by the edge cd to a quadrilateral d, e, f, g that has the diagonal df, and an edge from g to h'}],
        answer: 4,
        wrong: {
          3: 'Do not forget the exterior region: it counts too.',
          5: r`The bridges $cd$ and $gh$ do not enclose anything, so they create no region of their own.`,
          2: r`The diagonal $df$ splits the quadrilateral into two regions.`
        },
        hints: ['Count the bounded regions, then add the exterior region.', r`Or use the Euler Identity: $r = 2 - n + m$.`],
        explain: r`The inside of the triangle, the two triangles on either side of $df$, and the exterior region: 4 in all. The Euler Identity agrees: $n = 8$, $m = 10$, so $r = 2 - 8 + 10 = 4$.`},

      {id: 'bound-proves', name: 'What the bound proves', type: 'multi',
        prompt: r`For which of these graphs does the bound $m \le 3n - 6$ **alone** prove that the graph is not planar?`,
        options: [r`$K_5$`, r`$K_6$`, r`$K_{3,3}$`, r`$K_{2,5}$`, 'The Petersen graph'],
        answer: [0, 1],
        why: {
          2: r`$K_{3,3}$ has $m = 9 \le 12 = 3n - 6$, so this bound says nothing. It is not planar, but that needs the bound $m \le 2n - 4$ for graphs without triangles.`,
          3: r`$K_{2,5}$ has $m = 10 \le 15$, and in fact it is planar.`,
          4: r`The Petersen graph has $m = 15 \le 24$, so the bound says nothing. It is not planar, but that needs another argument.`
        },
        missing: 'The bound fails for another graph in the list as well.',
        hints: [r`Compute $m$ and $3n - 6$ for each graph. The bound proves nonplanarity only when $m > 3n - 6$.`],
        explain: r`$K_5$: $10 > 9$. $K_6$: $15 > 12$. For the others $m \le 3n - 6$, and then the bound proves nothing: a graph can satisfy it and still be nonplanar, like $K_{3,3}$ and the Petersen graph.`},

      {id: 'k33-proof', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order to prove the theorem. Two steps do not belong.',
        claim: r`**Theorem.** $K_{3,3}$ is not planar.`,
        steps: [
          {id: 's3', text: r`$K_{3,3}$ is bipartite, so it has no triangles, and the boundary of each region contains at least 4 edges.`},
          {id: 'x1', text: r`Since $m = 9 > 3n - 6$, the drawing cannot exist.`},
          {id: 's1', text: r`Suppose $K_{3,3}$ is planar, and take a plane drawing of it. It is connected, with $n = 6$ and $m = 9$.`},
          {id: 's5', text: r`This contradicts $r = 5$. So $K_{3,3}$ is not planar.`},
          {id: 'x2', text: r`Each region has exactly 4 edges on its boundary, so $4r = 2m$.`},
          {id: 's2', text: r`By the Euler Identity, the drawing has $r = 2 - n + m = 5$ regions.`},
          {id: 's4', text: r`Each edge lies on the boundary of at most two regions, so $4r \le 2m = 18$, and $r \le 4$.`}
        ],
        answers: [['s1', 's2', 's3', 's4', 's5'], ['s1', 's3', 's2', 's4', 's5'], ['s1', 's3', 's4', 's2', 's5']],
        why: {
          x1: r`$3n - 6 = 12$, and $9 \le 12$. The bound $m \le 3n - 6$ is not enough here.`,
          x2: r`Nothing says the regions have exactly 4 boundary edges; we only know at least 4. The argument needs an inequality.`
        },
        orderMsg: 'All the right steps are there, but not in a valid order. Start with the drawing, and give the two facts about regions (at least 4 edges, at most two regions per edge) in that order.',
        hints: ['Count the regions in two ways: with the Euler Identity, and by counting boundary edges.'],
        explain: r`The Euler Identity forces $r = 5$, but regions with at least 4 boundary edges each, and edges on at most two boundaries, allow at most $18/4$, so at most 4. The contradiction shows that no plane drawing exists.`},

      {id: 'drag-octahedron', name: 'Untangle the octahedron', type: 'drag',
        prompt: r`This is the octahedron: 6 vertices and $12 = 3 \cdot 6 - 6$ edges. Drag the vertices until no two edges cross.`,
        graph: OCT, alt: 'The octahedron drawn as a hexagon with a six-pointed star inside, so that edges cross: drag the vertices',
        answer: octAnswer,
        hints: [r`$1, 3, 5$ form a triangle, and so do $2, 4, 6$.`, r`Put one triangle inside the other, turned so that each inner vertex sits near the outer edge it is not opposite to.`],
        explain: r`Put the triangle $1, 3, 5$ outside and the triangle $2, 4, 6$ inside, turned by $60°$: $2$ near the edge $13$, $4$ near $35$, $6$ near $15$. Every region is then a triangle, as it must be in a maximal planar graph.`},

      {id: 'true-false', name: 'True or false?', type: 'multi',
        prompt: 'Which of these statements are true?',
        options: [
          'Every subgraph of a planar graph is planar.',
          r`If a graph of order $n \ge 3$ has $m \le 3n - 6$, then it is planar.`,
          r`$K_5$ minus one edge is planar.`,
          'Every planar graph has a vertex of degree at most 5.',
          'Every planar graph has a vertex of degree at most 4.',
          'In a connected plane graph, every edge lies on the boundary of exactly two regions.'
        ],
        answer: [0, 2, 3],
        why: {
          1: r`$K_{3,3}$ has $m = 9 \le 12$, but it is not planar. The bound is necessary, not sufficient.`,
          4: 'The icosahedron is planar and 5-regular.',
          5: 'A bridge lies on the boundary of only one region.'
        },
        missing: 'Another statement in the list is true as well.',
        hints: [r`For $K_5$ minus an edge: draw $K_4$ as a plane graph, then add the fifth vertex.`],
        explain: r`A plane drawing of $G$ contains one of each subgraph. $K_5$ minus the edge $uv$ is planar: draw the other three vertices as a triangle, put $u$ inside and $v$ outside. The degree bound is 5, not 4 (the icosahedron), and bridges border only one region.`},

      {id: 'flaw-degree4', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** Every planar graph has a vertex of degree at most 4.`,
        options: [
          r`Let $G$ be a planar graph of order $n \ge 3$ and size $m$.`,
          r`Then $m \le 3n - 6$, so the degrees of $G$ add up to $2m \le 6n - 12$.`,
          r`So the average degree $2m/n$ is at most $6 - 12/n$.`,
          r`Since $6 - 12/n < 5$, the average degree is less than 5.`,
          r`Some vertex has degree at most the average, so some vertex has degree at most 4.`
        ],
        answer: 3,
        why: {
          0: 'This only sets up the proof.',
          1: 'This is the theorem from the third idea, and the sum of the degrees is $2m$.',
          2: 'This is line 2 divided by $n$.',
          4: 'This would follow from the line before. Look earlier.'
        },
        hints: [r`For which $n$ is $6 - 12/n < 5$?`],
        explain: r`$6 - 12/n < 5$ only when $n < 12$. For $n \ge 12$ the average degree can be 5 or more, and the icosahedron ($n = 12$, every degree 5) shows that the claim is false. The correct argument gives degree at most 5.`}
    ]
  });
}

/* Lesson 1.1 Graphs and Graph Models (Chartrand & Zhang, Section 1.1).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;

  // H: the graph used on the idea cards. The room above u is for the walker.
  const H = {ratio: 0.55, vertices: [
    {id: 'u', x: 0.12, y: 0.28}, {id: 'v', x: 0.12, y: 0.96}, {id: 'w', x: 0.55, y: 0.62}, {id: 'x', x: 0.92, y: 0.62}
  ], edges: ['uv', 'uw', 'vw', 'wx']};
  // The same drawing with four people in place of the letters (idea 1).
  const WHO = {u: 'Uma', v: 'Vera', w: 'Walid', x: 'Xia'};
  const PEOPLE = {...H, vertices: H.vertices.map(p => ({...p, label: '', who: WHO[p.id], side: p.x < 0.2 ? 'left' : 'below'}))};

  // The same graph drawn two ways (idea 5).
  const sq = {w: [0.2, 0.12], x: [0.8, 0.12], y: [0.8, 0.88], z: [0.2, 0.88]};
  const K1 = {ratio: 0.75, vertices: Object.entries(sq).map(([id, [x, y]]) => ({id, x, y})), edges: ['wx', 'wy', 'xz', 'yz']};
  const K2 = {ratio: 0.75, vertices: [
    {id: 'w', x: 0.2, y: 0.12}, {id: 'x', x: 0.8, y: 0.12}, {id: 'z', x: 0.8, y: 0.88}, {id: 'y', x: 0.2, y: 0.88}
  ], edges: ['wx', 'wy', 'xz', 'yz']};

  // G: the graph used in exercises 1 to 5.
  const G = {ratio: 0.55, vertices: [
    {id: 'a', x: 0.04, y: 0.5}, {id: 'b', x: 0.38, y: 0.06}, {id: 'c', x: 0.86, y: 0.06},
    {id: 'd', x: 0.86, y: 0.94}, {id: 'e', x: 0.38, y: 0.94}
  ], edges: ['ab', 'bc', 'bd', 'be', 'cd', 'de']};

  // Two look-alike drawings for exercise 6.
  const D1 = {ratio: 0.75, vertices: [
    {id: 'w', x: 0.2, y: 0.12}, {id: 'x', x: 0.8, y: 0.12}, {id: 'y', x: 0.8, y: 0.88}, {id: 'z', x: 0.2, y: 0.88}
  ], edges: ['wx', 'xy', 'yz', 'wz', 'wy']};
  const D2 = {ratio: 0.75, vertices: [
    {id: 'z', x: 0.2, y: 0.12}, {id: 'w', x: 0.8, y: 0.12}, {id: 'x', x: 0.8, y: 0.88}, {id: 'y', x: 0.2, y: 0.88}
  ], edges: ['wx', 'xy', 'yz', 'wz', 'xz']};

  // Five numbered vertices, no edges (exercise 7).
  const P5 = {ratio: 0.62, vertices: [
    {id: '1', x: 0.5, y: 0.04}, {id: '2', x: 0.94, y: 0.4}, {id: '3', x: 0.77, y: 0.96},
    {id: '4', x: 0.23, y: 0.96}, {id: '5', x: 0.06, y: 0.4}
  ], edges: []};

  // Courses for the exam model (exercises 8 and 9).
  const courses = [
    {id: 'C', x: 0.06, y: 0.22}, {id: 'L', x: 0.5, y: 0.06}, {id: 'S', x: 0.94, y: 0.3},
    {id: 'R', x: 0.74, y: 0.94}, {id: 'P', x: 0.24, y: 0.9}
  ];
  const examEdges = ['CL', 'CP', 'LP', 'LS', 'PR', 'RS'];

  GW.addLesson({
    id: '1-1',
    sec: '1.1',
    title: 'Graphs and Graph Models',

    ideas: [
      {title: 'Who knows whom?',
        body: r`
          Uma, Vera and Walid all know each other. Xia is new here and knows only Walid.

          We can draw this: a small circle for each person, and a line between two people when they know each other.`,
        figures: [{graph: PEOPLE, draw: true, walker: {at: 'u', path: ['w', 'x']}, alt: 'Four circles named Uma, Vera, Walid and Xia. Lines join Uma and Vera, Uma and Walid, Vera and Walid, and Walid and Xia. A little person, the walker, goes from Uma to Walid and then to Xia.'}],
        after: r`
          Uma has some news for Xia, but they do not know each other, so no line joins them. The little **walker** in the drawing takes the news along the lines instead: first to Walid, then on to Xia.

          Things, and the connections between them: that is what graph theory is about. The walker stays with you for the whole course and marks how far you have come.`},

      {title: 'What is a graph?',
        body: r`
          A **graph** $G$ consists of a finite nonempty set $V(G)$ of objects called **vertices** and a set $E(G)$ of 2-element subsets of $V(G)$ called **edges**.

          We write the edge $\{u, v\}$ simply as $uv$. A set has no order, so $uv$ and $vu$ name the same edge.

          To draw a graph, we draw a small circle for each vertex and a line between two circles for each edge. Here is a graph $H$:`,
        figures: [{graph: H, draw: true, alt: 'Graph H with vertices u, v, w, x and edges uv, uw, vw, wx'}],
        after: r`
          Here $V(H) = \{u, v, w, x\}$ and $E(H) = \{uv, uw, vw, wx\}$.

          This is the drawing of Uma, Vera, Walid and Xia again, with a letter for each name. The people are the vertices, and each pair of people who know each other is an edge.`},

      {title: 'Order and size',
        body: r`
          The number of vertices of a graph is its **order**, and the number of edges is its **size**. We usually write $n$ for the order and $m$ for the size, so the graph $H$ has order $n = 4$ and size $m = 4$.

          Two extreme cases have names. A graph of order 1 is **trivial**, and every other graph is **nontrivial**. A graph with no edges at all is **empty**.

          Because every edge is a set of exactly two different vertices, no edge joins a vertex to itself, and two vertices are never joined by more than one edge. Section 1.4 relaxes these rules.`},

      {title: 'Adjacent and incident',
        body: r`
          If $uv$ is an edge, then $u$ and $v$ are **adjacent** vertices, and the edge $uv$ **joins** $u$ and $v$. Two vertices that are not joined by an edge are **nonadjacent**.

          A vertex and an edge are **incident** when the vertex is one of the edge's two ends: both $u$ and $v$ are incident with $uv$. Two different edges that share a vertex, such as $uw$ and $wx$, are **adjacent edges**.`,
        figures: [{graph: H, draw: true, walker: {at: 'u'}, alt: 'Graph H again'}],
        after: r`In $H$, the vertex $w$ is adjacent to $u$, $v$ and $x$, while $u$ and $x$ are nonadjacent.`},

      {title: 'A drawing is not the graph',
        body: r`
          A graph is completely described by its two sets, $V(G)$ and $E(G)$. A drawing is only a picture of it: where the vertices sit, how long the lines are and whether lines cross make no difference.

          Both drawings below show the same graph, with vertex set $\{w, x, y, z\}$ and edge set $\{wx, wy, xz, yz\}$.`,
        figures: [
          {graph: K1, draw: true, caption: 'Two lines cross, but the crossing point is not a vertex.', alt: 'Drawing with a crossing'},
          {graph: K2, draw: true, caption: 'The same graph, drawn with no crossing.', alt: 'Drawing without a crossing'}
        ]},

      {title: 'Graphs as models',
        body: r`
          Many situations come down to *which pairs of things are related*. To build a **graph model**, decide what the vertices stand for and when two of them are joined. For example:

          - people, joined when they know each other, as in our first drawing;
          - cities, joined when a direct road connects them;
          - courses, joined when some student takes both, so their exams must not be at the same time.

          Once the model is built, questions about the situation become questions about the graph. You will build one yourself in the practice.`}
    ],

    exercises: [
      {id: 'edge-set', name: 'Build an edge set', type: 'tiles',
        prompt: r`Here is a graph $G$ with $V(G) = \{a, b, c, d, e\}$. Build its edge set: tap every pair of vertices that is joined by an edge.`,
        figures: [{graph: G, alt: 'Graph G with vertices a, b, c, d, e'}],
        lead: r`$E(G) =$`,
        tiles: ['ab', 'ce', 'bd', 'ac', 'de', 'be', 'ad', 'bc', 'ae', 'cd'],
        answer: ['ab', 'bc', 'bd', 'be', 'cd', 'de'],
        extra: '{item} is not an edge of $G$: no line joins those two vertices.',
        missing: 'Every line in the drawing is one edge. Count the lines and compare.',
        hints: ['Look at each line in the drawing. The two vertices at its ends form one edge.', 'The drawing has 6 lines, so $E(G)$ has 6 elements.'],
        explain: r`$E(G) = \{ab, bc, bd, be, cd, de\}$. The other four pairs, $ac$, $ad$, $ae$ and $ce$, are not edges.`},

      {id: 'size', name: 'Size of a graph', type: 'number',
        prompt: r`What is the size of $G$?`,
        figures: [{graph: G, alt: 'Graph G'}],
        answer: 6,
        wrong: {5: 'That is the order of $G$, the number of vertices. The size counts edges.'},
        hints: ['Size means the number of edges.'],
        explain: r`$G$ has $m = 6$ edges, so its size is 6. Its order is $n = 5$.`},

      {id: 'which-graphs', name: 'Which of these are graphs?', type: 'multi',
        prompt: r`Check each pair of sets against the definition. Which of these are graphs?`,
        options: [
          r`$V = \{a\}$, $\;E = \emptyset$`,
          r`$V = \{a, b\}$, $\;E = \{\{a, b\}, \{a, a\}\}$`,
          r`$V = \emptyset$, $\;E = \emptyset$`,
          r`$V = \{p, q, r\}$, $\;E = \{pq, qr, pr\}$`,
          r`$V = \{a, b, c\}$, $\;E = \{ab, cd\}$`,
          r`$V = \{1, 2, 3, \dots\}$, $\;E = \emptyset$`
        ],
        answer: [0, 3],
        why: {
          1: r`$\{a, a\}$ is the set $\{a\}$, which has only one element. Every edge must be a 2-element subset of $V$.`,
          2: r`The vertex set must be nonempty, so there is no graph with no vertices.`,
          4: r`$cd$ is not a subset of $V$, because $d$ is not a vertex.`,
          5: r`In our definition the vertex set must be finite.`
        },
        missing: r`At least one more of these is a graph. Test each option against all three conditions: $V$ is finite, $V$ is nonempty, and every edge is a 2-element subset of $V$.`,
        hints: [r`A graph needs three things: $V$ finite, $V$ nonempty, and every edge a 2-element subset of $V$. Test every option against all three.`, r`Exactly two of the six options pass all three tests.`],
        explain: r`Only the first and fourth are graphs. The first is the trivial graph: one vertex and no edges (a graph may have no edges, but it must have a vertex). The others fail one condition each: $\{a, a\} = \{a\}$ has one element, $V = \emptyset$ is empty, $cd$ uses a vertex that is not in $V$, and $\{1, 2, 3, \dots\}$ is infinite.`},

      {id: 'adjacent-d', name: 'Vertices adjacent to d', type: 'pick', pick: 'vertices',
        prompt: r`Tap every vertex of $G$ that is adjacent to $d$.`,
        graph: G, alt: 'Graph G: tap vertices to select them',
        answer: ['b', 'c', 'e'],
        extraFor: {d: 'A vertex is never adjacent to itself in a graph: an edge needs two different vertices.'},
        extra: '{item} is not joined to $d$ by an edge, so it is not adjacent to $d$.',
        missing: 'There is at least one more. Follow every line that ends at $d$.',
        hints: ['Two vertices are adjacent when an edge joins them. Follow each line that ends at $d$.'],
        explain: r`The edges at $d$ are $bd$, $cd$ and $de$, so the vertices adjacent to $d$ are $b$, $c$ and $e$.`},

      {id: 'incident-b', name: 'Edges incident with b', type: 'pick', pick: 'edges',
        prompt: r`Now tap every edge of $G$ that is incident with $b$.`,
        graph: G, alt: 'Graph G: tap edges to select them',
        answer: ['ab', 'bc', 'bd', 'be'],
        extra: '{item} does not have $b$ as one of its ends.',
        missing: 'There is at least one more edge with $b$ as an end.',
        hints: ['An edge is incident with $b$ when $b$ is one of its two ends.'],
        explain: r`The edges incident with $b$ are $ab$, $bc$, $bd$ and $be$. So $b$ is adjacent to every other vertex of $G$.`},

      {id: 'adjacent-edges', name: 'Adjacent edges', type: 'choice',
        prompt: r`Which of these is a pair of **adjacent edges** of $G$?`,
        figures: [{graph: G, alt: 'Graph G'}],
        options: ['$ab$ and $cd$', '$bc$ and $de$', '$cd$ and $de$', '$ab$ and $ce$'],
        answer: 2,
        why: {0: '$ab$ and $cd$ have no vertex in common.', 1: '$bc$ and $de$ have no vertex in common.', 3: '$ce$ is not an edge of $G$, so this is not a pair of edges.'},
        hints: ['Adjacent edges are two different edges with a vertex in common.'],
        explain: r`$cd$ and $de$ are different edges that share the vertex $d$, so they are adjacent edges.`},

      {id: 'same-graph', name: 'Same graph or not?', type: 'choice',
        prompt: r`Read the labels carefully. Do these two drawings show the same graph?`,
        figures: [
          {graph: D1, caption: 'First drawing', alt: 'First drawing'},
          {graph: D2, caption: 'Second drawing', alt: 'Second drawing'}
        ],
        options: ['Yes: both are a square with one diagonal.', 'No: their edge sets are different.', 'No: the vertices are in different places.'],
        answer: 1,
        why: {0: 'The shapes match, but compare the edges. Write down the edge set of each drawing.', 2: 'Where the vertices are placed never matters. Compare the vertex sets and the edge sets instead.'},
        hints: ['Write down the edge set of each drawing, using the labels.'],
        explain: r`Both have vertex set $\{w, x, y, z\}$. The first has edge set $\{wx, wy, wz, xy, yz\}$ and the second has $\{wx, wz, xy, xz, yz\}$: $wy$ is an edge only in the first, and $xz$ only in the second. Different edge sets mean different graphs. The two graphs do have the same structure; Chapter 3 calls such graphs *isomorphic*.`},

      {id: 'build-isolated', name: 'Build a graph of size 5', type: 'build',
        prompt: r`The graph below has vertex set $\{1, 2, 3, 4, 5\}$ and no edges yet. Add edges so that the graph has **size 5** and the vertex $1$ is adjacent to **no** other vertex.`,
        graph: P5, alt: 'Five vertices numbered 1 to 5: tap two vertices to join them',
        answer: ['23', '34', '45', '25', '24'],
        check(g, A) {
          if (A.nbrs(g, '1').length) return 'Vertex $1$ is joined to another vertex. Remove every edge at $1$.';
          if (g.E.length !== 5) return `Your graph has size ${g.E.length}. It needs exactly 5 edges.`;
          return true;
        },
        hints: ['Vertex $1$ must stay on its own, so use only the vertices $2, 3, 4, 5$.', r`Four vertices give $\binom{4}{2} = 6$ possible edges among them. You need any five of these.`],
        explain: r`Any five edges that join two of the vertices $2, 3, 4, 5$ will do, so there are several correct answers. Those four vertices have only $\binom{4}{2} = 6$ pairs, so without using $1$ the size can never go above 6. A vertex adjacent to no other vertex is called an **isolated vertex**.`},

      {id: 'exam-model', name: 'Build the exam model', type: 'build',
        prompt: r`
          **Exam scheduling.** A department offers five courses: Calculus ($C$), Linear Algebra ($L$), Physics ($P$), Statistics ($S$) and Programming ($R$). Four students are registered as follows:

          - Amal: $C$, $L$, $P$
          - Bilal: $L$, $S$
          - Dana: $P$, $R$
          - Omar: $R$, $S$

          Build the graph model: join two courses when at least one student takes both.`,
        graph: {ratio: 0.5, vertices: courses, edges: []}, alt: 'Five courses C, L, S, R, P: tap two to join them',
        answer: examEdges,
        check(g) {
          const want = examEdges.map(GW.edgeKey);
          const extra = g.E.filter(k => !want.includes(k));
          if (extra.length) { const [x, y] = extra[0].split('|'); return `No student takes both $${x}$ and $${y}$, so those two courses should not be joined.`; }
          const miss = want.filter(k => !g.E.includes(k)).length;
          if (miss) return `${miss === 1 ? 'One pair' : miss + ' pairs'} of courses that share a student ${miss === 1 ? 'is' : 'are'} still not joined. Go through the students one at a time.`;
          return true;
        },
        hints: ['Take the students one at a time. Amal takes three courses, so she gives three edges: one for every pair of her courses.', 'The finished graph has size 6.'],
        explain: r`Amal gives $CL$, $CP$ and $LP$; Bilal gives $LS$; Dana gives $PR$; Omar gives $RS$. So the edge set is $\{CL, CP, LP, LS, PR, RS\}$.`},

      {id: 'exam-slot', name: 'Exams at the same time', type: 'choice',
        prompt: r`Here is the exam model. Two adjacent courses cannot have their exams at the same time, because some student takes both. Which two courses **can** have their exams at the same time?`,
        figures: [{graph: {ratio: 0.6, vertices: courses, edges: examEdges}, alt: 'The exam model graph'}],
        options: ['$C$ and $S$', '$L$ and $P$', '$P$ and $R$', '$R$ and $S$'],
        answer: 0,
        why: {1: 'Amal takes both $L$ and $P$.', 2: 'Dana takes both $P$ and $R$.', 3: 'Omar takes both $R$ and $S$.'},
        hints: ['Look for two courses that are nonadjacent.'],
        explain: r`$C$ and $S$ are nonadjacent: no student takes both, so one time slot can hold both exams. The pairs $C$ and $R$, $L$ and $R$, and $P$ and $S$ are nonadjacent too. The question *how few time slots are needed?* leads to graph coloring in Chapter 10.`},

      {id: 'max-size', name: 'Largest size of order 5', type: 'number',
        prompt: r`What is the largest possible size of a graph of order 5?`,
        answer: 10,
        wrong: {20: 'That counts every edge twice: $uv$ and $vu$ are the same edge.', 25: 'An edge needs two *different* vertices, and $uv$ is the same edge as $vu$.'},
        hints: [r`An edge is a 2-element subset of the vertex set. How many 2-element subsets does a set with 5 elements have?`, r`Count the pairs: the first vertex pairs with 4 others, the second with 3 new ones, and so on: $4 + 3 + 2 + 1$.`],
        explain: r`A graph of order 5 reaches size 10 when every two of its vertices are adjacent. Graphs like this are called *complete graphs*; they appear in Section 1.3. The next question asks why no graph of order 5 can have more.`},

      {id: 'why-max', name: 'Which argument is a proof?', type: 'choice',
        prompt: r`Which argument **proves** that every graph of order 5 has size at most 10?`,
        options: [
          r`I drew a graph of order 5 with 10 edges and could not add another edge, so 10 is the largest possible size.`,
          r`Each of the 5 vertices is adjacent to at most 4 others, so $m \le 4 + 4 + 4 + 4 + 4 = 20$.`,
          r`Every edge is a 2-element subset of $V(G)$, and a set with 5 elements has exactly $\binom{5}{2} = 10$ such subsets, so $m \le 10$.`,
          r`An edge is a 2-element set, so each vertex is adjacent to at most 2 others; adding over the 5 vertices gives $m \le 10$.`
        ],
        answer: 2,
        why: {
          0: 'This shows only that one particular graph has no room for another edge. A proof has to cover every graph of order 5, not one example.',
          1: r`Every step is true, but the conclusion is $m \le 20$, not $m \le 10$. Adding up over the vertices counts every edge twice, once at each end.`,
          3: r`An edge has exactly two ends, but a vertex can lie on many edges. In the graph $G$ earlier, $b$ was adjacent to 4 vertices.`
        },
        hints: ['A proof must work for every graph of order 5 at once, not just for one drawing.', 'Check that each argument really reaches the conclusion $m \\le 10$, and that every step is true.'],
        explain: r`Whatever the graph, $E(G)$ is a set of 2-element subsets of $V(G)$, and there are only $\binom{5}{2} = 10$ of those, so $m \le 10$. The same argument shows that every graph of order $n$ has size $m \le \binom{n}{2} = \frac{n(n-1)}{2}$. An example can show that a value is *reached*; only an argument that covers every graph shows it can never be *exceeded*.`}
    ]
  });
}

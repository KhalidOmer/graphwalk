/* Lesson 4.3 The Minimum Spanning Tree Problem (Chartrand & Zhang, Section 4.3).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;

  // Idea 1: a connected graph with a spanning tree highlighted.
  const SPAN = {ratio: 0.5, vertices: [
    {id: 'a', x: 0, y: 0.1}, {id: 'b', x: 0.35, y: 0.1}, {id: 'c', x: 0.7, y: 0.1}, {id: 'd', x: 1, y: 0.5},
    {id: 'e', x: 0.7, y: 0.9}, {id: 'f', x: 0.35, y: 0.9}, {id: 'g', x: 0, y: 0.9}],
    edges: ['ab', 'bc', 'cd', 'de', 'ef', 'fg', 'ag', 'bf', 'ce', 'bg'], highlight: ['ab', 'bc', 'cd', 'de', 'bf', 'fg']};

  // Ideas 2 and 3: a small weighted graph and its minimum spanning tree (two exist; total weight 10).
  const SMALL = {ratio: 0.55, vertices: [
    {id: 'w', x: 0.5, y: 0}, {id: 'v', x: 0, y: 0.45}, {id: 'x', x: 1, y: 0.45}, {id: 'y', x: 0.2, y: 1}, {id: 'z', x: 0.8, y: 1}],
    edges: ['vw', 'wx', 'vy', 'xz', 'yz', 'wy', 'wz'],
    weights: {vw: 2, wx: 3, vy: 4, xz: 1, yz: 5, wy: 6, wz: 3}};

  // Exercises 2, 3, 5: the weighted graph for Kruskal and Prim (minimum weight 16).
  const BIG = {ratio: 0.65, vertices: [
    {id: 'a', x: 0, y: 0.5}, {id: 'b', x: 0.25, y: 0.03}, {id: 'c', x: 0.25, y: 0.97}, {id: 'd', x: 0.5, y: 0.5},
    {id: 'e', x: 0.75, y: 0.03}, {id: 'f', x: 0.75, y: 0.97}, {id: 'g', x: 1, y: 0.5}],
    edges: ['ab', 'ac', 'ad', 'bd', 'cd', 'be', 'de', 'df', 'cf', 'eg', 'fg', 'dg'],
    weights: {ab: 4, ac: 3, ad: 5, bd: 2, cd: 2, be: 6, de: 3, df: 4, cf: 7, eg: 5, fg: 2, dg: 8}};

  // Exercise 1: an unweighted graph; any spanning tree is accepted.
  const PICK = {ratio: 0.55, vertices: [
    {id: 'a', x: 0, y: 0.05}, {id: 'b', x: 0.5, y: 0.05}, {id: 'c', x: 1, y: 0.05},
    {id: 'd', x: 0, y: 0.95}, {id: 'e', x: 0.5, y: 0.95}, {id: 'f', x: 1, y: 0.95}],
    edges: ['ab', 'bc', 'de', 'ef', 'ad', 'be', 'cf', 'ae']};

  // Exercise 4: a fan on six vertices (minimum weight 11).
  const FAN = {ratio: 0.6, vertices: [
    {id: 'p', x: 0.5, y: 0}, {id: 'q', x: 1, y: 0.25}, {id: 'r', x: 1, y: 0.8}, {id: 's', x: 0.5, y: 1}, {id: 't', x: 0, y: 0.8}, {id: 'u', x: 0, y: 0.25}],
    edges: ['pq', 'qr', 'rs', 'st', 'tu', 'pu', 'pr', 'ps', 'pt'],
    weights: {pq: 4, qr: 3, rs: 5, st: 1, tu: 6, pu: 2, pr: 2, ps: 3, pt: 4}};

  GW.addLesson({
    id: '4-3',
    sec: '4.3',
    title: 'The Minimum Spanning Tree Problem',

    ideas: [
      {title: 'Spanning trees',
        body: r`
          A subgraph of $G$ is **spanning** if it contains every vertex of $G$. A **spanning tree** of $G$ is a spanning subgraph that is a tree. The highlighted edges below form a spanning tree.`,
        figures: [{graph: SPAN, caption: 'A spanning tree (highlighted)', alt: 'A graph on seven vertices with six highlighted edges forming a tree'}],
        after: r`Every connected graph has a spanning tree: delete edges that lie on cycles until none is left, as in the proof of Theorem 4.7. So a graph is connected if and only if it has a spanning tree.`},

      {title: 'The minimum spanning tree problem',
        body: r`
          In a **weighted graph**, each edge has a number, its **weight**: a cost, a length or a time. The weight of a subgraph is the sum of the weights of its edges.

          Suppose the vertices are buildings and the weights are the costs of laying cable between them. To connect every building as cheaply as possible, we need a spanning tree of minimum weight: a **minimum spanning tree**. (A cheapest connecting network has no cycle, since any edge on a cycle could be removed.)`,
        figures: [{graph: SMALL, caption: 'A weighted graph', alt: 'Five vertices v, w, x, y, z with edge weights'}]},

      {title: "Kruskal's algorithm",
        body: r`
          **Kruskal's algorithm.** Look at the edges from lightest to heaviest. Add an edge if it does not form a cycle with the edges already chosen; otherwise skip it. Stop after $n - 1$ edges.

          On the graph below: take $xz$ (1), then $vw$ (2), then one of $wx$ and $wz$ (both 3). The other one would now close a cycle, so it is skipped. Then take $vy$ (4). That is $4 = n - 1$ edges, so we stop. The result is a minimum spanning tree of weight $1 + 2 + 3 + 4 = 10$.`,
        figures: [{graph: {...SMALL, highlight: ['xz', 'vw', 'wx', 'vy']}, caption: "Kruskal's tree (with $wx$; $wz$ works too)", alt: 'The weighted graph with the tree xz, vw, wx, vy highlighted'}],
        after: r`When weights are tied, the algorithm may choose either edge. Different choices can give different trees, but every tree it produces has the minimum weight.`},

      {title: "Prim's algorithm",
        body: r`
          **Prim's algorithm.** Start with a single vertex. At each step, add a lightest edge that joins a vertex of the tree built so far to a vertex outside it. Stop when every vertex is in the tree.

          Kruskal's algorithm may grow several pieces that join up at the end; Prim's algorithm always grows one tree. Both always produce a minimum spanning tree.`}
    ],

    exercises: [
      {id: 'pick-spanning', name: 'A spanning tree', type: 'pick', pick: 'edges',
        prompt: 'Tap the edges of a spanning tree of this graph. Any spanning tree is accepted.',
        graph: PICK, alt: 'A graph on six vertices a to f: tap the edges',
        answer: ['ab', 'bc', 'ad', 'de', 'ef'],
        check(a, A, V) {
          const T = {V, E: a};
          if (a.length !== V.length - 1) return `A spanning tree of a graph of order ${V.length} has ${V.length - 1} edges (Theorem 4.4). You chose ${a.length}.`;
          if (A.components(T) > 1) return 'Your edges do not connect all the vertices. With the right number of edges, that means they also contain a cycle.';
          return true;
        },
        hints: ['A spanning tree of a graph of order 6 has 5 edges.', 'Choose edges that reach every vertex without closing a cycle.'],
        explain: r`For example $ab, bc, ad, de, ef$. Any 5 edges that connect all six vertices form a spanning tree, since a connected graph of order 6 and size 5 is a tree (Theorem 4.8). This graph has many spanning trees.`},

      {id: 'kruskal', name: "Run Kruskal's algorithm", type: 'trace', algorithm: 'kruskal',
        prompt: "Run Kruskal's algorithm on this graph: tap the edges in the order the algorithm adds them.",
        graph: BIG, alt: 'A weighted graph on seven vertices a to g: tap the edges in order',
        hints: ['Start with the lightest edges: there are three of weight 2, in any order.', 'Before adding an edge, check whether its ends are already joined by edges you have chosen.'],
        explain: r`One run: $bd$, $cd$, $fg$ (weight 2, in any order), then $ac$ and $de$ (weight 3, in any order). Next come the two edges of weight 4: $ab$ is skipped, because $a, c, d, b$ already joins its ends, and $df$ is added. That is 6 edges, so the algorithm stops. Total weight: 16.`},

      {id: 'prim', follows: true, name: "Run Prim's algorithm", type: 'trace', algorithm: 'prim', start: 'g',
        prompt: r`Now run Prim's algorithm on the same graph, starting at $g$: tap the edges in the order the algorithm adds them.`,
        graph: BIG, alt: 'The same weighted graph: tap the edges in order, starting from g',
        hints: [r`From $g$, the lightest edge is $fg$.`, 'At each step, look only at edges with exactly one end in the tree built so far.'],
        explain: r`From $g$: $fg$ (2), then $df$ (4), then $cd$ and $bd$ (both 2, in either order), then $ac$ and $de$ (both 3, in either order). Total weight 16, the same as Kruskal's tree; here it is even the same tree.`},

      {id: 'mst-weight', name: 'Minimum weight', type: 'number',
        prompt: 'What is the weight of a minimum spanning tree of this graph?',
        figures: [{graph: FAN, caption: 'A weighted graph', alt: 'Six vertices p to u: a 6-cycle with three edges from p'}],
        answer: 11,
        wrong: {
          12: r`12 is the weight of a spanning tree, but not of a minimum one. After $st$, $pu$, $pr$ and $qr$, which is the lightest edge that closes no cycle?`,
          8: r`A spanning tree of a graph of order 6 has 5 edges. Did you stop too early?`
        },
        hints: ["Run Kruskal's algorithm: list the edges from lightest to heaviest.", 'A spanning tree of this graph has 5 edges.'],
        explain: r`Kruskal's algorithm takes $st$ (1), $pu$ (2), $pr$ (2), $qr$ (3) and $ps$ (3). That is 5 edges, of total weight $1 + 2 + 2 + 3 + 3 = 11$.`},

      {id: 'why-skip', follows: true, name: 'Choose the reason', type: 'choice',
        prompt: r`When Kruskal's algorithm reaches the edge $ab$ (weight 4) in the graph of the earlier exercise, it skips it. Why?`,
        figures: [{graph: BIG, caption: 'The graph from the Kruskal exercise', alt: 'The weighted graph on seven vertices'}],
        options: [
          r`$ab$ is heavier than every edge chosen before it.`,
          r`$b$ already has an edge in the tree.`,
          r`$a$ and $b$ are already joined by chosen edges ($a, c, d, b$), so adding $ab$ would form a cycle.`,
          r`$ab$ lies on no cycle of the graph.`
        ],
        answer: 2,
        why: {
          0: r`Kruskal's algorithm adds heavier edges all the time: $df$ has the same weight 4 and is added.`,
          1: 'A vertex can have any number of edges in a tree. Only cycles are forbidden.',
          3: r`$ab$ does lie on a cycle, for example $a, b, d, a$. And lying on no cycle (being a bridge) would force it into every spanning tree.`
        },
        hints: ['Kruskal skips an edge for exactly one reason.'],
        explain: r`Kruskal's algorithm skips an edge only when it would close a cycle with the edges already chosen. By the time $ab$ is reached, $ac$, $cd$ and $bd$ are chosen, and they join $a$ to $b$.`},

      {id: 'mst-facts', name: 'True or false?', type: 'multi',
        prompt: 'Which statements are true for every connected weighted graph?',
        options: [
          'If all the edge weights are different, there is only one minimum spanning tree.',
          'The heaviest edge never belongs to a minimum spanning tree.',
          'Some minimum spanning tree contains a lightest edge of the graph.',
          "Kruskal's and Prim's algorithms always produce the same tree.",
          "Kruskal's and Prim's algorithms always produce trees of the same total weight."
        ],
        answer: [0, 2, 4],
        why: {
          1: 'If the heaviest edge is a bridge, every spanning tree contains it.',
          3: 'With tied weights they can choose different edges: in a triangle with three edges of weight 1, the two algorithms can return different paths.'
        },
        missing: 'At least one more statement is true.',
        hints: ['Think about what the first step of Kruskal\'s algorithm does.', 'Both algorithms always produce a minimum spanning tree.'],
        explain: r`Kruskal's algorithm starts with a lightest edge, so some minimum spanning tree contains one. Both algorithms give minimum spanning trees, so their weights agree, though with ties the trees may differ. With all weights different the minimum spanning tree is unique, but the heaviest edge can still be in it when it is a bridge.`}
    ]
  });
}

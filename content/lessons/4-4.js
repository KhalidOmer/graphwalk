/* Lesson 4.4 Excursion: The Number of Spanning Trees (Chartrand & Zhang, Section 4.4).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const ring = (ids, rad = 0.5, start = -90) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    return {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
  });

  // The Pruefer code of a labelled tree {V, E} with numeric labels: repeatedly delete the leaf with the
  // smallest label and write down its neighbor, until two vertices remain. Returns [{leaf, nbr}] steps.
  const pruferSteps = (V, E) => {
    let vs = V.slice(), es = E.slice();
    const steps = [];
    while (vs.length > 2) {
      const deg = v => es.filter(k => k.split('|').includes(v)).length;
      const leaf = vs.filter(v => deg(v) === 1).sort((a, b) => a - b)[0];
      const k = es.find(e => e.split('|').includes(leaf));
      steps.push({leaf, nbr: k.split('|').find(x => x !== leaf)});
      vs = vs.filter(v => v !== leaf); es = es.filter(e => e !== k);
    }
    return steps;
  };
  GW.prufer = pruferSteps;

  // Idea 1: K4's sixteen spanning trees are 12 paths and 4 stars. Idea 3: a labelled tree of order 6.
  const T6 = {ratio: 0.5, vertices: [
    {id: '1', x: 0, y: 0.05}, {id: '4', x: 0.3, y: 0.5}, {id: '2', x: 0, y: 0.95}, {id: '5', x: 0.6, y: 0.5},
    {id: '3', x: 0.9, y: 0.05}, {id: '6', x: 0.9, y: 0.95}],
    edges: ['14', '24', '45', '35', '56']};

  // Exercise 1: two triangles sharing a vertex.
  const BOWTIE = {ratio: 0.5, vertices: [{id: 'a', x: 0, y: 0.05}, {id: 'b', x: 0, y: 0.95}, {id: 'c', x: 0.5, y: 0.5}, {id: 'd', x: 1, y: 0.05}, {id: 'e', x: 1, y: 0.95}],
    edges: ['ab', 'ac', 'bc', 'cd', 'ce', 'de']};
  // Exercise 2: a labelled tree of order 7 with code (5, 5, 6, 7, 6).
  const T7 = {ratio: 0.5, vertices: [
    {id: '1', x: 0, y: 0.05}, {id: '2', x: 0, y: 0.95}, {id: '5', x: 0.25, y: 0.5}, {id: '6', x: 0.5, y: 0.5},
    {id: '3', x: 0.5, y: 0.02}, {id: '7', x: 0.75, y: 0.5}, {id: '4', x: 1, y: 0.5}],
    edges: ['15', '25', '56', '36', '67', '47']};
  const T7g = {V: T7.vertices.map(v => v.id), E: T7.edges.map(GW.edgeKey)};
  const code7 = pruferSteps(T7g.V, T7g.E).map(s => s.nbr);
  // Exercise 4: K4 minus the edge 24.
  const K4E = {square: true, ratio: 0.7, vertices: [{id: '1', x: 0.5, y: 0}, {id: '2', x: 1, y: 0.5}, {id: '3', x: 0.5, y: 1}, {id: '4', x: 0, y: 0.5}],
    edges: ['12', '13', '14', '23', '34']};

  GW.addLesson({
    id: '4-4',
    sec: '4.4',
    title: 'Excursion: The Number of Spanning Trees',
    blurb: 'An optional excursion, as in the book: counting spanning trees, and Cayley\'s formula.',

    ideas: [
      {title: 'Counting spanning trees',
        body: r`
          This section is an optional excursion, as in the book.

          How many spanning trees does a connected graph have? Here we count spanning trees as **subgraphs**: two different sets of edges count as two trees, even when the trees are isomorphic.

          - A tree has exactly one spanning tree: itself.
          - The cycle $C_n$ has $n$ spanning trees: delete any one of its $n$ edges.
          - $K_4$ has 16 spanning trees: 12 of them are paths and 4 are stars.`},

      {title: "Cayley's formula",
        body: r`
          **Theorem 4.15 (Cayley).** The number of distinct trees of order $n$ with a specified vertex set is $n^{n-2}$.

          Equivalently, $K_n$ has $n^{n-2}$ spanning trees. For $n = 2, 3, 4, 5, 6$ this gives $1, 3, 16, 125, 1296$. Compare this with the number of trees of order 5 **up to isomorphism**, which is only 3: labels make a big difference.`},

      {title: 'Codes for labelled trees',
        body: r`
          The proof of Cayley's formula matches labelled trees with sequences. For a tree with vertex set $\{1, 2, \dots, n\}$, where $n \ge 3$: delete the leaf with the **smallest label** and write down its neighbor. Repeat until only two vertices remain. The result is a sequence of length $n - 2$, called the **Prüfer code** of the tree.

          For the tree below: delete 1 (write 4), then 2 (write 4). Now 4 is a leaf too, but 3 is smaller: delete 3 (write 5), then 4 (write 5). Two vertices remain, so the code is $(4, 4, 5, 5)$.`,
        figures: [{graph: T6, caption: r`Code $(4, 4, 5, 5)$`, alt: 'Labelled tree: 1 and 2 joined to 4, 4 joined to 5, and 5 joined to 3 and 6'}],
        after: r`
          A vertex of degree $d$ appears exactly $d - 1$ times in the code, so the leaves never appear. Every sequence of length $n - 2$ with entries from $\{1, \dots, n\}$ is the code of exactly one tree. There are $n^{n-2}$ such sequences, which proves Cayley's formula.

          To rebuild the tree from a code: join the first entry to the smallest label that does not appear in the code; cross out both that label and the first entry, and repeat with the rest of the code, always skipping labels already used. At the end, join the two labels that are left.`},

      {title: 'The Matrix Tree Theorem',
        body: r`
          For other graphs there is a formula too. For a graph $G$ with vertices $v_1, \dots, v_n$, let $C$ be the $n \times n$ matrix with $\deg v_i$ on the diagonal, $-1$ in position $(i, j)$ when $v_i v_j$ is an edge, and $0$ otherwise.

          **Theorem 4.16 (Matrix Tree Theorem).** The number of spanning trees of $G$ equals every cofactor of $C$.

          For the cycle $C_4$, deleting the first row and column of $C$ leaves
          $$\det\begin{pmatrix} 2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 2 \end{pmatrix} = 2(4 - 1) + 1 \cdot (-2) = 4,$$
          and indeed $C_4$ has 4 spanning trees.`}
    ],

    exercises: [
      {id: 'bowtie', name: 'Two triangles', type: 'number',
        prompt: 'How many spanning trees does this graph have?',
        figures: [{graph: BOWTIE, caption: 'Two triangles sharing a vertex', alt: 'Triangles abc and cde sharing the vertex c'}],
        answer: 9,
        wrong: {
          6: 'Each triangle loses one edge, and the two choices are independent: multiply, do not add.',
          5: 'A spanning tree of a graph of order 5 has 4 edges, so 2 of the 6 edges are deleted. Which pairs work?'
        },
        hints: ['A spanning tree has 4 of the 6 edges. Which 2 edges must go?', 'A spanning tree must break both triangles, so it deletes exactly one edge from each.'],
        explain: r`A spanning tree has $5 - 1 = 4$ edges, so it deletes 2 of the 6 edges, and it must break both triangles. So it deletes exactly one edge of each triangle, and every such choice gives a spanning tree: $3 \cdot 3 = 9$.`},

      {id: 'prufer-code', name: 'Write the code', type: 'tiles', ordered: true, reuse: true,
        prompt: 'Write the Prüfer code of this labelled tree: tap the labels in order.',
        figures: [{graph: T7, caption: 'A labelled tree of order 7', alt: 'Labelled tree: 1 and 2 joined to 5, 5 to 6, 3 to 6, 6 to 7, 7 to 4'}],
        tiles: ['1', '2', '3', '4', '5', '6', '7'], open: '(', close: ')', sep: ', ',
        answer: code7,
        check(a) {
          const steps = pruferSteps(T7g.V, T7g.E);
          for (let i = 0; i < Math.min(a.length, steps.length); i++) {
            if (a[i] !== steps[i].nbr) return `Entry ${i + 1}: at this step the leaf with the smallest label is $${steps[i].leaf}$, and its neighbor is $${steps[i].nbr}$.`;
          }
          if (a.length < steps.length) return `The code of a tree of order 7 has $7 - 2 = 5$ entries. You have ${a.length}.`;
          if (a.length > steps.length) return 'The code of a tree of order 7 has $7 - 2 = 5$ entries: stop when two vertices remain.';
          return true;
        },
        hints: ['The leaves are 1, 2, 3 and 4. Start by deleting 1 and writing down its neighbor.', 'After deleting 1 and 2, vertex 5 has become a leaf. Is it the smallest leaf now?'],
        explain: r`Delete 1 (write 5), delete 2 (write 5), delete 3 (write 6), delete 4 (write 7), and now 5 is the smallest leaf: delete it (write 6). Two vertices, 6 and 7, remain. The code is $(5, 5, 6, 7, 6)$. Check: 5 and 6 have degree 3 and appear twice; 7 has degree 2 and appears once.`},

      {id: 'build-from-code', name: 'Rebuild the tree', type: 'build',
        prompt: r`Build the labelled tree with Prüfer code $(2, 6, 2, 6)$.`,
        graph: {square: true, ratio: 0.85, showDeg: true, vertices: ring(['1', '2', '3', '4', '5', '6']), edges: []},
        alt: 'Six vertices 1 to 6 with degree labels: tap two vertices to join them',
        answer: [['1', '2'], ['3', '6'], ['2', '4'], ['2', '6'], ['5', '6']],
        check(g, A) {
          if (g.E.length !== 5 || A.components(g) > 1) return 'A tree of order 6 is connected and has 5 edges. Your graph is not a tree yet.';
          const code = pruferSteps(g.V, g.E).map(s => s.nbr);
          if (code.join() !== '2,6,2,6') return `Your tree has code $(${code.join(', ')})$, not $(2, 6, 2, 6)$.`;
          return true;
        },
        hints: ['Which vertices do not appear in the code? Those are the leaves. Which vertices have degree 3?', 'The first leaf deleted is 1, and its neighbor is the first entry, 2. Continue with the rest of the code.'],
        explain: r`Vertices 2 and 6 appear twice, so they have degree 3; 1, 3, 4 and 5 are leaves. Rebuilding: join 2 to 1, then 6 to 3, then 2 to 4, then 6 to 2; the labels left are 5 and 6, so join them. The edges are $12, 36, 24, 26, 56$: a double star.`},

      {id: 'matrix-tree', name: 'Use the theorem', type: 'number',
        prompt: r`The graph shown is $K_4$ on the vertices $1, 2, 3, 4$, minus the edge $24$. Its matrix, with rows and columns in the order $1, 2, 3, 4$, is
          $$C = \begin{pmatrix} 3 & -1 & -1 & -1 \\ -1 & 2 & -1 & 0 \\ -1 & -1 & 3 & -1 \\ -1 & 0 & -1 & 2 \end{pmatrix}.$$
          How many spanning trees does it have?`,
        figures: [{graph: K4E, caption: r`$K_4$ minus the edge $24$`, alt: 'Four vertices 1 to 4; every pair adjacent except 2 and 4'}],
        answer: 8,
        wrong: {
          16: r`16 is the number for $K_4$. Removing an edge loses every spanning tree that used it.`,
          10: 'Check your determinant: expand along the first row, and watch the signs.'
        },
        hints: ['Delete the first row and the first column, and compute the determinant of the $3 \\times 3$ matrix that remains.', r`The remaining matrix is $\begin{pmatrix} 2 & -1 & 0 \\ -1 & 3 & -1 \\ 0 & -1 & 2 \end{pmatrix}$.`],
        explain: r`Deleting the first row and column leaves a matrix with determinant $2(3 \cdot 2 - 1) - (-1)\big((-1) \cdot 2 - 0\big) = 10 - 2 = 8$. A check by counting: each edge of $K_4$ lies in $16 \cdot 3 / 6 = 8$ of its 16 spanning trees, so deleting one edge leaves $16 - 8 = 8$.`},

      {id: 'count-facts', name: 'True or false?', type: 'multi',
        prompt: 'Which of these statements are true?',
        options: [
          r`$K_5$ has 125 spanning trees.`,
          r`There are 125 trees of order 5, up to isomorphism.`,
          'A connected graph with exactly one spanning tree is a tree.',
          'Every vertex of a labelled tree appears in its Prüfer code at least once.',
          r`A vertex of degree $d$ appears exactly $d - 1$ times in the Prüfer code.`
        ],
        answer: [0, 2, 4],
        why: {
          1: r`Up to isomorphism there are only 3 trees of order 5. The number 125 counts labelled trees.`,
          3: 'Leaves never appear: a vertex of degree 1 appears $1 - 1 = 0$ times.'
        },
        missing: 'At least one more statement is true. Think about a connected graph that contains a cycle: how many spanning trees can it have?',
        hints: ['If a connected graph has a cycle, deleting different edges of the cycle leads to different spanning trees.'],
        explain: r`$K_5$ has $5^3 = 125$ spanning trees by Cayley's formula, but only 3 trees of order 5 up to isomorphism. A connected graph with a cycle has at least as many spanning trees as the cycle has edges, so a connected graph with only one spanning tree has no cycle: it is a tree. In the code, each vertex appears $\deg - 1$ times, so leaves never appear.`}
    ]
  });
}

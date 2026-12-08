/* Lesson 2.4 Excursion: Graphs and Matrices (Chartrand & Zhang, Section 2.4).
   Text is Markdown with $maths$. Matrices are generated from the graph data below, so they always match the drawings. */
{
  const r = String.raw;
  const ring = (ids, rad = 0.5, start = -90) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    return {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
  });
  const key = e => GW.edgeKey(e);
  // Adjacency matrix of (vertex order, edge list), with row and column labels.
  const adj = (ids, edges) => {
    const E = new Set(edges.map(key));
    const rows = ids.map(a => ids.map(b => (a !== b && E.has(GW.ekey(a, b)) ? 1 : 0)));
    return `\\begin{array}{c|${'c'.repeat(ids.length)}} & ${ids.join(' & ')} \\\\ \\hline ${ids.map((a, i) => a + ' & ' + rows[i].join(' & ')).join(' \\\\ ')} \\end{array}`;
  };
  // Incidence matrix: rows are vertices, columns are the edges e_1, e_2, ... in the given order.
  const inc = (ids, edges) => {
    const cols = edges.map((e, j) => `e_{${j + 1}}`);
    const rows = ids.map(a => edges.map(e => GW.parseEdge(e).includes(a) ? 1 : 0));
    return `\\begin{array}{c|${'c'.repeat(edges.length)}} & ${cols.join(' & ')} \\\\ \\hline ${ids.map((a, i) => a + ' & ' + rows[i].join(' & ')).join(' \\\\ ')} \\end{array}`;
  };
  const bm = rows => `\\begin{bmatrix} ${rows.map(x => x.join(' & ')).join(' \\\\ ')} \\end{bmatrix}`;

  // H: the graph from Section 1.1.
  const Hv = ['u', 'v', 'w', 'x'], He = ['uv', 'uw', 'vw', 'wx'];
  const H = {ratio: 0.5, vertices: [
    {id: 'u', x: 0.12, y: 0.1}, {id: 'v', x: 0.12, y: 0.9}, {id: 'w', x: 0.55, y: 0.5}, {id: 'x', x: 0.92, y: 0.5}
  ], edges: He};

  // Exercise 1: build the graph from this matrix.
  const Bv = ['a', 'b', 'c', 'd', 'e'], Be = ['ab', 'ad', 'bc', 'be', 'cd'];
  const B5 = {square: true, ratio: 0.9, vertices: ring(Bv), edges: []};

  // Exercise 3: size from a matrix (7 edges).
  const Sv = ['a', 'b', 'c', 'd', 'e'], Se = ['ab', 'ac', 'ad', 'bc', 'bd', 'ce', 'de'];

  GW.addLesson({
    id: '2-4',
    sec: '2.4',
    title: 'Excursion: Graphs and Matrices',

    ideas: [
      {title: 'The adjacency matrix',
        body: r`
          List the vertices of a graph $G$ in some order $v_1, v_2, \dots, v_n$. The **adjacency matrix** of $G$ is the $n \times n$ matrix $A = [a_{ij}]$ with
          $$a_{ij} = \begin{cases} 1 & \text{if } v_i v_j \in E(G), \\ 0 & \text{otherwise.} \end{cases}$$

          Here is the graph $H$ from Section 1.1, with its vertices in the order $u, v, w, x$:`,
        figures: [{graph: H, alt: 'Graph H with vertices u, v, w, x'}],
        after: `$$${adj(Hv, He)}$$

Three things are true for every graph: $A$ is **symmetric** (since $v_iv_j$ and $v_jv_i$ are the same edge), its **diagonal is all zeros** (no edge joins a vertex to itself), and **row $i$ adds up to $\\deg v_i$**.`},

      {title: 'The incidence matrix',
        body: `
          Now also list the edges $e_1, \\dots, e_m$. The **incidence matrix** of $G$ is the $n \\times m$ matrix $M = [m_{ij}]$ with $m_{ij} = 1$ if $v_i$ is incident with $e_j$, and $0$ otherwise.

          For $H$, with $e_1 = uv$, $e_2 = uw$, $e_3 = vw$, $e_4 = wx$:
          $$${inc(Hv, He)}$$

          Again **row $i$ adds up to $\\deg v_i$**. And **every column contains exactly two 1s**, one for each end of its edge.`},

      {title: 'Counting the 1s two ways',
        body: r`
          Count the 1s in the incidence matrix $M$ in two ways.

          - **Row by row:** row $i$ contains $\deg v_i$ ones, so there are $\sum_{i=1}^{n} \deg v_i$ ones.
          - **Column by column:** each of the $m$ columns contains two 1s, so there are $2m$ ones.

          The two counts are equal, so $\sum_{i=1}^n \deg v_i = 2m$. This is the First Theorem of Graph Theory again, proved by the same idea as in Section 2.1: count one collection of things in two different ways.`}
    ],

    exercises: [
      {id: 'build-from-matrix', name: 'Build from a matrix', type: 'build',
        prompt: `Build the graph with this adjacency matrix (vertices in the order $a, b, c, d, e$):

$$${adj(Bv, Be)}$$`,
        graph: B5, alt: 'Five vertices a to e: tap two vertices to join them',
        answer: Be,
        check(g) {
          const want = Be.map(key);
          const extra = g.E.filter(k => !want.includes(k));
          if (extra.length) { const [p, q] = extra[0].split('|'); return `The entry in row $${p}$, column $${q}$ is $0$, so $${p}$ and $${q}$ are not adjacent.`; }
          const miss = want.length - g.E.length;
          if (miss) return `Your graph is missing ${miss === 1 ? 'an edge' : miss + ' edges'}. Every 1 in the matrix is an edge; you only need to read the entries above the diagonal.`;
          return true;
        },
        hints: ['Read the matrix row by row: a 1 in row $p$, column $q$ means $p$ and $q$ are adjacent.', 'Because the matrix is symmetric, the entries above the diagonal already list every edge once.'],
        explain: r`The 1s above the diagonal are in positions $ab$, $ad$, $bc$, $be$ and $cd$, so those are the 5 edges. Each appears twice in the matrix, once on each side of the diagonal.`},

      {id: 'which-matrices', name: 'Which are adjacency matrices?', type: 'multi',
        prompt: r`Which of these matrices are adjacency matrices of graphs?`,
        options: [
          `$${bm([[0, 1, 1], [1, 0, 0], [1, 0, 0]])}$`,
          `$${bm([[0, 1, 0], [0, 0, 1], [1, 0, 0]])}$`,
          `$${bm([[1, 1, 0], [1, 0, 1], [0, 1, 0]])}$`,
          `$${bm([[0, 2, 1], [2, 0, 1], [1, 1, 0]])}$`,
          `$${bm([[0, 0, 0], [0, 0, 0], [0, 0, 0]])}$`
        ],
        answer: [0, 4],
        why: {
          1: r`Not symmetric: $a_{12} = 1$ but $a_{21} = 0$. In a graph, $v_1$ is adjacent to $v_2$ exactly when $v_2$ is adjacent to $v_1$.`,
          2: r`$a_{11} = 1$ would be an edge from $v_1$ to itself, which a graph cannot have.`,
          3: r`An entry $2$ would mean two edges joining the same pair of vertices. In a graph every entry is $0$ or $1$.`
        },
        missing: 'At least one more of these is an adjacency matrix. Remember that a graph may have no edges at all.',
        hints: ['Check three things: every entry is 0 or 1, the diagonal is all zeros, and the matrix is symmetric.'],
        explain: r`A matrix is the adjacency matrix of a graph exactly when its entries are 0 or 1, its diagonal is zero, and it is symmetric. The first is a path with $v_1$ in the middle; the last is the empty graph of order 3.`},

      {id: 'size-from-matrix', name: 'Size from a matrix', type: 'number',
        prompt: `Here is the adjacency matrix of a graph $G$. What is the size of $G$?

$$${adj(Sv, Se)}$$`,
        answer: 7,
        wrong: {14: r`That is the number of 1s. Each edge $pq$ puts a 1 in row $p$ and another in row $q$, so the 1s count every edge twice.`},
        hints: ['Add up the row sums: they are the degrees.', r`The sum of the degrees is $2m$.`],
        explain: r`The row sums are $3, 3, 3, 3, 2$, which add up to $14 = 2m$. So $m = 7$.`},

      {id: 'why-two', name: 'Why two 1s per column?', type: 'choice',
        prompt: r`Why does every column of an incidence matrix contain exactly two 1s?`,
        options: [
          'Each column belongs to an edge, and an edge is incident with exactly two vertices, its ends.',
          'Each column belongs to a vertex, and every vertex has degree 2.',
          'Because the incidence matrix is symmetric.',
          'Because the sum of all the degrees is even.'
        ],
        answer: 0,
        why: {
          1: 'The columns belong to edges, not vertices, and vertices can have any degree.',
          2: r`An incidence matrix has $n$ rows and $m$ columns, so it is usually not even square. Symmetry is a property of the adjacency matrix.`,
          3: 'The even sum is a *consequence* of the two 1s in each column, not the reason for them. Using it here would be circular.'
        },
        hints: ['What does each column of the incidence matrix stand for?'],
        explain: r`Column $j$ belongs to the edge $e_j = uv$. Its 1s are in the rows of $u$ and $v$ and nowhere else, and $u \ne v$, so there are exactly two.`},

      {id: 'order-incidence', name: 'Order the counting argument', type: 'order', distractors: true,
        prompt: r`Put the steps in order to prove the theorem by counting the 1s of the incidence matrix. One step does not belong.`,
        claim: r`**Theorem.** If $G$ is a graph of size $m$ with vertices $v_1, \dots, v_n$, then $\sum_{i=1}^n \deg v_i = 2m$.`,
        steps: [
          {id: 's3', text: r`Each of the $m$ columns belongs to an edge and contains exactly two 1s, so $N = 2m$.`},
          {id: 's1', text: r`Let $M$ be the incidence matrix of $G$, and let $N$ be the number of 1s in $M$.`},
          {id: 'x1', text: r`$M$ is symmetric, so its row sums equal its column sums.`},
          {id: 's4', text: r`Therefore $\sum_{i=1}^n \deg v_i = 2m$.`},
          {id: 's2', text: r`Row $i$ belongs to $v_i$ and contains $\deg v_i$ ones, so $N = \sum_{i=1}^n \deg v_i$.`}
        ],
        answers: [['s1', 's2', 's3', 's4'], ['s1', 's3', 's2', 's4']],
        why: {x1: r`That step is false: $M$ has $n$ rows and $m$ columns, so it is usually not even square. The argument needs the total number of 1s, not symmetry.`},
        orderMsg: 'All the right steps are there, but not in a valid order. Name what you are counting, count it in two ways, then conclude.',
        hints: ['Introduce the number of 1s first, then count it by rows and by columns.'],
        explain: r`The same number $N$ is counted by rows and by columns. The two counting steps can come in either order.`}
    ]
  });
}

/* Lesson 1.4 Multigraphs and Digraphs (Chartrand & Zhang, Section 1.4).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling.
   Graph specs: multi: true keeps repeated edges and loops; directed: true draws arcs [from, to]. */
{
  const r = String.raw;
  const od = r`\operatorname{od}`, id = r`\operatorname{id}`;

  // Idea 1: a pseudograph with parallel edges and loops (degrees a4 b5 c4 d3, 8 edges).
  const PS = {multi: true, showDeg: true, ratio: 0.5, vertices: [
    {id: 'a', x: 0.06, y: 0.5}, {id: 'b', x: 0.38, y: 0.5}, {id: 'c', x: 0.7, y: 0.5}, {id: 'd', x: 0.94, y: 0.5}
  ], edges: [['a', 'b'], ['a', 'b'], ['b', 'c'], ['b', 'c'], ['b', 'c'], ['c', 'd'], ['d', 'd'], ['a', 'a']]};

  // Ideas 2 and 3: a digraph (od: u1 v2 w1 x2; id: u2 v1 w2 x1).
  const DG = {directed: true, square: true, ratio: 0.75, vertices: [
    {id: 'u', x: 0.05, y: 0.05}, {id: 'v', x: 0.95, y: 0.05}, {id: 'w', x: 0.95, y: 0.95}, {id: 'x', x: 0.05, y: 0.95}
  ], edges: [['u', 'v'], ['v', 'w'], ['w', 'u'], ['x', 'u'], ['x', 'w'], ['v', 'x']]};

  // Exercise 1: deg b = 5.
  const PX = {multi: true, ratio: 0.4, vertices: [{id: 'a', x: 0.08, y: 0.6}, {id: 'b', x: 0.5, y: 0.6}, {id: 'c', x: 0.92, y: 0.6}],
    edges: [['a', 'b'], ['a', 'b'], ['b', 'c'], ['b', 'b']]};

  // Exercise 3: sources are 1 and 4.
  const SRC = {directed: true, ratio: 0.55, vertices: [
    {id: '1', x: 0.03, y: 0.5}, {id: '2', x: 0.4, y: 0.06}, {id: '3', x: 0.4, y: 0.94}, {id: '5', x: 0.78, y: 0.5}, {id: '4', x: 0.97, y: 0.94}
  ], edges: [['1', '2'], ['1', '3'], ['4', '3'], ['2', '5'], ['5', '2'], ['3', '5']]};

  const D4 = {directed: true, square: true, ratio: 0.75, vertices: [
    {id: '1', x: 0.05, y: 0.05}, {id: '2', x: 0.95, y: 0.05}, {id: '3', x: 0.95, y: 0.95}, {id: '4', x: 0.05, y: 0.95}
  ], edges: []};

  GW.addLesson({
    id: '1-4',
    sec: '1.4',
    title: 'Multigraphs and Digraphs',

    ideas: [
      {title: 'Multigraphs and pseudographs',
        body: r`
          Sometimes the definition of a graph is too strict. A **multigraph** may have several edges joining the same two vertices; these are **parallel edges**. A **pseudograph** may also have **loops**: edges that join a vertex to itself.

          The degree of a vertex still counts the edges incident with it, but **a loop counts twice**, because both of its ends are at that vertex. With this rule the First Theorem of Graph Theory still holds: the degrees add up to twice the number of edges.`,
        figures: [{graph: PS, alt: 'A pseudograph with parallel edges and loops, labelled with degrees'}],
        after: r`This pseudograph has 8 edges, and its degrees add up to $4 + 5 + 4 + 3 = 16 = 2 \cdot 8$.`},

      {title: 'Digraphs',
        body: `
          In a **digraph** (directed graph) $D$, the edges have directions. $D$ has a set of vertices and a set of **arcs**: ordered pairs $(u, v)$ of distinct vertices, drawn as arrows from $u$ to $v$. The arcs $(u, v)$ and $(v, u)$ are different, and a digraph may contain both.

          The **outdegree** $${od}\\, v$ is the number of arcs that start at $v$, and the **indegree** $${id}\\, v$ is the number that end at $v$.`,
        figures: [{graph: DG, walker: {at: 'v', path: ['x', 'w', 'u']}, caption: 'The walker follows every arrow in its own direction.', alt: 'A digraph on u, v, w, x; the walker follows the arcs from v to x, from x to w and from w to u'}],
        after: `Here $${od}\\, v = 2$ (arcs to $w$ and $x$) and $${id}\\, v = 1$ (the arc from $u$).`},

      {title: 'Counting arcs',
        body: `
          **Theorem.** If $D$ is a digraph of size $m$ (that is, with $m$ arcs), then
          $$\\sum_{v \\in V(D)} ${od}\\, v = \\sum_{v \\in V(D)} ${id}\\, v = m.$$

          Notice the difference from graphs: there is no factor 2. Each arc is counted **once** among the outdegrees, at the vertex where it starts, and once among the indegrees, at the vertex where it ends. In the digraph above, the outdegrees $1, 2, 1, 2$ and the indegrees $2, 1, 2, 1$ both add up to $6$, the number of arcs.`}
    ],

    exercises: [
      {id: 'loop-degree', name: 'Degree in a pseudograph', type: 'number',
        prompt: r`What is the degree of $b$ in this pseudograph?`,
        figures: [{graph: PX, alt: 'Pseudograph: two parallel edges a-b, an edge b-c and a loop at b'}],
        answer: 5,
        wrong: {4: 'Check two things: each of the two parallel edges counts separately, and the loop counts twice.', 3: 'Each of the two edges between $a$ and $b$ counts, and the loop counts twice.'},
        hints: ['Count every edge at $b$: parallel edges separately, and a loop twice.'],
        explain: r`The two parallel edges give 2, the edge $bc$ gives 1, and the loop gives 2, so $\deg b = 5$. Check: the degrees are $2, 5, 1$, which add up to $8 = 2 \cdot 4$, and there are 4 edges.`},

      {id: 'why-loop-two', name: 'Why a loop counts twice', type: 'choice',
        prompt: r`Why must a loop add 2 to the degree of its vertex if the First Theorem of Graph Theory is to stay true for pseudographs?`,
        options: [
          'Every edge has two ends, and a loop has both of its ends at the same vertex, so counting ends keeps the degree sum equal to twice the number of edges.',
          'Because a loop is the same thing as two parallel edges.',
          'It is only a convention; the theorem would hold either way.',
          'Because every vertex with a loop must have even degree.'
        ],
        answer: 0,
        why: {
          1: 'A loop is a single edge. It is counted twice because both of its ends are at one vertex, not because it is two edges.',
          2: r`It is not optional: a single vertex with one loop has $m = 1$, so the degrees must add up to $2$. With a loop counting 1, the sum would be $1$.`,
          3: 'A vertex with a loop can have odd degree: add one more ordinary edge at it.'
        },
        hints: ['Try the smallest example: one vertex with one loop. What must the degree sum be?'],
        explain: r`The theorem really counts edge ends: each edge has two, so the ends add up to $2m$. A loop's two ends are both at its vertex, so it must add 2 to that vertex's degree.`},

      {id: 'sources', name: 'Vertices with indegree 0', type: 'pick', pick: 'vertices',
        prompt: `Tap every vertex of this digraph with indegree $0$.`,
        graph: SRC, alt: 'A digraph on vertices 1 to 5: tap vertices to select them',
        answer: ['1', '4'],
        extra: 'At least one arc ends at {item}, so its indegree is not 0.',
        missing: 'At least one more vertex has no arc ending at it.',
        hints: ['For each vertex, look for arrowheads pointing into it.'],
        explain: `No arc ends at $1$ or at $4$. Every other vertex has indegree 2; for example, $2$ receives arcs from $1$ and from $5$. The two curved arcs between $2$ and $5$ point in opposite directions.`},

      {id: 'build-digraph', name: 'Build a digraph', type: 'build',
        prompt: `Build a digraph on these four vertices in which **every** vertex has outdegree $1$ and indegree $1$.`,
        graph: D4, alt: 'Four vertices 1 to 4: tap a start vertex, then an end vertex, to add an arc',
        answer: [['1', '2'], ['2', '3'], ['3', '4'], ['4', '1']],
        check(g) {
          for (const v of g.V) {
            const o = g.E.filter(k => k.split('>')[0] === v).length, i = g.E.filter(k => k.split('>')[1] === v).length;
            if (o !== 1) return `Vertex $${v}$ has outdegree ${o}. Every vertex needs outdegree exactly 1.`;
            if (i !== 1) return `Vertex $${v}$ has indegree ${i}. Every vertex needs indegree exactly 1.`;
          }
          return true;
        },
        hints: ['Each vertex sends exactly one arc and receives exactly one. How many arcs is that altogether?', 'Try going around the square.'],
        explain: `A directed 4-cycle works: $1 \\to 2 \\to 3 \\to 4 \\to 1$. So do two pairs of opposite arcs, such as $1 \\to 2$, $2 \\to 1$, $3 \\to 4$, $4 \\to 3$. Every correct answer has exactly 4 arcs, because the outdegrees add up to the number of arcs.`},

      {id: 'arc-proof', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order to prove the theorem. One step is false and does not belong.',
        claim: `**Theorem.** If $D$ is a digraph of size $m$, then $\\sum_{v} ${od}\\, v = \\sum_{v} ${id}\\, v = m$.`,
        steps: [
          {id: 's3', text: `Each arc ends at exactly one vertex, so it is counted exactly once in $\\sum_{v} ${id}\\, v$. Hence $\\sum_{v} ${id}\\, v = m$.`},
          {id: 'x1', text: `Each arc is counted twice in $\\sum_{v} ${od}\\, v$, once at each end, so $\\sum_{v} ${od}\\, v = 2m$.`},
          {id: 's1', text: 'Let $D$ be a digraph with $m$ arcs. Every arc $(u, v)$ starts at exactly one vertex, $u$, and ends at exactly one vertex, $v$.'},
          {id: 's4', text: `Therefore $\\sum_{v} ${od}\\, v = \\sum_{v} ${id}\\, v = m$.`},
          {id: 's2', text: `Each arc starts at exactly one vertex, so it is counted exactly once in $\\sum_{v} ${od}\\, v$. Hence $\\sum_{v} ${od}\\, v = m$.`}
        ],
        answers: [['s1', 's2', 's3', 's4'], ['s1', 's3', 's2', 's4']],
        why: {x1: 'That step is false: the outdegree of a vertex counts only the arcs that *start* there, so an arc is counted once among the outdegrees, at its start.'},
        orderMsg: 'All the right steps are there, but not in a valid order. Describe the arcs first, count them in two ways, then conclude.',
        hints: ['Count the arcs once by where they start and once by where they end.', 'One step uses the rule for graphs, where every edge is counted twice.'],
        explain: 'Counting the arcs by their starting vertices gives the sum of the outdegrees; counting them by their ending vertices gives the sum of the indegrees. Both counts equal $m$. The two counting steps can come in either order.'},

      {id: 'digraph-true', name: 'True for every digraph?', type: 'multi',
        prompt: r`Let $D$ be a digraph of order $n$ and size $m$. Which statements are true for **every** such digraph?`,
        options: [
          `$\\sum_{v} ${od}\\, v = \\sum_{v} ${id}\\, v$`,
          `$\\sum_{v} ${od}\\, v = 2m$`,
          `$${od}\\, v + ${id}\\, v \\le 2(n - 1)$ for every vertex $v$`,
          `Some vertex has $${od}\\, v = ${id}\\, v$.`,
          'If every vertex has outdegree at least 1, then some vertex has indegree at least 1.'
        ],
        answer: [0, 2, 4],
        why: {
          1: r`False: each arc is counted once among the outdegrees, so the sum is $m$.`,
          3: r`False: in the digraph with two vertices and one arc $(u, v)$, the vertex $u$ has outdegree 1 and indegree 0, and $v$ has outdegree 0 and indegree 1.`
        },
        missing: 'At least one more statement is true for every digraph. Look for a reason or a counterexample for each one.',
        hints: ['For each statement, look for a reason, or for a counterexample with two or three vertices.', 'Exactly three of the five are true for every digraph.'],
        explain: r`A follows from the theorem, since both sums equal $m$. C: each of the other $n - 1$ vertices can send at most one arc to $v$ and receive at most one from it. E: the indegrees add up to the same total as the outdegrees, which is at least $n \ge 1$. B and D fail, as the counterexamples show.`}
    ]
  });
}

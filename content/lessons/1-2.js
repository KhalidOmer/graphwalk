/* Lesson 1.2 Connected Graphs (Chartrand & Zhang, Section 1.2).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;

  // N: the graph on the subgraph card, with an induced subgraph and a vertex-deleted subgraph.
  const Nv = {p: [0.08, 0.15], q: [0.08, 0.85], r: [0.45, 0.5], s: [0.8, 0.85], t: [0.95, 0.2]};
  const sub = (ids, edges) => ({ratio: 0.75, vertices: ids.map(id => ({id, x: Nv[id][0], y: Nv[id][1]})), edges});
  const N = sub(['p', 'q', 'r', 's', 't'], ['pq', 'pr', 'qr', 'qs', 'rs', 'st']);
  const NS = sub(['p', 'q', 'r', 's'], ['pq', 'pr', 'qr', 'qs', 'rs']);
  const Nr = sub(['p', 'q', 's', 't'], ['pq', 'qs', 'st']);

  // W: the graph on the two walk cards; the walker shows a path on one and a cycle on the other.
  const Wg = {ratio: 0.5, vertices: [
    {id: 'u', x: 0.04, y: 0.5}, {id: 'x', x: 0.3, y: 0.08}, {id: 'y', x: 0.3, y: 0.92},
    {id: 'z', x: 0.62, y: 0.5}, {id: 'v', x: 0.96, y: 0.5}
  ], edges: ['ux', 'uy', 'xy', 'xz', 'yz', 'zv']};

  // Two components plus an isolated vertex would be three; this one has two.
  const D2 = {ratio: 0.45, vertices: [
    {id: 'a', x: 0.04, y: 0.15}, {id: 'b', x: 0.04, y: 0.85}, {id: 'c', x: 0.3, y: 0.5},
    {id: 'd', x: 0.62, y: 0.15}, {id: 'e', x: 0.62, y: 0.85}, {id: 'f', x: 0.96, y: 0.5}
  ], edges: ['ab', 'ac', 'bc', 'de', 'df', 'ef']};

  // M: the graph for exercises 1 to 3.
  const M = {ratio: 0.55, vertices: [
    {id: 'a', x: 0.04, y: 0.5}, {id: 'b', x: 0.3, y: 0.5}, {id: 'c', x: 0.55, y: 0.06},
    {id: 'd', x: 0.72, y: 0.5}, {id: 'e', x: 0.45, y: 0.94}, {id: 'f', x: 0.96, y: 0.94}
  ], edges: ['ab', 'bc', 'bd', 'cd', 'be', 'ef', 'df']};

  // Exercise 4: three components, one of them an isolated vertex.
  const C3 = {ratio: 0.45, vertices: [
    {id: '1', x: 0.03, y: 0.2}, {id: '2', x: 0.22, y: 0.2}, {id: '3', x: 0.03, y: 0.85}, {id: '4', x: 0.22, y: 0.85},
    {id: '5', x: 0.42, y: 0.5}, {id: '6', x: 0.62, y: 0.1}, {id: '7', x: 0.62, y: 0.9}, {id: '8', x: 0.97, y: 0.5}
  ], edges: ['12', '13', '24', '34', '14', '68', '78']};

  const P5 = {square: true, ratio: 0.9, vertices: [
    {id: '1', x: 0.5, y: 0}, {id: '2', x: 0.976, y: 0.345}, {id: '3', x: 0.794, y: 0.905},
    {id: '4', x: 0.206, y: 0.905}, {id: '5', x: 0.024, y: 0.345}
  ], edges: []};

  GW.addLesson({
    id: '1-2',
    sec: '1.2',
    title: 'Connected Graphs',

    ideas: [
      {title: 'Subgraphs',
        body: r`
          A graph $H$ is a **subgraph** of $G$ if $V(H) \subseteq V(G)$ and $E(H) \subseteq E(G)$. It is a **spanning** subgraph if it uses every vertex: $V(H) = V(G)$.

          For a nonempty set $S \subseteq V(G)$, the **induced subgraph** $G[S]$ has vertex set $S$ and contains **every** edge of $G$ that joins two vertices of $S$.

          Deleting a vertex $v$ gives $G - v$: remove $v$ and every edge incident with it. Deleting an edge $e$ gives $G - e$: remove $e$ only, and keep both of its ends.`,
        figures: [
          {graph: N, caption: r`A graph $G$`, alt: 'Graph G with vertices p, q, r, s, t'},
          {graph: NS, caption: r`$G[\{p, q, r, s\}]$`, alt: 'Induced subgraph on p, q, r, s'},
          {graph: Nr, caption: r`$G - r$`, alt: 'G with the vertex r deleted'}
        ]},

      {title: 'Walks, trails and paths',
        body: r`
          A **$u$–$v$ walk** is a sequence of vertices $u = v_0, v_1, \dots, v_k = v$ in which each vertex is adjacent to the next. Its **length** is $k$, the number of edges it uses, counted with repetition.

          - A **trail** is a walk that uses no edge more than once.
          - A **path** is a walk that visits no vertex more than once.

          Every path is a trail, and every trail is a walk. Below, $u, x, z, v$ is a $u$–$v$ path of length 3. The walk $u, x, y, z, x, \dots$ is not a path, because it visits $x$ twice.`,
        figures: [{graph: Wg, walker: {at: 'u', path: ['x', 'z', 'v']}, caption: r`The $u$–$v$ path $u, x, z, v$`, alt: 'A graph on u, x, y, z, v; the walker goes along the path u, x, z, v'}]},

      {title: 'Circuits and cycles',
        body: r`
          A walk is **closed** if it starts and ends at the same vertex. A **circuit** is a closed trail of length at least 3, and a **cycle** is a circuit that repeats no vertex except that it ends where it starts.

          A cycle of length $k$ is a **$k$-cycle**; it is **odd** or **even** according to $k$. Below, $x, y, z, x$ is a 3-cycle.`,
        figures: [{graph: Wg, walker: {at: 'x', path: ['y', 'z', 'x']}, caption: r`The 3-cycle $x, y, z, x$`, alt: 'The same graph; the walker goes around the triangle x, y, z and back to x'}]},

      {title: 'Connected graphs',
        body: r`
          Two vertices $u$ and $v$ are **connected** if $G$ contains a $u$–$v$ path. A graph is **connected** if every two of its vertices are connected; otherwise it is **disconnected**. The largest connected subgraphs of $G$ are its **components**: the graph below has two.

          Why insist on a *path* and not just a walk? It makes no difference:

          **Theorem.** If $G$ contains a $u$–$v$ walk of length $\ell$, then $G$ contains a $u$–$v$ path of length at most $\ell$.

          The proof idea: take a shortest $u$–$v$ walk. If it visited some vertex twice, cutting out the loop between the two visits would give a shorter walk. You will put the full proof together in the practice.`,
        figures: [{graph: D2, walker: {at: 'a', path: ['b', 'c', 'a']}, caption: 'A disconnected graph with two components. However far the walker goes, it stays in its own component.', alt: 'Two triangles side by side, a, b, c and d, e, f; the walker goes around the first one'}]}
    ],

    exercises: [
      {id: 'name-walk', name: 'Walk, trail or path?', type: 'multi',
        prompt: r`In the graph $G$ below, let $W$ be the sequence $a, b, c, d, b, e$. Which statements are true?`,
        figures: [{graph: M, alt: 'Graph G with vertices a to f'}],
        options: [r`$W$ is an $a$–$e$ walk.`, r`$W$ is a trail.`, r`$W$ is a path.`, r`$W$ is a closed walk.`, r`$W$ has length 5.`, r`$W$ has length 6.`],
        answer: [0, 1, 4],
        why: {
          2: r`The vertex $b$ appears twice in $W$, so it is not a path.`,
          3: r`$W$ starts at $a$ and ends at $e$, so it is not closed.`,
          5: r`Length counts edges, not vertices: $W$ lists 6 vertices but uses 5 edges.`
        },
        missing: 'At least one more statement is true. Check every consecutive pair, every edge and every vertex in $W$.',
        hints: ['List the edges $W$ uses: $ab$, $bc$, ... Are any repeated? Are any vertices repeated?'],
        explain: r`$W$ uses the edges $ab, bc, cd, db, be$: five different edges, so it is an $a$–$e$ trail of length 5. It visits $b$ twice, so it is not a path, and it is not closed.`},

      {id: 'trace-path', follows: true, name: 'Trace a path', type: 'walk',
        prompt: r`On the same graph, trace an $a$–$f$ **path** of length exactly **4**.`,
        graph: M, alt: 'Graph G: tap vertices in order to trace a walk',
        answer: ['a', 'b', 'c', 'd', 'f'],
        check(seq) {
          if (seq[0] !== 'a') return 'The path must start at $a$.';
          if (seq[seq.length - 1] !== 'f') return 'The path must end at $f$.';
          if (new Set(seq).size < seq.length) return 'That is a walk, but it visits a vertex twice, so it is not a path.';
          if (seq.length - 1 !== 4) return `That is an $a$–$f$ path, but its length is ${seq.length - 1}. You need length 4.`;
          return true;
        },
        hints: [r`There are short $a$–$f$ paths of length 3. To get length 4, take a detour that still never revisits a vertex.`],
        explain: r`$a, b, c, d, f$ is the only $a$–$f$ path of length 4. The paths $a, b, d, f$ and $a, b, e, f$ have length 3.`},

      {id: 'induced', name: 'An induced subgraph', type: 'pick', pick: 'edges',
        prompt: r`Let $S = \{b, c, d, e\}$. Tap every edge of the induced subgraph $G[S]$.`,
        graph: M, alt: 'Graph G: tap edges to select them',
        answer: ['bc', 'bd', 'cd', 'be'],
        extra: r`{item} has an end outside $S$, so it is not in $G[S]$.`,
        missing: r`$G[S]$ contains **every** edge of $G$ that joins two vertices of $S$. At least one is still missing.`,
        hints: ['An edge belongs to $G[S]$ exactly when both of its ends are in $S$.'],
        explain: r`The edges of $G$ with both ends in $S$ are $bc$, $bd$, $cd$ and $be$. The edges $ab$, $df$ and $ef$ each have an end outside $S$.`},

      {id: 'components', name: 'Count the components', type: 'number',
        prompt: r`How many components does this graph have?`,
        figures: [{graph: C3, alt: 'A graph with vertices 1 to 8'}],
        answer: 3,
        wrong: {2: 'Look again at vertex $5$. A vertex with no edges is a component on its own.', 8: 'That is the number of vertices. A component is a largest connected piece.'},
        hints: ['Start at any vertex and find every vertex you can reach. That is one component. Repeat with a vertex you have not reached.'],
        explain: r`The components have vertex sets $\{1, 2, 3, 4\}$, $\{5\}$ and $\{6, 7, 8\}$. An isolated vertex is a component of its own.`},

      {id: 'walk-path-proof', name: 'Order the proof', type: 'order', distractors: true,
        prompt: r`Put the steps in order to prove the theorem. One step is false and does not belong.`,
        claim: r`**Theorem.** If $G$ contains a $u$–$v$ walk of length $\ell$, then $G$ contains a $u$–$v$ path of length at most $\ell$.`,
        steps: [
          {id: 's3', text: r`Deleting $w_{i+1}, \dots, w_j$ leaves $u = w_0, \dots, w_i, w_{j+1}, \dots, w_k = v$, which is a $u$–$v$ walk of length $k - (j - i) < k$.`},
          {id: 'x1', text: r`A walk never uses an edge twice, so $W$ is already a path.`},
          {id: 's1', text: r`Among all $u$–$v$ walks in $G$, choose one, $W: u = w_0, w_1, \dots, w_k = v$, of smallest length $k$. Then $k \le \ell$.`},
          {id: 's4', text: r`This contradicts the choice of $W$. So $W$ repeats no vertex: it is a $u$–$v$ path of length $k \le \ell$.`},
          {id: 's2', text: r`Suppose $W$ is not a path. Then some vertex appears twice: $w_i = w_j$ for some $i < j$.`}
        ],
        answers: [['s1', 's2', 's3', 's4']],
        why: {x1: 'That step is false: a walk may use an edge more than once. And even a walk with no repeated edge (a trail) can repeat a vertex.'},
        orderMsg: 'All the right steps are there, but not in a valid order. Choose the walk first, then suppose it is not a path, shorten it, and reach the contradiction.',
        hints: ['This is a proof by contradiction that starts with a *shortest* walk.', 'One step confuses walks with trails.'],
        explain: r`Choosing a shortest walk is the key move: if it repeated a vertex, the loop between the two visits could be cut out, giving a shorter walk. Because $w_i = w_j$ is adjacent to $w_{j+1}$, the shortened sequence is still a walk.`},

      {id: 'connected-cx', name: 'Build a counterexample', type: 'build',
        prompt: r`
          **Claim.** A graph of order $n$ with at least $n - 1$ edges is connected.

          Build a counterexample on these five vertices: a graph with at least 4 edges that is **not** connected.`,
        graph: P5, alt: 'Five vertices numbered 1 to 5: tap two vertices to join them',
        answer: [['1', '2'], ['2', '3'], ['1', '3'], ['4', '5']],
        check(g, A) {
          if (g.E.length < 4) return `Your graph has ${g.E.length} ${g.E.length === 1 ? 'edge' : 'edges'}. The claim is about graphs with at least $n - 1 = 4$ edges.`;
          if (A.components(g) === 1) return 'Your graph has enough edges, but it is connected, so it agrees with the claim. You need a disconnected one.';
          return true;
        },
        hints: ['Put several edges among a few vertices, and keep the others apart.', 'A triangle uses 3 edges on 3 vertices.'],
        explain: r`A triangle on $1, 2, 3$ together with the edge $\{4, 5\}$ has 4 edges and two components. So the claim is false. The converse direction is true, and you will prove it in Chapter 4: every connected graph of order $n$ has at least $n - 1$ edges.`}
    ]
  });
}

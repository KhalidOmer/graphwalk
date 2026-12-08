/* Lesson 4.2 continued: Counting Edges in Trees and Forests (Chartrand & Zhang, Section 4.2, second part:
   Corollary 4.6 and Theorems 4.7 to 4.9). Text is Markdown with $maths$; write maths inside r`...`. */
{
  const r = String.raw;
  const ring = (ids, rad = 0.5, start = -90) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    return {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
  });
  const dot = (id, x, y) => ({id, x, y, label: ''});

  // Idea 2: a graph of order 6 and size 5 that is not a tree.
  const NOT_TREE = {ratio: 0.42, vertices: [dot('a', 0.05, 0.1), dot('b', 0.35, 0.1), dot('c', 0.2, 0.9), dot('d', 0.55, 0.5), dot('e', 0.78, 0.5), dot('f', 1, 0.5)],
    edges: ['ab', 'bc', 'ac', 'de', 'ef']};

  GW.addLesson({
    id: '4-2b',
    sec: '4.2',
    title: 'Counting Edges in Trees and Forests',
    doneTitle: 'Section 4.2 complete',
    blurb: 'The second half of Section 4.2: how the number of edges decides whether a graph is a tree.',

    ideas: [
      {title: 'Forests and connected graphs',
        body: r`
          **Corollary 4.6.** Every forest of order $n$ with $k$ components has size $n - k$.

          Each component is a tree, and a tree of order $n_i$ has $n_i - 1$ edges (Theorem 4.4). Adding over the $k$ components gives $(n_1 + \dots + n_k) - k = n - k$.

          **Theorem 4.7.** Every connected graph of order $n$ has size at least $n - 1$.

          The idea: delete edges that lie on cycles, one at a time. None of them is a bridge, so the graph stays connected, and in the end a tree with $n - 1$ edges remains. You will put the proof in order in the practice.`},

      {title: 'Two out of three',
        body: r`
          **Theorem 4.8.** Let $G$ be a graph of order $n$ and size $m$. If any two of the following are true, then so is the third, and $G$ is a tree:

          - $G$ is connected;
          - $G$ is acyclic;
          - $m = n - 1$.

          One condition alone is not enough. The graph below has order 6 and size 5, but it is neither connected nor acyclic.`,
        figures: [{graph: NOT_TREE, caption: 'Order 6, size 5, not a tree', alt: 'A triangle and, separately, a path with three vertices'}]},

      {title: 'Trees inside graphs',
        body: r`
          **Theorem 4.9.** Let $T$ be a tree of order $k$. If $G$ is a graph with minimum degree $\delta(G) \ge k - 1$, then $G$ contains a subgraph isomorphic to $T$.

          The idea is to build a copy of $T$ inside $G$ one leaf at a time. When a vertex $x$ of the copy needs a new neighbor, fewer than $k - 1$ vertices of $G$ are already in use besides $x$, and $x$ has at least $k - 1$ neighbors, so a free one is always available.

          The bound is sharp: $K_{k-1}$ has minimum degree $k - 2$, and it is too small to contain any tree of order $k$.`}
    ],

    exercises: [
      {id: 'forest-size', name: 'Size of a forest', type: 'number',
        prompt: 'A forest has order 20 and 5 components. What is its size?',
        answer: 15,
        wrong: {
          19: r`19 is the size of a tree of order 20. This forest has 5 components, and each component loses one edge.`,
          4: r`Each component of order $n_i$ has $n_i - 1$ edges; add these up over all 5 components.`
        },
        hints: ['Each component is a tree. How many edges does a tree of order $n_i$ have?'],
        explain: r`By Corollary 4.6 the size is $n - k = 20 - 5 = 15$.`},

      {id: 'tree-conditions', name: 'When is it a tree?', type: 'multi',
        prompt: r`$G$ is a graph of order $n$ and size $m$. Which of these facts, on their own, guarantee that $G$ is a tree?`,
        options: [
          r`$G$ is connected and acyclic.`,
          r`$G$ is connected and $m = n - 1$.`,
          r`$G$ is acyclic and $m = n - 1$.`,
          r`$m = n - 1$.`,
          r`$G$ is connected and has exactly two leaves.`,
          r`$G$ is connected and every edge of $G$ is a bridge.`
        ],
        answer: [0, 1, 2, 5],
        why: {
          3: r`A triangle together with an isolated vertex has $n = 4$ and $m = 3$, but it is not a tree.`,
          4: r`A triangle with a pendant edge at two of its vertices is connected and has exactly two leaves, but it contains a cycle.`
        },
        missing: r`At least one more set of facts guarantees a tree. Remember Theorem 4.1: when is an edge a bridge?`,
        hints: ['Theorem 4.8: any two of "connected", "acyclic" and "$m = n - 1$" are enough.', 'Theorem 4.1: an edge is a bridge exactly when it lies on no cycle.'],
        explain: r`The first three are the pairs in Theorem 4.8. The last one works too: if every edge is a bridge, then no edge lies on a cycle (Theorem 4.1), so $G$ is connected and acyclic. Size $n - 1$ alone, or two leaves, does not force a tree.`},

      {id: 'build-not-tree', name: 'Counterexample', type: 'build',
        prompt: r`Build a graph on these six vertices with size 5 that is **not** a tree.`,
        graph: {square: true, ratio: 0.85, showDeg: true, vertices: ring(['a', 'b', 'c', 'd', 'e', 'f']), edges: []},
        alt: 'Six vertices a to f with degree labels: tap two vertices to join them',
        answer: [['a', 'b'], ['b', 'c'], ['a', 'c'], ['d', 'e'], ['e', 'f']],
        check(g, A) {
          if (g.E.length !== 5) return `Your graph has size ${g.E.length}. It needs size 5.`;
          if (A.components(g) === 1) return 'Your graph is connected, and a connected graph of order 6 and size 5 is a tree (Theorem 4.8). Try something disconnected.';
          return true;
        },
        hints: ['By Theorem 4.8, a connected graph of order 6 and size 5 is a tree. So your graph must be disconnected.', 'Put a cycle in one component, so that another part runs short of edges.'],
        explain: r`For example, a triangle on $a, b, c$ and the path $d, e, f$: size 5, but disconnected and with a cycle. By Theorem 4.8, every graph of order 6 and size 5 that is not a tree is both disconnected and contains a cycle.`},

      {id: 'connected-size-proof', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order to prove Theorem 4.7. Two steps do not belong.',
        claim: r`**Theorem 4.7.** Every connected graph of order $n$ has size at least $n - 1$.`,
        steps: [
          {id: 's3', text: r`Repeat this until no cycle remains. Each step deletes an edge, so this stops, and the final graph $T$ is connected and acyclic: a tree of order $n$.`},
          {id: 'x1', text: r`Every vertex of $G$ has degree at least 1, so $G$ has at least $n$ edges.`},
          {id: 's1', text: r`Let $G$ be a connected graph of order $n$ and size $m$.`},
          {id: 's4', text: r`By Theorem 4.4, $T$ has $n - 1$ edges. Since $T$ was obtained from $G$ by deleting edges, $m \ge n - 1$.`},
          {id: 'x2', text: r`Delete any edge of $G$. The graph that remains is still connected.`},
          {id: 's2', text: r`If $G$ contains a cycle, delete one edge of the cycle. By Theorem 4.1 this edge is not a bridge, so the graph stays connected.`}
        ],
        answers: [['s1', 's2', 's3', 's4']],
        why: {
          x1: r`Degrees of at least 1 give a degree sum of at least $n$, so only $m \ge n/2$. And "at least $n$ edges" is false for trees.`,
          x2: 'Deleting a bridge disconnects the graph. Only edges on cycles can be deleted safely.'
        },
        orderMsg: 'All the right steps are there, but not in a valid order. Delete cycle edges, repeat, then count the edges of the tree that remains.',
        hints: ['Which edges can you delete without disconnecting $G$?'],
        explain: r`Deleting edges that lie on cycles keeps the graph connected (Theorem 4.1). When no cycle is left, a spanning tree remains, with $n - 1$ edges, all of them edges of $G$.`},

      {id: 'contains-trees', name: 'Room for every tree', type: 'multi',
        prompt: r`Which of these graphs are **certain** to contain every tree of order 5 as a subgraph?`,
        options: [r`$K_5$`, r`$K_{4,4}$`, r`The 4-cube $Q_4$`, r`$K_4$`, r`$C_{10}$`, r`A 3-regular graph of order 100`],
        answer: [0, 1, 2],
        why: {
          3: r`$K_4$ has only four vertices, so it contains no tree of order 5.`,
          4: r`Every vertex of $C_{10}$ has degree 2, so it does not contain the star $K_{1,4}$, which needs a vertex of degree 4.`,
          5: r`A vertex of degree 3 cannot be the center of a star $K_{1,4}$. Theorem 4.9 needs minimum degree at least 4.`
        },
        missing: 'Another graph in the list has minimum degree at least 4.',
        hints: ['Theorem 4.9 with $k = 5$: minimum degree at least 4 is enough.', 'What is the minimum degree of each graph?'],
        explain: r`$K_5$, $K_{4,4}$ and $Q_4$ are all 4-regular, so their minimum degree is $4 = k - 1$, and Theorem 4.9 applies. The others fail already for the star $K_{1,4}$ (or, for $K_4$, for lack of vertices).`},

      {id: 'flaw-size', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** Every graph of order $n$ and size $n - 1$ is a tree.`,
        options: [
          r`Let $G$ be a graph of order $n$ and size $n - 1$.`,
          r`By Theorem 4.4, every tree of order $n$ has size $n - 1$.`,
          r`So $G$ has the same order and the same size as a tree of order $n$.`,
          r`A graph with the same order and size as a tree is a tree, so $G$ is a tree.`
        ],
        answer: 3,
        why: {
          0: 'This only sets up notation.',
          1: 'This is Theorem 4.4, which is true.',
          2: 'This follows from the two lines before.'
        },
        hints: ['Test the last line on a triangle together with an isolated vertex.'],
        explain: r`Theorem 4.4 says "tree $\Rightarrow$ size $n - 1$"; the last line uses the converse, which is false: a triangle together with an isolated vertex has order 4 and size 3. The claim becomes true if we add that $G$ is connected (or acyclic): that is Theorem 4.8.`}
    ]
  });
}

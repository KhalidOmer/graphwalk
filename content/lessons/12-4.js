/* Lesson 12.4 Excursion: Detour and Directed Distance (Chartrand & Zhang, Section 12.4).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const at = list => list.map(([id, x, y, label]) => label === undefined ? {id, x, y} : {id, x, y, label});
  const ed = s => s.split(' ').map(e => [e[0], e[1]]);

  // Idea 1: a pentagon u a b c v with w hanging from a. d(u, v) = 1 and D(u, v) = 4.
  const PENT = {ratio: 0.6, vertices: at([['u', 0.12, 0.3], ['a', 0.5, 0], ['b', 0.88, 0.3], ['c', 0.74, 1], ['v', 0.26, 1], ['w', 0.5, 0.45]]),
    edges: ed('ua ab bc cv vu aw')};
  // Idea 3: a directed triangle.
  const TRI = {directed: true, square: true, ratio: 0.7, vertices: at([['u', 0, 0.85], ['v', 1, 0.85], ['w', 0.5, 0]]), edges: ['u>v', 'v>w', 'w>u']};

  // Exercise 1: D(a, f) = 6 < n - 1 = 7, because h is an end-vertex.
  const LONG = {ratio: 0.7, vertices: at([['a', 0, 0.42], ['b', 0.33, 0.24], ['g', 0.5, 0], ['c', 0.67, 0.24], ['f', 1, 0.42], ['d', 0.3, 0.78], ['e', 0.7, 0.78], ['h', 0.06, 1]]),
    edges: ed('ab bc cf ad de ef be bg gc dh')};
  // Exercise 5: a strong digraph with d(u, v) = 2 and d(v, u) = 3.
  const RT = {directed: true, square: true, ratio: 0.8, colors: {u: 2, v: 2}, vertices: at([['u', 0.5, 0], ['a', 1, 0.38], ['v', 0.81, 1], ['b', 0.19, 1], ['c', 0, 0.38]]),
    edges: ['u>a', 'a>v', 'v>b', 'b>c', 'c>u', 'a>c']};
  // Exercise 6: two directed triangles u v x and w v x sharing the arc vx.
  const BOW = {directed: true, ratio: 0.55, vertices: at([['u', 0, 0], ['w', 0, 1], ['v', 0.45, 0.5], ['x', 1, 0.5]]), edges: ['u>v', 'w>v', 'v>x', 'x>u', 'x>w']};

  // The length of a longest u-v path (small graphs only).
  const detour = (g, u, v) => {
    let best = -1;
    const go = (x, seen, len) => { if (x === v) { best = Math.max(best, len); return; } for (const y of GW.G.nbrs(g, x)) if (!seen.has(y)) { seen.add(y); go(y, seen, len + 1); seen.delete(y); } };
    go(String(u), new Set([String(u)]), 0);
    return best;
  };
  GW.detour = detour;

  GW.addLesson({
    id: '12-4',
    sec: '12.4',
    title: 'Excursion: Detour and Directed Distance',

    ideas: [
      {title: 'Detour distance',
        body: r`
          Distance uses **shortest** paths. The **detour distance** $D(u, v)$ uses **longest** ones: it is the length of a longest $u$–$v$ path. Always
          $$d(u, v) \le D(u, v) \le n - 1.$$

          In the figure, $u$ and $v$ are adjacent, so $d(u, v) = 1$, but the path $u, a, b, c, v$ (thick) gives $D(u, v) = 4$. No $u$–$v$ path can use $w$, since $w$ has only one neighbor.

          Detour distance is again a metric (Chartrand, Escuadro and Zhang); the triangle inequality takes some work. Two extreme cases:

          - $D(u, v) = n - 1$ for every two vertices exactly when every two vertices are joined by a Hamiltonian path: $G$ is **Hamiltonian-connected**.
          - $D(u, v) = d(u, v)$ for every two vertices exactly when $G$ is a tree. You will put the proof in order.`,
        figures: [{graph: PENT, walker: {at: 'u', path: ['a', 'b', 'c', 'v']}, caption: r`$d(u, v) = 1$, $D(u, v) = 4$`, alt: 'A pentagon u, a, b, c, v with the edge uv; w hangs from a; the walker goes the long way around, along the path u, a, b, c, v'}]},

      {title: 'Detour eccentricity and the detour center',
        body: r`
          Everything in 12.1 can be repeated with $D$ in place of $d$. The **detour eccentricity** of $v$ is $e_D(v) = \max_x D(v, x)$; the smallest and largest detour eccentricities are the **detour radius** and **detour diameter**, and the vertices of smallest detour eccentricity form the **detour center**.

          Because $D$ satisfies the triangle inequality, the proofs from 12.1 go through unchanged:
          $$|e_D(u) - e_D(v)| \le D(u, v) \quad\text{and}\quad \operatorname{rad}_D(G) \le \operatorname{diam}_D(G) \le 2\operatorname{rad}_D(G).$$
          The detour diameter is simply the length of a longest path in $G$.

          Some things change. For instance, it can be shown that the detour center of a connected graph always lies inside a single block.`},

      {title: 'Directed distance',
        body: r`
          In a strong digraph (7.1), the **directed distance** $\vec{d}(u, v)$ is the length of a shortest directed $u$–$v$ path. It is 0 only when $u = v$, and it satisfies the triangle inequality $\vec{d}(u, w) \le \vec{d}(u, v) + \vec{d}(v, w)$. But it is **not symmetric**: in the directed triangle, $\vec{d}(u, v) = 1$ while $\vec{d}(v, u) = 2$.

          Symmetry can be restored by going there and back. The **round-trip distance**
          $$\vec{d}(u, v) + \vec{d}(v, u)$$
          is symmetric, and adding the triangle inequalities for the two directions shows that it is a metric. In the directed triangle every round trip has length 3.`,
        figures: [{graph: TRI, walker: {at: 'v', path: ['w', 'u']}, caption: r`$\vec{d}(u, v) = 1$ but $\vec{d}(v, u) = 2$: from $v$ to $u$ the walker has to go through $w$.`, alt: 'A directed triangle: arcs from u to v, from v to w and from w to u; the walker goes from v through w to u'}]}
    ],

    exercises: [
      {id: 'longest', name: 'A longest path', type: 'walk',
        prompt: r`Trace a **longest** $a$–$f$ path. Its length is the detour distance $D(a, f)$.`,
        graph: LONG, alt: 'Eight vertices: a on the left, f on the right; the top route a, b, c, f with a triangle b, g, c above it; the bottom route a, d, e, f; the edge be; h hangs from d. Tap vertices to trace a walk',
        answer: ['a', 'd', 'e', 'b', 'g', 'c', 'f'],
        check(seq, g) {
          if (seq[0] !== 'a') return r`Start the path at $a$.`;
          const rep = seq.find((x, i) => seq.indexOf(x) !== i);
          if (rep) return `A path cannot visit a vertex twice, and $${rep}$ appears twice.`;
          if (seq[seq.length - 1] !== 'f') return r`The path should end at $f$.`;
          const best = detour(g, 'a', 'f'), L = seq.length - 1;
          if (L < best) return `This is an $a$–$f$ path of length ${L}, but there is a longer one.`;
          return true;
        },
        hints: [r`Can a path from $a$ to $f$ pass through $h$?`, r`Leave out $h$. Can you visit all the other 7 vertices?`],
        explain: r`$a, d, e, b, g, c, f$ has length 6 and is the only longest $a$–$f$ path. The end-vertex $h$ cannot be inside any $a$–$f$ path, so no path has length 7. Hence $D(a, f) = 6$, while $d(a, f) = 3$.`},

      {id: 'k33-detour', name: 'Detours in K3,3', type: 'choice',
        prompt: r`In $K_{3,3}$, what are the detour distances between two vertices in the **same** part and between two vertices in **different** parts, and why?`,
        options: [
          r`4 and 5. A path alternates between the parts, so a path between two vertices of the same part has even length, at most 5; one of length 4 exists. A path between the parts can use all six vertices.`,
          r`5 and 5. $K_{3,3}$ is Hamiltonian, so every two vertices are joined by a Hamiltonian path.`,
          r`2 and 1. Two vertices of the same part have a common neighbor, and vertices in different parts are adjacent.`,
          r`4 and 3. A path cannot return to a part it has already left.`
        ],
        answer: 0,
        why: {
          1: r`Being Hamiltonian does not make a graph Hamiltonian-connected. A path between two vertices of the same part has even length, and 5 is odd.`,
          2: r`Those are the distances $d$, the lengths of **shortest** paths.`,
          3: r`A path may switch parts as often as it likes: $x_1, y_1, x_2, y_2, x_3, y_3$ joins two vertices in different parts and has length 5.`
        },
        hints: ['Each edge of a path goes from one part to the other. What does that say about the length of a path between two vertices of the same part?'],
        explain: r`Paths alternate between the parts, so their length is even between vertices of the same part and odd between the parts. With 6 vertices the longest conceivable path has length 5: that is achieved between the parts, while within a part the best is 4. So $K_{3,3}$ is not Hamiltonian-connected.`},

      {id: 'ham-connected', name: 'Hamiltonian-connected', type: 'multi',
        prompt: r`Which of these graphs have $D(u, v) = n - 1$ for every two vertices $u \ne v$?`,
        options: [r`$K_5$`, r`$C_5$`, r`$K_{3,3}$`, r`The octahedron $K_{2,2,2}$`, r`The Petersen graph`, r`The wheel $C_5 + K_1$`],
        answer: [0, 3, 5],
        why: {
          1: r`Two nonadjacent vertices of $C_5$ are joined by just two paths, of lengths 2 and 3, and $n - 1 = 4$.`,
          2: r`Two vertices in the same part of $K_{3,3}$ have detour distance 4, not 5 (the previous exercise).`,
          4: r`Two adjacent vertices of the Petersen graph are not joined by a Hamiltonian path: their detour distance is 8, not 9.`
        },
        missing: 'Another graph in the list is Hamiltonian-connected as well.',
        hints: ['$D(u, v) = n - 1$ means that $u$ and $v$ are the ends of a Hamiltonian path.', 'For the wheel, try a vertex on the rim and the hub, and two vertices on the rim.'],
        explain: r`$K_5$, the octahedron and the wheel $C_5 + K_1$ are Hamiltonian-connected: any two vertices are the ends of a Hamiltonian path. In $C_5$ and $K_{3,3}$ some pairs fail, as shown above, and in the Petersen graph every pair of adjacent vertices fails.`},

      {id: 'tree-proof', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order to prove the theorem. Two steps do not belong.',
        claim: r`**Theorem.** A connected graph $G$ has $D(u, v) = d(u, v)$ for every two vertices $u$ and $v$ if and only if $G$ is a tree.`,
        steps: [
          {id: 's4', text: r`Let $u$ and $v$ be adjacent vertices on $C$. Then $d(u, v) = 1$.`},
          {id: 'x1', text: r`Since $G$ is not a tree, it has a vertex of degree at least 3.`},
          {id: 's2', text: r`That path is both a shortest and a longest $u$–$v$ path, so $D(u, v) = d(u, v)$.`},
          {id: 's5', text: r`The rest of $C$ is a $u$–$v$ path of length $|C| - 1 \ge 2$, so $D(u, v) \ge 2 > d(u, v)$.`},
          {id: 's1', text: r`Suppose $G$ is a tree. Between two vertices of a tree there is exactly one path.`},
          {id: 'x2', text: r`Then $d(x, y) = 1$ for every two vertices $x$ and $y$ of $C$.`},
          {id: 's3', text: r`Conversely, suppose $G$ is not a tree. Since $G$ is connected, it contains a cycle $C$.`}
        ],
        answers: [['s1', 's2', 's3', 's4', 's5'], ['s3', 's4', 's5', 's1', 's2']],
        why: {
          x1: r`False: a cycle is not a tree, and all its vertices have degree 2.`,
          x2: r`False: on $C_6$, opposite vertices are at distance 3. Only two vertices next to each other on $C$ are known to be adjacent.`
        },
        orderMsg: 'All the right steps are there, but not in a valid order. Do one direction completely, then the other.',
        hints: ['For a graph that is not a tree, look for two vertices joined by a short path and by a long one.'],
        explain: r`In a tree the only $u$–$v$ path is both the shortest and the longest. If $G$ has a cycle $C$, two neighbors on $C$ have distance 1 but detour distance at least $|C| - 1 \ge 2$.`},

      {id: 'roundtrip', name: 'There and back', type: 'number',
        prompt: r`In this strong digraph, what is the round-trip distance $\vec{d}(u, v) + \vec{d}(v, u)$?`,
        figures: [{graph: RT, alt: 'A digraph on u, a, v, b, c: arcs u to a, a to v, v to b, b to c, c to u, and a to c. u and v are yellow'}],
        answer: 5,
        wrong: {
          2: r`That is $\vec{d}(u, v)$ alone. Now come back from $v$ to $u$.`,
          3: r`That is $\vec{d}(v, u)$ alone. Add the trip from $u$ to $v$.`,
          4: r`Follow the arcs in their direction. From $v$ the only arc goes to $b$, and from $b$ to $c$.`,
          6: r`From $u$ you reach $v$ in two steps: $u \to a \to v$.`
        },
        hints: ['Follow arcs only in the direction of their arrows.', r`$\vec{d}(u, v) = 2$. How do you get from $v$ back to $u$?`],
        explain: r`$\vec{d}(u, v) = 2$ by $u \to a \to v$, and $\vec{d}(v, u) = 3$ by $v \to b \to c \to u$, the only way back. The round trip has length 5, although $u$ and $v$ are only 2 apart in the underlying graph.`},

      {id: 'flaw-product', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** In every strong digraph, $d_p(u, v) = \vec{d}(u, v) \cdot \vec{d}(v, u)$ is a metric.`,
        figures: [{graph: BOW, caption: r`$d_p(u, w) = 9$, but $d_p(u, v) + d_p(v, w) = 4$`, alt: 'Two directed triangles sharing the arc v to x: u to v to x to u, and w to v to x to w'}],
        options: [
          r`$d_p(u, v)$ is 0 when $u = v$, positive otherwise, and $d_p(u, v) = d_p(v, u)$.`,
          r`For the triangle inequality, take three vertices $u$, $v$, $w$.`,
          r`Multiplying $\vec{d}(u, w) \le \vec{d}(u, v) + \vec{d}(v, w)$ and $\vec{d}(w, u) \le \vec{d}(w, v) + \vec{d}(v, u)$ gives $d_p(u, w) \le \big(\vec{d}(u, v) + \vec{d}(v, w)\big)\big(\vec{d}(w, v) + \vec{d}(v, u)\big)$.`,
          r`Multiplying out, the right side equals $d_p(u, v) + d_p(v, w)$.`,
          r`So $d_p(u, w) \le d_p(u, v) + d_p(v, w)$, and $d_p$ is a metric.`
        ],
        answer: 3,
        why: {
          0: 'This is true: both factors are positive for different vertices, and swapping u and v swaps the factors.',
          1: 'This is just a start.',
          2: 'Both inequalities are true and all the terms are nonnegative, so multiplying them is allowed.',
          4: 'This would follow from the line before. Look earlier.'
        },
        hints: ['Multiply out $(p + q)(r + s)$: how many terms are there?'],
        explain: r`Multiplying out gives four terms: $d_p(u, v) + d_p(v, w)$ plus $\vec{d}(u, v)\vec{d}(w, v) + \vec{d}(v, w)\vec{d}(v, u)$. So the right side is larger than $d_p(u, v) + d_p(v, w)$, and the conclusion does not follow. In the figure, $\vec{d}(u, w) = \vec{d}(w, u) = 3$, so $d_p(u, w) = 9$, while $d_p(u, v) = 1 \cdot 2 = 2$ and $d_p(v, w) = 2 \cdot 1 = 2$. The sum $\vec{d}(u, v) + \vec{d}(v, u)$, by contrast, is a metric.`}
    ]
  });
}

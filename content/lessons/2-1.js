/* Lesson 2.1 The Degree of a Vertex (Chartrand & Zhang, Section 2.1).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;

  // D: degrees shown on the idea cards (t,u,w even; v,x odd; y isolated).
  const D = {ratio: 0.5, showDeg: true, vertices: [
    {id: 't', x: 0.05, y: 0.12}, {id: 'u', x: 0.05, y: 0.88}, {id: 'v', x: 0.36, y: 0.5},
    {id: 'w', x: 0.62, y: 0.5}, {id: 'x', x: 0.88, y: 0.5}, {id: 'y', x: 0.72, y: 0.06}
  ], edges: ['tu', 'tv', 'uv', 'vw', 'wx']};

  // Q: graph for exercise 1 (degrees a3 b2 c3 d3 e2 f1).
  const Q = {ratio: 0.55, vertices: [
    {id: 'a', x: 0.06, y: 0.1}, {id: 'b', x: 0.06, y: 0.9}, {id: 'c', x: 0.38, y: 0.5},
    {id: 'd', x: 0.62, y: 0.1}, {id: 'e', x: 0.78, y: 0.82}, {id: 'f', x: 0.97, y: 0.3}
  ], edges: ['ab', 'ac', 'ad', 'bc', 'cd', 'de', 'ef']};

  const P5 = {ratio: 0.62, showDeg: true, vertices: [
    {id: '1', x: 0.5, y: 0.04}, {id: '2', x: 0.94, y: 0.4}, {id: '3', x: 0.77, y: 0.96},
    {id: '4', x: 0.23, y: 0.96}, {id: '5', x: 0.06, y: 0.4}
  ], edges: []};

  GW.addLesson({
    id: '2-1',
    sec: '2.1',
    title: 'The Degree of a Vertex',

    ideas: [
      {title: 'Who knows the most people?',
        body: r`
          Here are the four people from Lesson 1.1 again. A line joins two people who know each other.

          Each of them counts the people they know. Walid knows three people, and Xia knows only one. The yellow labels show all four numbers.`,
        figures: [{graph: {...GW.friends, showDeg: true}, alt: 'Uma, Vera, Walid and Xia with the number of people each one knows: Uma 2, Vera 2, Walid 3, Xia 1'}],
        after: r`
          Now add the four numbers: $2 + 2 + 3 + 1 = 8$. But the drawing has only **four** lines. Where does the 8 come from?

          Look at the line between Uma and Walid. Uma counted it, and Walid counted it too. Every line is counted twice, once at each end. Keep this in mind: the main theorem of this lesson says exactly that.`},

      {title: 'The degree of a vertex',
        body: r`
          The **degree** of a vertex $v$ in a graph $G$, written $\deg v$, is the number of edges incident with $v$. Each of those edges leads to a different neighbor, so $\deg v$ is also the number of vertices adjacent to $v$.

          The set of vertices adjacent to $v$ is its **neighborhood** $N(v)$, so $\deg v = |N(v)|$. A vertex of degree $0$ is **isolated**, and a vertex of degree $1$ is an **end-vertex**.

          In the graph below, each vertex carries a yellow label showing its degree.`,
        figures: [{graph: D, alt: 'A graph with each vertex labelled by its degree'}],
        after: r`Here $N(v) = \{t, u, w\}$, so $\deg v = 3$. The vertex $x$ is an end-vertex, and $y$ is isolated.`},

      {title: 'Smallest, largest, even and odd',
        body: r`
          The **minimum degree** of $G$ is $\delta(G)$, the smallest degree of a vertex of $G$, and the **maximum degree** is $\Delta(G)$, the largest. A vertex of a graph of order $n$ can be adjacent to at most the other $n - 1$ vertices, so
          $$0 \le \delta(G) \le \deg v \le \Delta(G) \le n - 1 \quad \text{for every vertex } v.$$

          A vertex is **even** or **odd** according to its degree. In the graph above, $\delta = 0$ and $\Delta = 3$; the odd vertices are $v$ and $x$. The isolated vertex $y$ is even, since $0$ is even.`},

      {title: 'The degrees add up to twice the size',
        body: r`
          **Theorem** (the First Theorem of Graph Theory). If $G$ is a graph of size $m$, then
          $$\sum_{v \in V(G)} \deg v = 2m.$$

          **Proof.** Every edge $uv$ is counted exactly twice in the sum: once in $\deg u$ and once in $\deg v$. $\blacksquare$

          In the graph above, $2 + 2 + 3 + 2 + 1 + 0 = 10 = 2 \cdot 5$, and the graph has 5 edges.`},

      {title: 'Odd vertices come in pairs',
        body: r`
          **Corollary.** Every graph has an even number of odd vertices.

          **Proof.** Split the sum of the degrees into the even vertices and the odd vertices:
          $$\sum_{v \text{ even}} \deg v \;+\; \sum_{v \text{ odd}} \deg v = 2m.$$
          The first sum is even, because it is a sum of even numbers, so the second sum is even too. A sum of odd numbers is even only when it has an even number of terms. So the number of odd vertices is even. $\blacksquare$

          Notice what the proof uses: only the theorem and arithmetic. In the practice you will meet a claim that *looks* similar but is false.`}
    ],

    exercises: [
      {id: 'odd-vertices', name: 'Find the odd vertices', type: 'pick', pick: 'vertices',
        prompt: r`Tap every odd vertex of the graph $G$ below.`,
        graph: Q, alt: 'Graph G with vertices a to f: tap vertices to select them',
        answer: ['a', 'c', 'd', 'f'],
        extra: '{item} has even degree.',
        missing: 'At least one more vertex has odd degree. Count the edges at every vertex, including the ones with very few.',
        hints: ['Count the edges at each vertex.', 'There are exactly 4 odd vertices.'],
        explain: r`The degrees are $\deg a = 3$, $\deg b = 2$, $\deg c = 3$, $\deg d = 3$, $\deg e = 2$ and $\deg f = 1$. So the odd vertices are $a$, $c$, $d$ and $f$: four of them, an even number, as the corollary promises.`},

      {id: 'size-from-degrees', name: 'Size from the degrees', type: 'number',
        prompt: r`A graph has order 5, and its vertices have degrees $4, 3, 3, 2, 2$. What is its size?`,
        answer: 7,
        wrong: {14: 'That is the sum of the degrees. Every edge is counted twice in that sum.', 5: 'That is the order. The size is the number of edges.'},
        hints: ['Use the theorem: the degrees add up to $2m$.'],
        explain: r`$4 + 3 + 3 + 2 + 2 = 14 = 2m$, so $m = 7$. You did not need to draw the graph.`},

      {id: 'order-proof', name: 'Order the proof of the theorem', type: 'order', distractors: true,
        prompt: r`Build a proof of the theorem by putting the steps in order. One of the steps does not belong.`,
        claim: r`**Theorem.** If $G$ is a graph of size $m$, then $\sum_{v \in V(G)} \deg v = 2m$.`,
        steps: [
          {id: 's3', text: r`Each edge is incident with exactly two vertices, its ends, so there are exactly $2m$ such pairs.`},
          {id: 's1', text: r`Let $G$ be a graph of size $m$. Count the pairs $(v, e)$ in which $v$ is a vertex, $e$ is an edge and $v$ is incident with $e$.`},
          {id: 'x1', text: r`Each vertex is incident with exactly two edges, so there are exactly $2n$ such pairs.`},
          {id: 's4', text: r`Both numbers count the same pairs, so $\sum_{v \in V(G)} \deg v = 2m$.`},
          {id: 's2', text: r`Each vertex $v$ is incident with exactly $\deg v$ edges, so there are exactly $\sum_{v \in V(G)} \deg v$ such pairs.`}
        ],
        answers: [['s1', 's2', 's3', 's4'], ['s1', 's3', 's2', 's4']],
        why: {x1: r`That step is false: a vertex can be incident with any number of edges, from $0$ to $n - 1$.`},
        orderMsg: 'All the right steps are there, but check the order: first say what you are counting, then count it in two ways, and only then conclude.',
        hints: ['A good proof says first what it counts, then counts it in two different ways, then concludes.', 'One step makes a false claim about vertices. Leave it out.'],
        explain: r`This is a *counting in two ways* proof: the same set of pairs is counted once vertex by vertex and once edge by edge. The two middle steps can come in either order.`},

      {id: 'handshakes', name: 'Seven handshakes', type: 'choice',
        prompt: r`Seven people meet. Could each of them shake hands with exactly 3 of the others? Choose the answer with the correct reason.`,
        options: [
          'No. The graph of handshakes would have 7 odd vertices, but every graph has an even number of odd vertices.',
          'No. 3 is odd, and nobody can shake an odd number of hands.',
          'Yes. Seat the 7 people around a table and let each person shake hands with the next three people clockwise.',
          r`No. That would need $7 \cdot 3 = 21$ handshakes, which is more than 7 people can make.`
        ],
        answer: 0,
        why: {
          1: 'Odd degrees are fine on their own: four people can each shake hands with the other three. The trouble is having seven people of odd degree.',
          2: 'Then each person also shakes hands with the three people counter-clockwise, so everyone shakes 6 hands, not 3.',
          3: r`Each handshake involves two people, so the number of handshakes would be $21/2$, not 21. In fact 7 people can make as many as $\binom{7}{2} = 21$ handshakes.`
        },
        hints: ['Model it as a graph: people are vertices and handshakes are edges. What would every degree be?'],
        explain: r`Every vertex would have degree 3, giving 7 odd vertices, which the corollary rules out. Put another way, the degrees would add up to 21, an odd number, but the sum of the degrees is always $2m$.`},

      {id: 'find-flaw', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**, so the argument for it must contain an error. Tap the first line that is wrong.`,
        claim: r`**Claim.** Every graph has an even number of even vertices.`,
        options: [
          r`Let $G$ be a graph of order $n$ with exactly $k$ odd vertices.`,
          r`By the corollary, $k$ is even.`,
          r`Every vertex is odd or even, so $G$ has $n - k$ even vertices.`,
          r`Since $k$ is even, $n - k$ is even.`,
          r`Therefore $G$ has an even number of even vertices.`
        ],
        answer: 3,
        why: {
          0: 'This line only introduces notation; nothing can be wrong yet.',
          1: 'This is exactly the corollary, which we proved.',
          2: 'Every degree is either odd or even, so this count is right.',
          4: 'This line follows from line 4. If the conclusion is wrong, the error must come earlier.'
        },
        hints: ['Test each line on the smallest graph there is: one vertex and no edges.', 'Is $n$ minus an even number always even?'],
        explain: r`$n - k$ is even only when $n$ is even. The trivial graph is a counterexample to the claim: $n = 1$, $k = 0$, and it has exactly one even vertex. In fact the number of even vertices always has the same parity as $n$.`},

      {id: 'counterexample', name: 'Build a counterexample', type: 'build',
        prompt: r`
          **Claim.** If every vertex of a graph has even degree, then the size of the graph is even.

          Build a counterexample: a graph in which every vertex has even degree but the size is odd. You may leave some vertices isolated. The yellow labels show the degrees as you work.`,
        graph: P5, alt: 'Five vertices numbered 1 to 5 with degree labels: tap two vertices to join them',
        answer: ['12', '23', '13'],
        check(g, A) {
          for (const v of g.V) {
            const d = A.deg(g, v);
            if (d % 2) return `Vertex $${v}$ has degree ${d}, which is odd. In a counterexample every vertex must have even degree.`;
          }
          if (g.E.length % 2 === 0) return `Every degree is even, but the size is ${g.E.length}, which is even. A counterexample needs an odd number of edges.`;
          return true;
        },
        hints: ['An isolated vertex has degree 0, which is even.', 'Try a graph with 3 edges.'],
        explain: r`Three vertices joined in a triangle work: each has degree 2, but the size is 3. A 5-cycle also works. The theorem only says that the *sum* of the degrees is even (it equals $2m$); it says nothing about whether $m$ itself is even.`},

      {id: 'always-true', name: 'True for every graph?', type: 'multi',
        prompt: r`Let $G$ be a graph of order $n$ and size $m$. Which statements are true for **every** such graph?`,
        options: [
          r`$\sum_{v \in V(G)} \deg v$ is even.`,
          r`$\delta(G) \le \tfrac{2m}{n} \le \Delta(G)$`,
          r`$G$ has an even number of even vertices.`,
          r`$\Delta(G) \le n - 1$`,
          r`If $G$ has an odd vertex, then it has at least two odd vertices.`,
          r`$m \le n$`
        ],
        answer: [0, 1, 3, 4],
        why: {
          2: 'False: a single vertex with no edges has one even vertex.',
          5: r`False: four vertices that are all adjacent to one another give $m = 6 > 4 = n$.`
        },
        missing: 'At least one more statement is true for every graph. For each one, look for a reason or a counterexample.',
        hints: ['For each statement, either find a reason it always holds, or a small graph where it fails.', 'Exactly four of the six are true for every graph.'],
        explain: r`A: the sum equals $2m$. B: $\tfrac{2m}{n}$ is the average degree, which lies between the smallest and the largest degree. D: a vertex has only $n - 1$ other vertices to be adjacent to. E: the number of odd vertices is even, so it cannot be exactly 1. C fails for the trivial graph, and F fails whenever there are many edges.`}
    ]
  });
}

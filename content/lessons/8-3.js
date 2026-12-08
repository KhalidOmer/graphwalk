/* Lesson 8.3 Decompositions and Graceful Labelings (Chartrand & Zhang, Section 8.3).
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
  const names = GW.paintNames;
  const L = e => '$' + GW.edgeLabel(e) + '$';
  const SEVEN = ['0', '1', '2', '3', '4', '5', '6'];

  // Idea 1: K_7 with the triangle {0, 1, 3}; its seven turns use every edge once.
  const K7 = {square: true, ratio: 1, vertices: ring(SEVEN), edges: all(SEVEN), edgeClass: {'0-1': 1, '1-3': 1, '0-3': 1}};
  // Idea 2: a graceful labeling of a spider with legs of lengths 2, 2 and 1.
  const SPIDER = {ratio: 0.5, vertices: [{id: 'c', x: 0.5, y: 0.15}, {id: 'x1', x: 0.25, y: 0.5}, {id: 'x2', x: 0, y: 0.85}, {id: 'y1', x: 0.75, y: 0.5}, {id: 'y2', x: 1, y: 0.85}, {id: 'z1', x: 0.5, y: 0.85}].map(v => ({...v, label: ''})),
    edges: [['c', 'x1'], ['x1', 'x2'], ['c', 'y1'], ['y1', 'y2'], ['c', 'z1']], numbers: {c: 0, x1: 5, x2: 2, y1: 1, y2: 3, z1: 4}};
  // Idea 3: the graceful path 0, 3, 1, 2 placed on the vertices 0, ..., 6 of K_7, and the same path turned one step.
  const TURN = {patterns: true, square: true, ratio: 1, vertices: ring(SEVEN), edges: ['0-3', '3-1', '1-2', '1-4', '4-2', '2-3'],
    edgeClass: {'0-3': 1, '3-1': 1, '1-2': 1, '1-4': 2, '4-2': 2, '2-3': 2}};

  // Exercise 1: K_4 with no crossings.
  const K4 = {square: true, ratio: 0.8, vertices: [{id: 'a', x: 0.5, y: 0}, {id: 'b', x: 0, y: 1}, {id: 'c', x: 1, y: 1}, {id: 'd', x: 0.5, y: 0.64}],
    edges: ['ab', 'ac', 'bc', 'ad', 'bd', 'cd']};
  // Exercises 2 and 3: a path of order 5 (drawn as a zigzag) and a 4-cycle, unlabelled.
  const P5 = {ratio: 0.45, vertices: ['1', '2', '3', '4', '5'].map((id, k) => ({id, x: k / 4, y: k % 2 ? 1 : 0, label: ''})), edges: ['1-2', '2-3', '3-4', '4-5']};
  const C4 = {square: true, ratio: 0.8, vertices: [{id: '1', x: 0, y: 0}, {id: '2', x: 1, y: 0}, {id: '3', x: 1, y: 1}, {id: '4', x: 0, y: 1}].map(v => ({...v, label: ''})), edges: ['1-2', '2-3', '3-4', '1-4']};

  GW.addLesson({
    id: '8-3',
    sec: '8.3',
    title: 'Decompositions and Graceful Labelings',

    ideas: [
      {title: 'Decompositions',
        body: r`
          A **decomposition** of a graph $G$ is a collection of subgraphs of $G$, none with isolated vertices, whose edge sets partition $E(G)$: every edge lies in exactly one of them. If each subgraph is isomorphic to a graph $H$, then $G$ is **$H$-decomposable**. Unlike a factor, the pieces need not be spanning.

          For example, $K_5$ is $C_5$-decomposable (a pentagon and a pentagram), and $K_7$ is $K_3$-decomposable. If $G$ is $H$-decomposable, then the size of $H$ divides the size of $G$.

          In the figure the triangle $\{0, 1, 3\}$ uses one edge of each "length" around the circle: 1, 2 and 3 steps. Turning it seven times, one step at a time, uses every edge of $K_7$ exactly once.`,
        figures: [{graph: K7, caption: r`$K_7$ and the triangle $\{0, 1, 3\}$`, alt: 'K7 drawn on seven vertices 0 to 6 around a circle, with the triangle 0, 1, 3 marked'}]},

      {title: 'Graceful labelings',
        body: r`
          Let $G$ be a graph of size $m$. A **graceful labeling** of $G$ is a one-to-one function $f : V(G) \to \{0, 1, \dots, m\}$ such that the edge labels $|f(u) - f(v)|$, for the edges $uv$, are all different. There are $m$ edge labels, each between 1 and $m$, so they are exactly $1, 2, \dots, m$. A graph with a graceful labeling is **graceful**.

          Paths and stars are graceful. The cycle $C_n$ is graceful exactly when $n \equiv 0$ or $3 \pmod 4$, and $K_n$ exactly when $n \le 4$.`,
        figures: [{graph: SPIDER, caption: 'A graceful tree: the edge labels are 1, 2, 3, 4, 5', alt: 'A tree with vertex labels 0 at the top, then 5 and 2 down the left leg, 1 and 3 down the right leg, and 4 straight below; the edge labels 5, 3, 1, 2 and 4 are shown on the edges'}]},

      {title: 'The Graceful Tree Conjecture',
        body: r`
          **Theorem (Rosa).** If a tree $T$ of size $m$ is graceful, then $K_{2m+1}$ is $T$-decomposable.

          Put the vertices $0, 1, \dots, 2m$ of $K_{2m+1}$ around a circle. A graceful labeling places a copy of $T$ there that uses exactly one edge of each length $1, 2, \dots, m$; turning it $2m + 1$ times uses every edge once, just like the triangle in $K_7$.

          **Ringel's Conjecture (1963).** For every tree $T$ of size $m$, $K_{2m+1}$ is $T$-decomposable.

          **Graceful Tree Conjecture (Ringel and Kotzig).** Every tree is graceful.

          By Rosa's Theorem the second conjecture implies the first. The Graceful Tree Conjecture is still open. Ringel's Conjecture was proved in 2021 for all sufficiently large $m$, by Montgomery, Pokrovskiy and Sudakov (and independently by Keevash and Staden).`,
        figures: [{graph: TURN, caption: r`The graceful path $0, 3, 1, 2$ in $K_7$, and its turn by one step`, alt: 'Seven vertices 0 to 6 around a circle, with the path 0, 3, 1, 2 in green and the path 1, 4, 2, 3 in amber'}]}
    ],

    exercises: [
      {id: 'paint-paths', name: 'Three paths', type: 'paint', colors: 3,
        prompt: r`Paint the edges of $K_4$ in three colors so that each color is a copy of the path $P_3$ (two edges with a common vertex). This shows that $K_4$ is $P_3$-decomposable.`,
        graph: K4, alt: 'K4 drawn as a triangle a, b, c with d inside: tap edges to paint them',
        answer: [['ad', 'ab'], ['bd', 'bc'], ['cd', 'ac']],
        check(classes) {
          for (const [i, E] of Object.entries(classes)) {
            const nm = names[i - 1];
            if (E.length !== 2) return `There ${E.length === 1 ? 'is 1' : 'are ' + E.length} ${nm} edge${E.length === 1 ? '' : 's'}, but a copy of $P_3$ has exactly 2 edges.`;
            const [p, q] = E.map(e => e.split('|'));
            if (!p.some(x => q.includes(x))) return `The ${nm} edges ${L(E[0])} and ${L(E[1])} have no vertex in common, so they do not form a path $P_3$.`;
          }
          return true;
        },
        hints: ['$K_4$ has 6 edges, so each color gets 2 of them.', 'Try giving each outer vertex its edge to $d$ and one edge of the triangle.'],
        explain: r`For example $a, d$ with $a, b$; then $b, d$ with $b, c$; then $c, d$ with $c, a$. Each color is two edges at a common vertex, and the three colors use all six edges once.`},

      {id: 'label-path', name: 'A graceful path', type: 'label',
        prompt: r`Give the path $P_5$ a graceful labeling: use different numbers from $0$ to $4$ so that the edge labels are $1, 2, 3, 4$.`,
        graph: P5, alt: 'A path on five vertices drawn as a zigzag: tap a vertex, then a number',
        answer: {1: 0, 2: 4, 3: 1, 4: 3, 5: 2},
        hints: ['The edge label 4 needs the numbers 0 and 4 on adjacent vertices.', 'Zigzag: start at an end with 0, then jump to 4, then back to 1, and so on.'],
        explain: r`For example $0, 4, 1, 3, 2$ along the path: the edge labels are $4, 3, 2, 1$. The same zigzag $0, n - 1, 1, n - 2, \dots$ works for every path $P_n$.`},

      {id: 'label-cycle', name: 'A graceful 4-cycle', type: 'label',
        prompt: r`Give the cycle $C_4$ a graceful labeling: use different numbers from $0$ to $4$ (one is left over) so that the edge labels are $1, 2, 3, 4$.`,
        graph: C4, alt: 'A 4-cycle drawn as a square: tap a vertex, then a number',
        answer: {1: 0, 2: 4, 3: 2, 4: 3},
        hints: ['The edge label 4 needs 0 and 4 on adjacent vertices.', 'Put 0 and 4 next to each other. The vertex after 4 and the vertex before 0 are adjacent too: choose their numbers so that the remaining edges get 1, 2 and 3.'],
        explain: r`For example $0, 4, 2, 3$ around the cycle: the edge labels are $4, 2, 1, 3$. The number 1 is not used, and that is allowed.`},

      {id: 'c5-parity', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order to prove the claim. Two steps do not belong.',
        claim: r`**Theorem.** The cycle $C_5$ is not graceful.`,
        steps: [
          {id: 's3', text: r`So the sum of the edge labels has the same parity as $\sum_{uv \in E} \big(f(u) + f(v)\big) = 2\sum_{v} f(v)$, since each vertex lies on exactly two edges of the cycle.`},
          {id: 'x1', text: r`Each edge label is at most 4, because $C_5$ has only 5 vertices.`},
          {id: 's1', text: r`Suppose $f$ is a graceful labeling of $C_5$. Then the edge labels are $1, 2, 3, 4, 5$, and their sum is 15.`},
          {id: 's4', text: r`So the sum of the edge labels is even, but 15 is odd. This contradiction shows that $C_5$ is not graceful.`},
          {id: 'x2', text: r`The vertex labels add up to $0 + 1 + 2 + 3 + 4 + 5 = 15$.`},
          {id: 's2', text: r`For integers $a$ and $b$, the numbers $|a - b|$ and $a + b$ are both even or both odd.`}
        ],
        answers: [['s1', 's2', 's3', 's4'], ['s2', 's1', 's3', 's4']],
        why: {
          x1: r`The labels come from $\{0, 1, \dots, 5\}$, since $C_5$ has size 5, so an edge label of 5 is possible.`,
          x2: r`Only five of the six numbers $0, \dots, 5$ are used, one per vertex.`
        },
        orderMsg: 'All the right steps are there, but not in a valid order. The parity fact must come before it is applied to the sum.',
        hints: [r`Compare the parity of $|a - b|$ with the parity of $a + b$.`],
        explain: r`Adding up $|f(u) - f(v)|$ over the edges gives the same parity as adding up $f(u) + f(v)$, which counts every vertex label twice and so is even. But $1 + 2 + 3 + 4 + 5 = 15$ is odd. The same argument shows that $C_n$ is not graceful whenever $n(n+1)/2$ is odd, that is, when $n \equiv 1$ or $2 \pmod 4$.`},

      {id: 'which-graceful', name: 'Which are graceful?', type: 'multi',
        prompt: 'Which of these graphs are graceful?',
        options: [r`$P_4$`, r`$K_{1,5}$`, r`$C_4$`, r`$C_5$`, r`$K_4$`, r`$C_6$`],
        answer: [0, 1, 2, 4],
        why: {
          3: r`$C_5$ is not graceful: the edge labels would add up to 15, an odd number, but the parity argument shows the sum must be even.`,
          5: r`$C_6$ is not graceful: the edge labels would be $1, \dots, 6$, adding up to 21, which is odd. The parity argument for cycles applies.`
        },
        missing: 'Another graph in the list is graceful as well.',
        hints: [r`$C_n$ is graceful exactly when $n \equiv 0$ or $3 \pmod 4$.`, r`$K_4$ has size 6. Try the labels $0, 1, 4, 6$.`],
        explain: r`$P_4$: $0, 3, 1, 2$. $K_{1,5}$: 0 at the center and $1, \dots, 5$ at the leaves. $C_4$: $0, 4, 2, 3$. $K_4$: $0, 1, 4, 6$, whose six differences are $1, 2, 3, 4, 5, 6$. $C_5$ and $C_6$ fail the parity test.`},

      {id: 'flaw-cycles', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** For every $n \ge 3$, the cycle $C_n$ is graceful.`,
        options: [
          r`Let $C_n = v_1 v_2 \cdots v_n v_1$. It has size $n$, so the vertex labels come from $\{0, 1, \dots, n\}$.`,
          r`Label $v_1, v_2, \dots, v_n$ with $0, n - 1, 1, n - 2, 2, \dots$, the graceful labeling of the path $P_n$.`,
          r`Then the $n - 1$ edges $v_1v_2, \dots, v_{n-1}v_n$ get the labels $n - 1, n - 2, \dots, 1$.`,
          r`The last edge $v_n v_1$ gets the one label not yet used, $n$.`,
          r`So the $n$ edge labels are $1, 2, \dots, n$, and $C_n$ is graceful.`
        ],
        answer: 3,
        why: {
          0: r`True: $C_n$ has $n$ edges.`,
          1: 'This is a correct way to label the vertices; the question is whether it works for the cycle.',
          2: r`True: this is why the zigzag labeling of a path is graceful.`,
          4: 'This would follow from the line before. Look earlier.'
        },
        hints: [r`Which two vertex labels does an edge label of $n$ need?`],
        explain: r`An edge label of $n$ needs the labels 0 and $n$ at its ends, but the path labeling uses only $0, \dots, n - 1$. The last edge gets $|f(v_n) - 0| = f(v_n) \le n - 1$, a label already used. For $n = 5$: $0, 4, 1, 3, 2$ gives the last edge the label 2 a second time. In fact $C_5$ is not graceful at all.`}
    ]
  });
}

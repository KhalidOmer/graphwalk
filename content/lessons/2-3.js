/* Lesson 2.3 Degree Sequences (Chartrand & Zhang, Section 2.3).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const ring = (ids, rad = 0.5, start = -90) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    return {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
  });

  // Idea 1: degree sequence 3, 3, 3, 2, 1.
  const F = {ratio: 0.5, showDeg: true, vertices: [
    {id: 'p', x: 0.08, y: 0.08}, {id: 'q', x: 0.08, y: 0.92}, {id: 'r', x: 0.3, y: 0.5},
    {id: 's', x: 0.6, y: 0.5}, {id: 't', x: 0.92, y: 0.5}
  ], edges: ['pq', 'pr', 'ps', 'qr', 'qs', 'st']};

  // Exercise 1: degree sequence 4, 3, 3, 2, 2, 0.
  const J = {ratio: 0.55, vertices: [
    {id: 'a', x: 0.36, y: 0.5}, {id: 'b', x: 0.06, y: 0.1}, {id: 'c', x: 0.5, y: 0.06},
    {id: 'd', x: 0.78, y: 0.5}, {id: 'e', x: 0.5, y: 0.94}, {id: 'f', x: 0.96, y: 0.12}
  ], edges: ['ab', 'ac', 'ad', 'ae', 'bc', 'cd', 'de']};

  const P5 = {square: true, ratio: 0.9, showDeg: true, vertices: ring(['1', '2', '3', '4', '5']), edges: []};

  // Exercise 7: a path of order 6 (unlabelled) and an empty canvas.
  const PATH = {ratio: 0.3, vertices: [0, 1, 2, 3, 4, 5].map(k => ({id: 'p' + k, x: 0.02 + 0.192 * k, y: 0.5, label: ''})),
    edges: [['p0', 'p1'], ['p1', 'p2'], ['p2', 'p3'], ['p3', 'p4'], ['p4', 'p5']]};
  const H6 = {square: true, ratio: 0.9, showDeg: true, vertices: ring(['a', 'b', 'c', 'd', 'e', 'f']), edges: []};
  const sortedDegrees = (g, A) => g.V.map(v => A.deg(g, v)).sort((x, y) => y - x);

  GW.addLesson({
    id: '2-3',
    sec: '2.3',
    title: 'Degree Sequences',

    ideas: [
      {title: 'Degree sequences',
        body: r`
          List the degrees of the vertices of a graph $G$ from largest to smallest: $d_1 \ge d_2 \ge \dots \ge d_n$. The list
          $$s: d_1, d_2, \dots, d_n$$
          is the **degree sequence** of $G$. A finite sequence of nonnegative integers is **graphical** if it is the degree sequence of some graph.`,
        figures: [{graph: F, alt: 'A graph with degree labels 3, 3, 3, 2, 1'}],
        after: r`This graph has degree sequence $s: 3, 3, 3, 2, 1$, so that sequence is graphical.`},

      {title: 'Two easy tests, and why they are not enough',
        body: r`
          If $s: d_1, \dots, d_n$ is graphical, two things must hold:

          - the sum $d_1 + \dots + d_n$ is even, since it equals $2m$;
          - every term is at most $n - 1$.

          These conditions are **necessary but not sufficient**. Take $s: 3, 3, 1, 1$. Its sum is $8$ and no term exceeds $3$. But in a graph of order 4, a vertex of degree 3 is adjacent to every other vertex. With two such vertices, every vertex would have degree at least 2, so no graph has degree sequence $3, 3, 1, 1$.`},

      {title: 'The Havel–Hakimi theorem',
        body: r`
          **Theorem** (Havel–Hakimi). A nonincreasing sequence $s: d_1, d_2, \dots, d_n$ of nonnegative integers, with $n \ge 2$ and $d_1 \ge 1$, is graphical if and only if the sequence
          $$s_1: d_2 - 1,\ d_3 - 1,\ \dots,\ d_{d_1 + 1} - 1,\ d_{d_1 + 2},\ \dots,\ d_n$$
          is graphical.

          In words: **delete the first term $d_1$, and subtract 1 from each of the next $d_1$ terms.** The idea behind the proof is that a vertex of largest degree can always be made adjacent to the $d_1$ vertices of next largest degree; deleting it lowers each of their degrees by 1.

          If $d_1 > n - 1$, there are not enough terms to subtract from, and $s$ is not graphical.`},

      {title: 'Running the test',
        body: r`
          Apply the theorem again and again. **Before each step, put the sequence back in nonincreasing order**, because the theorem is only stated for nonincreasing sequences. Stop when every term is $0$ (graphical: a graph with no edges) or when a term is negative (not graphical).

          Here it is for the sequence from Section 2.1:
          $$\begin{aligned}
          s&: 4, 3, 3, 2, 2 \\
          s_1&: 2, 2, 1, 1 \\
          s_2&: 1, 0, 1 \quad \text{re-sorted: } 1, 1, 0 \\
          s_3&: 0, 0
          \end{aligned}$$
          The sequence $s_3$ is graphical, so working back up, $s_2$, $s_1$ and $s$ are graphical too.`}
    ],

    exercises: [
      {id: 'write-seq', name: 'Write a degree sequence', type: 'tiles', ordered: true,
        prompt: r`Write the degree sequence of the graph $G$ below.`,
        figures: [{graph: J, alt: 'Graph G with vertices a to f'}],
        lead: r`$s:$`, open: '', close: '', sep: ',',
        tiles: ['3', '0', '2', '4', '1', '3', '2', '5'],
        answer: ['4', '3', '3', '2', '2', '0'],
        extra: 'No vertex of $G$ has degree {item}.',
        missing: r`There should be one term for every vertex, and $G$ has 6 vertices. Don't forget a vertex with no edges.`,
        orderMsg: 'Those are the right degrees, but a degree sequence lists them in nonincreasing order: largest first.',
        hints: ['Find the degree of each of the 6 vertices, then list them from largest to smallest.'],
        explain: r`$\deg a = 4$, $\deg c = \deg d = 3$, $\deg b = \deg e = 2$ and $\deg f = 0$, so $s: 4, 3, 3, 2, 2, 0$. The isolated vertex still gets a term, $0$.`},

      {id: 'build-seq', name: 'Build from a sequence', type: 'build',
        prompt: r`Build a graph with degree sequence $s: 3, 3, 2, 2, 2$. The yellow labels show the degrees as you work.`,
        graph: P5, alt: 'Five vertices on a circle with degree labels: tap two vertices to join them',
        answer: [['1', '2'], ['2', '3'], ['3', '4'], ['4', '5'], ['5', '1'], ['2', '5']],
        check(g, A) {
          const d = sortedDegrees(g, A);
          if (g.E.length !== 6) return `A graph with this degree sequence has size $\\frac{3 + 3 + 2 + 2 + 2}{2} = 6$, but yours has size ${g.E.length}.`;
          if (d.join(',') !== '3,3,2,2,2') return `Your graph has degree sequence $${d.join(', ')}$. You need $3, 3, 2, 2, 2$.`;
          return true;
        },
        hints: ['First find the size: the degrees add up to $2m$.', 'Start with a 5-cycle, which gives every vertex degree 2. Then add one more edge.'],
        explain: r`One answer: a 5-cycle with one extra edge between two nonadjacent vertices. The two ends of the extra edge get degree 3. There are other correct answers too.`},

      {id: 'which-graphical', name: 'Which are graphical?', type: 'multi',
        prompt: r`Which of these sequences are graphical?`,
        options: [r`$3, 3, 3, 1$`, r`$2, 2, 2, 2$`, r`$3, 3, 3, 3, 3$`, r`$3, 2, 2, 2, 1$`, r`$5, 3, 2, 2, 1, 1$`],
        answer: [1, 3, 4],
        why: {
          0: r`Not graphical. In a graph of order 4, each vertex of degree 3 is adjacent to all the others, so the last vertex would have degree at least 3, not 1.`,
          2: r`Not graphical: the sum is $15$, which is odd.`
        },
        missing: 'At least one more of these is graphical. Try building it, or run the Havel–Hakimi test.',
        hints: ['First check the two easy tests. For the sequences that pass, run Havel–Hakimi.', 'Exactly three of the five are graphical.'],
        explain: r`$2, 2, 2, 2$ is the degree sequence of $C_4$. For $3, 2, 2, 2, 1$ take edges $ab, ac, ad, bc, de$. For $5, 3, 2, 2, 1, 1$, join one vertex to all five others, then join the next vertex to two more. The first sequence fails for a structural reason, the third for parity.`},

      {id: 'hh-step', name: 'One Havel–Hakimi step', type: 'choice',
        prompt: r`Apply **one** step of the Havel–Hakimi theorem to $s: 4, 4, 3, 2, 2, 1$. Which sequence is $s_1$?`,
        options: [r`$3, 2, 1, 1, 1$`, r`$3, 2, 1, 1, 0$`, r`$4, 3, 2, 2, 1$`, r`$4, 2, 1, 1, 0$`],
        answer: 0,
        why: {
          1: r`That subtracts 1 from all five remaining terms. Subtract only from the next $d_1 = 4$ terms; the last term stays $1$.`,
          2: r`That only deletes the first term. You also need to subtract 1 from the next 4 terms.`,
          3: r`That subtracts from the *last* four terms. Subtract from the four terms right after $d_1$, which are the largest ones.`
        },
        hints: [r`Here $d_1 = 4$: delete it, then subtract 1 from the next four terms only.`],
        explain: r`Delete $d_1 = 4$, then subtract 1 from the next four terms: $4, 3, 2, 2$ become $3, 2, 1, 1$. The last term $1$ is unchanged. So $s_1: 3, 2, 1, 1, 1$. (Continuing, $s_2: 1, 0, 0, 1$ re-sorts to $1, 1, 0, 0$, then $s_3: 0, 0, 0$, so $s$ is graphical.)`},

      {id: 'hh-flaw', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** The sequence $s: 3, 3, 2, 1, 1$ is not graphical.`,
        options: [
          r`Delete the first term, 3, and subtract 1 from the next three terms: $s_1: 2, 1, 0, 1$.`,
          r`Delete the first term of $s_1$, 2, and subtract 1 from the next two terms: $s_2: 0, -1, 1$.`,
          r`$s_2$ has a negative term, so $s_2$ is not graphical.`,
          r`By the Havel–Hakimi theorem, $s_1$ is not graphical, and so $s$ is not graphical.`
        ],
        answer: 1,
        why: {
          0: r`This step is correct: $s$ is nonincreasing, and its next three terms $3, 2, 1$ become $2, 1, 0$.`,
          2: 'This line is true: no vertex has negative degree. The mistake is earlier.',
          3: 'This line would be valid if the earlier lines were. The mistake is earlier.'
        },
        hints: ['Check the condition in the theorem: what kind of sequence does it apply to?'],
        explain: r`The theorem applies only to nonincreasing sequences, and $s_1: 2, 1, 0, 1$ is not one. Re-sorted, it is $2, 1, 1, 0$, and the next step gives $0, 0, 0$. So $s$ is graphical after all: the edges $ab, ac, ad, bc, be$ give degrees $3, 3, 2, 1, 1$.`},

      {id: 'conditions-cx', name: 'A counterexample to the easy tests', type: 'choice',
        prompt: r`**Claim.** If a sequence $d_1, \dots, d_n$ of nonnegative integers has an even sum and every term is at most $n - 1$, then it is graphical. Which sequence is a counterexample to this claim?`,
        options: [r`$4, 4, 2, 1, 1$`, r`$5, 1, 1, 1$`, r`$3, 3, 2, 2, 2$`, r`$3, 1, 1, 1, 1$`],
        answer: 0,
        why: {
          1: r`Here $n = 4$ and $5 > n - 1 = 3$, so this sequence does not satisfy the claim's conditions. A counterexample must satisfy the conditions and still fail the conclusion.`,
          2: 'This sequence satisfies the conditions, but it is graphical: you built a graph with it earlier. So it agrees with the claim.',
          3: r`The sum is $7$, which is odd, so this sequence does not satisfy the claim's conditions.`
        },
        hints: ['A counterexample must satisfy every condition of the claim and still fail its conclusion.', 'Think about what two vertices of degree $n - 1$ force on all the other vertices.'],
        explain: r`$4, 4, 2, 1, 1$ has sum $12$ and no term above $n - 1 = 4$. But each vertex of degree 4 is adjacent to all four other vertices, so every vertex would have degree at least 2. It is not graphical, so the claim is false.`},

      {id: 'same-seq', name: 'Same sequence, different graph', type: 'build',
        prompt: r`
          The path below has degree sequence $2, 2, 2, 2, 1, 1$.

          Build a graph on the vertices $a$ to $f$ with the **same** degree sequence, in which the two vertices of degree 1 are **adjacent** to each other.`,
        figures: [{graph: PATH, alt: 'A path with six vertices'}],
        graph: H6, alt: 'Six vertices a to f with degree labels: tap two vertices to join them', canvasCaption: 'Build your graph here',
        answer: [['a', 'b'], ['c', 'd'], ['d', 'e'], ['e', 'f'], ['f', 'c']],
        check(g, A) {
          const d = sortedDegrees(g, A);
          if (d.join(',') !== '2,2,2,2,1,1') return `Your graph has degree sequence $${d.join(', ')}$. You need $2, 2, 2, 2, 1, 1$.`;
          const ones = g.V.filter(v => A.deg(g, v) === 1);
          if (!A.adj(g, ones[0], ones[1])) return `The degree sequence is right, but your two vertices of degree 1, $${ones[0]}$ and $${ones[1]}$, are not adjacent.`;
          return true;
        },
        hints: ['If the two vertices of degree 1 are joined to each other, can they have any other neighbor?', 'The other four vertices all need degree 2, using only each other.'],
        explain: r`The two vertices of degree 1 use up their degree on each other, so they form a separate edge. The other four vertices each need degree 2 among themselves, so they form a 4-cycle. The result has the same degree sequence as the path, but the path is in one piece and your graph is not: **a degree sequence does not determine the graph**.`}
    ]
  });
}

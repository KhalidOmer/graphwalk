/* Lesson 13.1 The Domination Number of a Graph (Chartrand & Zhang, Section 13.1), first part.
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const at = list => list.map(([id, x, y, label]) => label === undefined ? {id, x, y} : {id, x, y, label});
  const ed = s => s.split(' ').map(e => [e[0], e[1]]);
  const ring = (ids, rad = 0.5, start = -90, label) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    const v = {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
    if (label !== undefined) v.label = label;
    return v;
  });

  // Idea 3: the Petersen graph with a minimum dominating set {a, h, i} in blue.
  const PET = {square: true, ratio: 0.9, colors: {a: 1, h: 1, i: 1}, vertices: ring(['a', 'b', 'c', 'd', 'e'], 0.5).concat(ring(['f', 'g', 'h', 'i', 'j'], 0.25)),
    edges: ['ab', 'bc', 'cd', 'de', 'ae', 'af', 'bg', 'ch', 'di', 'ej', 'fh', 'hj', 'gj', 'gi', 'fi']};
  // Idea 4: C6 with a minimum dominating set {0, 3} and a minimal one {0, 2, 4}.
  const hex = colors => ({square: true, ratio: 0.8, colors, vertices: ring(['0', '1', '2', '3', '4', '5'], 0.5, -90, ''), edges: [0, 1, 2, 3, 4, 5].map(i => [String(i), String((i + 1) % 6)])});

  // Exercise 1: the hub h has the largest degree but lies in no minimum dominating set.
  const HUB = {ratio: 0.6, vertices: at([['a', 0, 0], ['b', 1 / 3, 0], ['c', 2 / 3, 0], ['d', 1, 0], ['e', 0, 0.5], ['h', 1 / 3, 0.5], ['f', 1, 0.5], ['g', 1 / 3, 1], ['i', 2 / 3, 1]]),
    edges: ed('ae ab ah bh hc hi gi cd cf if')};
  // Exercise 4: the path P6.
  const P6 = {ratio: 0.3, vertices: [1, 2, 3, 4, 5, 6].map(i => ({id: String(i), x: (i - 1) / 5, y: 0.5})), edges: [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6]].map(e => e.map(String))};

  const gOf = s => ({V: s.vertices.map(v => String(v.id)), E: s.edges.map(GW.edgeKey)});

  // Idea 1: six crossings in a park; lamps at two opposite corners light all of them.
  const PARK = {ratio: 0.45, colors: {a: 1, f: 1}, vertices: at([['a', 0.1, 0.1, ''], ['b', 0.5, 0.1, ''], ['c', 0.9, 0.1, ''], ['d', 0.1, 0.9, ''], ['e', 0.5, 0.9, ''], ['f', 0.9, 0.9, '']]),
    edges: ed('ab bc ad be cf de ef')};

  GW.addLesson({
    id: '13-1',
    sec: '13.1',
    title: 'The Domination Number of a Graph',

    ideas: [
      {title: 'Where do the lamps go?',
        body: r`
          The paths in a small park meet at six crossings. A lamp at a crossing lights that crossing and every crossing next to it along a path. How few lamps can light all six?`,
        figures: [{graph: PARK, caption: 'Two lamps, at the blue crossings', alt: 'Six crossings in two rows of three, joined along the rows and down the columns. The top left and the bottom right crossings are blue.'}],
        after: r`
          Two are enough. The lamp at the top left lights three crossings, and the lamp at the bottom right lights the other three.

          One lamp is not enough: no crossing has more than three others next to it, so one lamp lights at most four.`},

      {title: 'Five queens',
        body: r`
          In 1862 de Jaenisch asked: how few queens can be placed on a chessboard so that every square either holds a queen or is attacked by one? The answer is **five**. Four are never enough: the best four queens can do is leave two squares uncovered, as on the board below. You will place five yourself in the practice.

          Make a graph whose vertices are the 64 squares, with two squares adjacent when a queen on one attacks the other. The question becomes: what is the smallest set of vertices such that every vertex is in the set or adjacent to a vertex in it? This is **domination**, studied as a graph idea by Berge (1958) and Ore (1962), who gave it its name.`,
        figures: [{board: {n: 8, queens: ['a1', 'e2', 'h5', 'b8']}, caption: 'Four queens: shaded squares are attacked, and the two squares outlined in red, c6 and d7, are not.'}]},

      {title: 'Dominating sets',
        body: r`
          A vertex **dominates** itself and its neighbors. A set $S$ of vertices is a **dominating set** of $G$ if every vertex of $G$ is dominated by some vertex of $S$: every vertex is in $S$ or adjacent to a vertex of $S$.

          The **domination number** $\gamma(G)$ is the smallest size of a dominating set, and a dominating set of that size is a **minimum dominating set**.

          Some values: $\gamma(K_n) = 1$; $\gamma(K_{1,n}) = 1$; $\gamma(K_{s,t}) = 2$ when $s, t \ge 2$; and $\gamma(P_n) = \gamma(C_n) = \lceil n/3 \rceil$, since a vertex of a path or cycle dominates at most 3 vertices. In the Petersen graph a vertex dominates 4 of the 10 vertices, so two vertices are not enough, and the three blue vertices below show $\gamma = 3$.`,
        figures: [{graph: PET, caption: r`A minimum dominating set of the Petersen graph`, alt: 'The Petersen graph with vertices a, h and i blue'}]},

      {title: 'Minimal and minimum',
        body: r`
          A dominating set $S$ is **minimal** if no proper subset of $S$ is a dominating set: removing any vertex spoils it. Every minimum dominating set is minimal, but not the other way round. In $C_6$, $\{0, 3\}$ is a minimum dominating set, while $\{0, 2, 4\}$ is minimal but has 3 vertices.

          **Theorem (Ore).** A dominating set $S$ is minimal if and only if every vertex $v$ of $S$ has at least one of these properties:

          - $v$ has no neighbor in $S$ (so only $v$ itself dominates $v$), or
          - $v$ has a **private neighbor**: a vertex outside $S$ whose only neighbor in $S$ is $v$.

          Either way, removing $v$ leaves some vertex undominated.`,
        figures: [
          {graph: hex({0: 1, 3: 1}), small: true, caption: r`Minimum: $\{0, 3\}$`, alt: 'A 6-cycle with two opposite vertices blue'},
          {graph: hex({0: 1, 2: 1, 4: 1}), small: true, caption: r`Minimal: $\{0, 2, 4\}$`, alt: 'A 6-cycle with every other vertex blue'}]},

      {title: "Ore's theorem",
        body: r`
          **Theorem (Ore, 1962).** If $G$ has no isolated vertices and $S$ is a minimal dominating set of $G$, then $V(G) - S$ is also a dominating set.

          You will put the proof in order in the practice. It has a neat consequence: $S$ and $V(G) - S$ are both dominating sets, and one of them has at most $n/2$ vertices. So

          $$\gamma(G) \le \frac{n}{2} \quad\text{for every graph of order } n \text{ with no isolated vertices.}$$`}
    ],

    exercises: [
      {id: 'dom-tap', name: 'A minimum dominating set', type: 'dominate',
        prompt: r`Tap a **minimum** dominating set of this graph.`,
        graph: HUB, alt: 'Nine vertices in three rows: a, b, c, d on top; e, h, f in the middle; g and i at the bottom. Edges ab, ae, ah, bh, hc, hi, gi, cd, cf, fi: tap vertices to put them into S',
        answer: ['a', 'c', 'g'],
        hints: ['Look at the vertices of degree 1: $e$, $d$ and $g$. Each needs itself or its only neighbor in $S$.', 'A set with $h$ in it needs 4 vertices. Try leaving $h$ out.'],
        explain: r`$\gamma(G) = 3$: for example $\{a, c, g\}$, $\{a, c, i\}$ or $\{a, d, i\}$. The vertex $h$ has the largest degree, yet no minimum dominating set contains it: $e$, $d$ and $g$ need three different vertices, and $h$ is not adjacent to any of them. Starting with the vertex of largest degree is a natural first guess, but it does not always give the smallest set.`},

      {id: 'gamma-values', name: 'Domination numbers', type: 'multi',
        prompt: 'Which of these are correct?',
        options: [r`$\gamma(P_7) = 3$`, r`$\gamma(C_9) = 3$`, r`$\gamma(K_{3,4}) = 2$`, r`$\gamma(\text{Petersen graph}) = 3$`, r`$\gamma(Q_3) = 2$`, r`$\gamma(K_{1,6}) = 6$`],
        answer: [0, 1, 2, 3, 4],
        why: {5: r`The center of the star dominates every vertex, so $\gamma(K_{1,6}) = 1$. The 6 end-vertices also form a dominating set, but not a minimum one.`},
        missing: 'Another statement in the list is correct as well.',
        hints: [r`For paths and cycles, $\gamma = \lceil n/3 \rceil$.`, r`In $Q_3$, a vertex and the opposite corner dominate everything.`],
        explain: r`$\lceil 7/3 \rceil = 3$ and $\lceil 9/3 \rceil = 3$. In $K_{3,4}$ one vertex from each part dominates. The Petersen graph needs 3 (Idea 3). In $Q_3$, two opposite corners dominate: each dominates itself and its 3 neighbors. The star has $\gamma = 1$.`},

      {id: 'c10', name: 'A cycle', type: 'number',
        prompt: r`What is $\gamma(C_{10})$?`,
        answer: 4,
        wrong: {
          3: r`Each vertex of $C_{10}$ dominates only 3 vertices, so 3 vertices dominate at most 9.`,
          5: r`Every second vertex works, but you can do better: each vertex dominates 3 vertices.`,
          10: r`That is the whole vertex set. Far fewer vertices suffice.`
        },
        hints: ['How many vertices of the cycle does one vertex dominate?'],
        explain: r`A vertex of a cycle dominates 3 vertices, so at least $\lceil 10/3 \rceil = 4$ are needed, and 4 suffice: with the vertices numbered 0 to 9, take $\{0, 3, 6, 8\}$.`},

      {id: 'minimal', name: 'Minimal but not minimum', type: 'dominate',
        prompt: r`$\gamma(P_6) = 2$. Tap a dominating set of $P_6$ that is **minimal** but **not minimum**.`,
        graph: P6, alt: 'The path 1, 2, 3, 4, 5, 6: tap vertices to put them into S',
        answer: ['1', '3', '5'],
        check(S, g, A) {
          const und = A.undominated(g, S);
          if (und.length) return `Vertex ${und[0]} is not dominated, so $S$ is not a dominating set yet.`;
          if (S.length <= A.gamma(g)) return `This is a minimum dominating set: it has only ${S.length} vertices. Find a minimal one that is larger.`;
          const spare = S.find(v => !A.undominated(g, S.filter(x => x !== v)).length);
          if (spare) return `$S$ dominates, but it is not minimal: removing vertex ${spare} still leaves a dominating set.`;
          return true;
        },
        hints: ['Each vertex of a minimal dominating set must be needed: removing it leaves some vertex undominated.', 'Try three vertices with gaps between them.'],
        explain: r`For example $\{1, 3, 5\}$ or $\{1, 4, 6\}$: removing any one of the three leaves a vertex undominated, so the set is minimal, but $\{2, 5\}$ shows that 2 vertices suffice. Minimal and minimum are different notions.`},

      {id: 'queens5', name: 'Queens on a small board', type: 'board', n: 5, queens: 3,
        prompt: r`Place **3 queens** on the $5 \times 5$ board so that every square holds a queen or is attacked by one.`,
        answer: ['c3', 'a1', 'e5'],
        hints: ['A queen in the center attacks 16 of the 24 other squares.', 'Put one queen in the center. Which squares are left?'],
        explain: r`For example, queens on c3, a1 and e5: the center and two opposite corners. The queen on c3 leaves only the eight squares a knight's move away, and the corner queens pick those up. There are 186 ways to do it with 3 queens and none with 2.`},

      {id: 'queens8', follows: true, name: 'Five queens', type: 'board', n: 8, queens: 5,
        prompt: r`Now the real thing: place **5 queens** on the $8 \times 8$ board so that every square holds a queen or is attacked by one.`,
        answer: ['a1', 'c3', 'd4', 'e5', 'g7'],
        hints: ['Queens near the center attack the most squares. Keep them off the same lines, so that they do not waste attacks on one another.', 'Watch the squares with red outlines: they are the ones still uncovered. Move one queen at a time.'],
        explain: r`There are 4860 ways to choose 5 squares that work, and none with 4, so the queens graph of the chessboard has domination number 5. One elegant solution puts all five on the long diagonal: a1, c3, d4, e5, g7.`},

      {id: 'ore-proof', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order to prove the theorem. Two steps do not belong.',
        claim: r`**Theorem (Ore).** If $G$ has no isolated vertices and $S$ is a minimal dominating set of $G$, then $V(G) - S$ is a dominating set.`,
        steps: [
          {id: 's3', text: r`If $w = v$, then $v$ has no neighbor in $S$. Since $v$ is not isolated, it has a neighbor, and that neighbor is in $V(G) - S$.`},
          {id: 'x1', text: r`Since $S$ is minimal, $S$ is a minimum dominating set.`},
          {id: 's1', text: r`Vertices of $V(G) - S$ dominate themselves, so it is enough to show that every vertex $v$ of $S$ has a neighbor in $V(G) - S$.`},
          {id: 's5', text: r`In both cases $v$ has a neighbor in $V(G) - S$, so $V(G) - S$ is a dominating set.`},
          {id: 's2', text: r`Let $v \in S$. Since $S$ is minimal, $S - \{v\}$ is not a dominating set: some vertex $w$ is not dominated by $S - \{v\}$.`},
          {id: 'x2', text: r`Every vertex of $S$ has a neighbor in $S$.`},
          {id: 's4', text: r`If $w \ne v$, then $w$ is dominated by $S$ but not by $S - \{v\}$, so $w \notin S$ and $w$ is adjacent to $v$.`}
        ],
        answers: [['s1', 's2', 's3', 's4', 's5'], ['s1', 's2', 's4', 's3', 's5']],
        why: {
          x1: 'Minimal does not mean minimum (you found a minimal dominating set of P6 that is not minimum).',
          x2: r`False: in $C_6$ the minimal dominating set $\{0, 2, 4\}$ has no edges at all.`
        },
        orderMsg: 'All the right steps are there, but not in a valid order. Reduce to vertices of S, use minimality to get w, then split into the cases w = v and w ≠ v.',
        hints: [r`Take $v \in S$ and use minimality: what goes wrong when $v$ is removed from $S$?`],
        explain: r`Removing $v$ from the minimal set $S$ leaves some vertex $w$ undominated. Either $w = v$, and then $v$'s neighbors (it has some) are all outside $S$, or $w$ is a neighbor of $v$ outside $S$. Either way $v$ has a neighbor in $V(G) - S$.`},

      {id: 'flaw-minimal', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** Every minimal dominating set is a minimum dominating set.`,
        options: [
          r`Let $S$ be a minimal dominating set, and suppose $|S| > \gamma(G)$.`,
          r`Then $S$ has more vertices than a minimum dominating set.`,
          r`So some vertex can be removed from $S$, and what is left is still a dominating set.`,
          r`This contradicts the minimality of $S$. Hence $|S| = \gamma(G)$.`
        ],
        answer: 2,
        why: {
          0: 'This sets up a proof by contradiction correctly.',
          1: r`This only restates $|S| > \gamma(G)$.`,
          3: 'This would follow from the line before. Look earlier.'
        },
        hints: ['Does having more vertices than a minimum dominating set mean that some vertex is not needed?'],
        explain: r`A smaller dominating set exists somewhere, but it need not be a subset of $S$. Having many vertices says nothing about whether each one is needed. In $P_6$, $\{1, 3, 5\}$ is minimal with 3 vertices, while $\{2, 5\}$ has 2.`}
    ]
  });
}

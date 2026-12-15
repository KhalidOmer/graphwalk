/* Lesson 8.5 Excursion: The Petersen Graph (Chartrand & Zhang, Section 8.5). Optional.
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const ring = (ids, rad = 0.5, start = -90) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    return {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
  });
  const PETE = ['ab', 'bc', 'cd', 'de', 'ae', 'af', 'bg', 'ch', 'di', 'ej', 'fh', 'hj', 'gj', 'gi', 'fi'];
  // The usual drawing, with letters.
  const PET = {square: true, ratio: 0.9, vertices: ring(['a', 'b', 'c', 'd', 'e'], 0.5).concat(ring(['f', 'g', 'h', 'i', 'j'], 0.25)), edges: PETE};
  // The same drawing labelled by 2-element subsets of {1,...,5}: adjacent exactly when disjoint.
  const KN = {a: '12', b: '34', c: '15', d: '23', e: '45', f: '35', g: '25', h: '24', i: '14', j: '13'};
  const PETK = {square: true, ratio: 0.9, vertices: PET.vertices.map(v => ({...v, label: KN[v.id]})), edges: PETE};
  // Another drawing: 12 in the middle, the other nine vertices on a 9-cycle.
  const NINE = ['34', '15', '24', '35', '14', '23', '45', '13', '25'];
  const PAIRS = ['12'].concat(NINE);
  const kEdges = [];
  for (let i = 0; i < PAIRS.length; i++) for (let j = i + 1; j < PAIRS.length; j++) if (![...PAIRS[i]].some(c => PAIRS[j].includes(c))) kEdges.push([PAIRS[i], PAIRS[j]]);
  const CYC9 = {square: true, ratio: 0.9, vertices: [{id: '12', x: 0.5, y: 0.5}].concat(ring(NINE, 0.5)), edges: kEdges,
    highlight: NINE.map((x, i) => [x, NINE[(i + 1) % 9]])};
  // Exercise 3: the usual drawing with j removed.
  const PMJ = {square: true, ratio: 0.9, vertices: PET.vertices.filter(v => v.id !== 'j'), edges: PETE.filter(e => !e.includes('j'))};

  GW.addLesson({
    id: '8-5',
    sec: '8.5',
    title: 'Excursion: The Petersen Graph',

    ideas: [
      {title: 'One graph, many descriptions',
        body: r`
          The Petersen graph has appeared all through this course. It has several equivalent descriptions:

          - the usual drawing: a 5-cycle, a five-pointed star inside it, and five spokes;
          - the **Kneser graph** $K(5, 2)$: the vertices are the ten 2-element subsets of $\{1, 2, 3, 4, 5\}$, and two are adjacent when they are **disjoint** (as in the figure);
          - the complement of the line graph of $K_5$ (the same thing in other words: an edge of $K_5$ is a pair of vertices).

          It was drawn by Kempe in 1886, and Julius Petersen used it in 1898 as an example of a bridgeless cubic graph whose edges cannot be split into three perfect matchings.`,
        figures: [{graph: PETK, caption: r`Each vertex is a pair; adjacent pairs are disjoint`, alt: 'The Petersen graph with its vertices labelled 12, 34, 15, 23, 45 on the outer cycle and 35, 25, 24, 14, 13 on the inner star'}]},

      {title: 'What we know about it',
        body: r`
          From earlier units: it is 3-regular with 10 vertices and 15 edges; its girth is 5 and its diameter 2; it has 120 automorphisms (every permutation of $\{1, \dots, 5\}$ gives one); $\gamma = 3$, $\chi = 3$ and $\chi' = 4$; it is not planar; and it is not Hamiltonian.

          One more property: although it has no Hamiltonian cycle, **removing any one vertex leaves a Hamiltonian graph**. Graphs with this property are called **hypohamiltonian**, and the Petersen graph is the smallest one. In the drawing below, the vertex $12$ sits in the middle and the other nine lie on a 9-cycle (thick), so $P - 12$ is Hamiltonian; by symmetry the same holds for every vertex.`,
        figures: [{graph: {...CYC9, highlight: []}, walker: {at: NINE[0], path: NINE.slice(1).concat(NINE[0])}, caption: r`$12$ in the middle; the other nine vertices on a 9-cycle`, alt: 'The Petersen graph drawn with vertex 12 at the center joined to 34, 35 and 45, and the other nine vertices around a thick 9-cycle with three chords'}]},

      {title: 'Why it has no Hamiltonian cycle',
        body: r`
          The non-Hamiltonian property follows from $\chi' = 4$ (10.3) in a few lines: a Hamiltonian cycle would hand us a 3-edge coloring. You will put the argument in order in the practice.

          The same idea shows more generally: **a cubic graph with a Hamiltonian cycle has $\chi' = 3$**. Cubic graphs with no bridge and $\chi' = 4$ are called **snarks**, and the Petersen graph is the smallest snark.`}
    ],

    exercises: [
      {id: 'kneser-match', name: 'Two drawings', type: 'match',
        prompt: r`The second drawing labels the vertices by pairs, with adjacent vertices disjoint. Pair the vertices of the usual drawing with the pairs so that adjacent vertices go to adjacent vertices.`,
        G: PET, H: CYC9, capG: 'The usual drawing', capH: 'The pairs drawing', altG: 'The Petersen graph, usual drawing, vertices a to j', altH: 'The Petersen graph with vertices labelled by pairs',
        answer: KN,
        hints: [r`Start with a vertex and its three neighbors: if $a \to 12$, its neighbors must go to the three pairs disjoint from 12.`, 'The labelled drawing in Idea 1 gives one answer.'],
        explain: r`One answer is the labelling of Idea 1: $a, b, c, d, e \to 12, 34, 15, 23, 45$ and $f, g, h, i, j \to 35, 25, 24, 14, 13$. There are 120 answers in all, one for each automorphism.`},

      {id: 'girth', name: 'The girth', type: 'number',
        prompt: 'What is the girth of the Petersen graph (the length of a shortest cycle)?',
        answer: 5,
        wrong: {3: 'Two adjacent pairs are disjoint; a triangle would need three pairwise disjoint pairs from {1, ..., 5}, which needs 6 elements.', 4: 'A 4-cycle would give two nonadjacent vertices with two common neighbors. In the Petersen graph two nonadjacent vertices have exactly one.', 9: 'The outer 5-cycle is a cycle.'},
        hints: ['The outer 5-cycle is a cycle. Can there be a triangle or a 4-cycle?'],
        explain: r`There is no triangle, since three pairwise disjoint pairs would need 6 elements. There is no 4-cycle either: two nonadjacent pairs, such as $12$ and $13$, share an element, and the only pair disjoint from both is $45$, so they have just one common neighbor. The outer cycle has length 5, so the girth is 5.`},

      {id: 'hypo', name: 'Remove a vertex', type: 'walk',
        prompt: r`The vertex $j$ has been removed. Trace a **Hamiltonian cycle** of what is left: visit all nine vertices and come back to the start.`,
        graph: PMJ, alt: 'The Petersen graph with vertex j removed: outer cycle a to e, inner vertices f, g, h, i: tap vertices to trace a walk',
        answer: ['a', 'b', 'g', 'i', 'f', 'h', 'c', 'd', 'e', 'a'],
        check(seq, g) {
          if (seq.length < 10) return `Your walk visits ${new Set(seq).size} different vertices so far. A Hamiltonian cycle visits all 9 and returns to its start.`;
          if (seq[0] !== seq[seq.length - 1]) return 'Finish where you started, so that the walk is a cycle.';
          const inner = seq.slice(0, -1);
          if (new Set(inner).size !== inner.length) return 'A cycle visits each vertex only once (apart from returning to the start).';
          if (inner.length !== 9) return 'A Hamiltonian cycle visits all 9 vertices.';
          return true;
        },
        hints: ['$e$ now has degree 2, so both of its edges $ae$ and $de$ must be on the cycle.', 'Use the outer path $d, e, a$ and find a way from $a$ back to $d$ through all the other vertices.'],
        explain: r`For example $a, b, g, i, f, h, c, d, e, a$. By symmetry, removing any other vertex also leaves a Hamiltonian graph, so the Petersen graph is hypohamiltonian.`},

      {id: 'nonham-proof', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order to prove the theorem. Two steps do not belong.',
        claim: r`**Theorem.** The Petersen graph $P$ is not Hamiltonian. (Use $\chi'(P) = 4$.)`,
        steps: [
          {id: 's3', text: r`Every vertex has degree 3 and two of its edges are on $C$, so the 5 edges not on $C$ form a perfect matching. Color them 3.`},
          {id: 'x1', text: r`$C$ has 10 edges, so $P$ is bipartite.`},
          {id: 's1', text: r`Suppose $P$ has a Hamiltonian cycle $C$.`},
          {id: 's4', text: r`This is a proper 3-edge coloring of $P$, which contradicts $\chi'(P) = 4$.`},
          {id: 'x2', text: r`Every cubic graph has a perfect matching, so $P$ is Hamiltonian.`},
          {id: 's2', text: r`$C$ has 10 edges, an even number, so its edges can be colored 1 and 2 alternately.`}
        ],
        answers: [['s1', 's2', 's3', 's4'], ['s1', 's3', 's2', 's4']],
        why: {
          x1: 'A graph with an even Hamiltonian cycle can still have odd cycles (P has 5-cycles), so it need not be bipartite.',
          x2: 'Neither part is true: not every cubic graph has a perfect matching, and a perfect matching does not give a Hamiltonian cycle.'
        },
        orderMsg: 'All the right steps are there, but not in a valid order.',
        hints: ['A cycle of even length can be colored with two colors.'],
        explain: r`A Hamiltonian cycle of a cubic graph of even order gives a 3-edge coloring: two colors alternate around the cycle, and the remaining edges form a perfect matching. Since $\chi'(P) = 4$, there is no such cycle.`},

      {id: 'props', name: 'True or false?', type: 'multi',
        prompt: 'Which of these are true of the Petersen graph?',
        options: [
          'Its girth is 5.',
          'Its diameter is 2.',
          'It has a Hamiltonian cycle.',
          'Removing any one vertex leaves a Hamiltonian graph.',
          'It is planar.',
          'It has a perfect matching.'
        ],
        answer: [0, 1, 3, 5],
        why: {2: 'It is the standard example of a non-Hamiltonian graph (proved in the previous exercise).', 4: 'It contains a subdivision of K3,3 (9.1).'},
        missing: 'Another statement is true as well.',
        explain: r`Girth 5, diameter 2, hypohamiltonian, not planar, and it has perfect matchings (the five spokes are one), though no 1-factorization.`},

      {id: 'flaw-snark', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** The edges of the Petersen graph can be colored with 3 colors.`,
        options: [
          'The Petersen graph is cubic and has no bridge.',
          "By Petersen's theorem (8.1), it has a perfect matching M.",
          'Removing M leaves a 2-regular graph, which is a union of cycles.',
          'Color M with color 3, and color each of those cycles alternately with colors 1 and 2.',
          'This gives a proper 3-edge coloring.'
        ],
        answer: 3,
        why: {
          0: 'This is true.',
          1: "This is true: every bridgeless cubic graph has a perfect matching.",
          2: 'This is true: every vertex loses exactly one edge.',
          4: 'This would follow from the line before. Look earlier.'
        },
        hints: ['How long are the cycles that are left after removing a perfect matching? Try the spokes.'],
        explain: r`A cycle can be colored alternately only if it has even length. Removing the five spokes leaves the outer 5-cycle and the inner 5-cycle (the star), both odd; in fact every perfect matching of the Petersen graph leaves two 5-cycles. So the argument breaks down, and indeed $\chi' = 4$.`}
    ]
  });
}

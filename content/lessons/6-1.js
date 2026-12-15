/* Lesson 6.1 Eulerian Graphs (Chartrand & Zhang, Section 6.1).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const ring = (ids, rad = 0.5, start = -90) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    return {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
  });
  const dot = (id, x, y) => ({id, x, y, label: ''});

  // Idea 2: Koenigsberg as a multigraph: A north bank, B south bank, C the island, D the east.
  const KONIG = {multi: true, showDeg: true, ratio: 0.55, vertices: [{id: 'A', x: 0.45, y: 0}, {id: 'B', x: 0.45, y: 1}, {id: 'C', x: 0.12, y: 0.5}, {id: 'D', x: 0.95, y: 0.5}],
    edges: [['A', 'C'], ['A', 'C'], ['B', 'C'], ['B', 'C'], ['A', 'D'], ['B', 'D'], ['C', 'D']]};

  // Exercise 1: K5. Exercise 2: the open envelope (house of Nikolaus).
  const K5 = {square: true, ratio: 0.8, vertices: ring(['a', 'b', 'c', 'd', 'e']), edges: []};
  ['a', 'b', 'c', 'd', 'e'].forEach((x, i, v) => v.slice(i + 1).forEach(y => K5.edges.push([x, y])));
  const ENV = {square: true, ratio: 0.85, vertices: [{id: 't', x: 0.5, y: 0}, {id: 'r', x: 0.1, y: 0.38}, {id: 's', x: 0.9, y: 0.38}, {id: 'p', x: 0.1, y: 1}, {id: 'q', x: 0.9, y: 1}],
    edges: ['pq', 'pr', 'qs', 'rs', 'rt', 'st', 'ps', 'qr']};

  // Small figures for idea 3.
  const C6 = {square: true, ratio: 1, vertices: ring(['1', '2', '3', '4', '5', '6']).map(v => ({...v, label: ''})), edges: [['1', '2'], ['2', '3'], ['3', '4'], ['4', '5'], ['5', '6'], ['1', '6']]};
  const P4 = {square: true, ratio: 1, vertices: [dot('1', 0, 0.5), dot('2', 1 / 3, 0.5), dot('3', 2 / 3, 0.5), dot('4', 1, 0.5)], edges: ['12', '23', '34']};
  const K4 = {square: true, ratio: 1, vertices: [dot('1', 0.5, 0), dot('2', 1, 0.5), dot('3', 0.5, 1), dot('4', 0, 0.5)], edges: ['12', '13', '14', '23', '24', '34']};

  // Euler checks used by the exercises: seq is the walk, g = {V, E}.
  const usedEdges = seq => seq.slice(1).map((x, i) => GW.ekey(seq[i], x));
  const eulerMsg = (seq, g, closed) => {
    const used = usedEdges(seq), seen = new Set();
    for (const k of used) { if (seen.has(k)) return `Your walk uses the edge $${k.split('|').join('')}$ twice. A trail uses each edge at most once.`; seen.add(k); }
    if (seen.size < g.E.length) return `Your trail uses ${seen.size} of the ${g.E.length} edges. It must use every edge.`;
    if (closed && seq[0] !== seq[seq.length - 1]) return 'Your trail uses every edge, but it does not end where it started, so it is not a circuit.';
    return true;
  };

  // Idea 1: two blocks of streets that meet at the post office p.
  const ROUND = {ratio: 0.5, vertices: [{id: 'p', x: 0.5, y: 0.5, label: '', who: 'Post office'}, dot('a', 0.1, 0.04), dot('b', 0.1, 0.96), dot('c', 0.9, 0.04), dot('d', 0.9, 0.96)],
    edges: ['pa', 'ab', 'pb', 'pc', 'cd', 'pd']};

  GW.addLesson({
    id: '6-1',
    sec: '6.1',
    title: 'Eulerian Graphs',

    ideas: [
      {title: "The letter carrier's round",
        body: r`
          A letter carrier has letters for every street in this small town. The round starts at the post office and has to end there too. Nobody likes to walk along the same street twice. Is there a round that uses every street exactly once?`,
        figures: [{graph: ROUND, walker: {at: 'p', path: ['a', 'b', 'p', 'c', 'd', 'p']}, alt: 'The post office in the middle, with a triangle of streets on the left and another on the right. The walker goes around the left triangle, then around the right one, and is back at the post office.'}],
        after: r`
          Here there is one: the walker uses all six streets, each exactly once, and ends where it started.

          In some towns it cannot be done, however clever the route is. The most famous of them is on the next card.`},

      {title: 'The bridges of Königsberg',
        body: r`
          In the 18th century the city of Königsberg had four land masses, joined by seven bridges. Could a walk cross every bridge exactly once and return to its start? In 1736 Euler showed that it could not.

          As a multigraph, each land mass is a vertex and each bridge is an edge. Every time a walk passes through a land mass, it arrives on one bridge and leaves on another, so it uses the bridges there in pairs. A closed walk crossing every bridge once would need an even number of bridges at every land mass. Here all four degrees are odd.`,
        figures: [{graph: KONIG, walker: {at: 'A', path: ['C', 'A', 'D', 'B', 'C', 'B'], stuck: true}, caption: 'Königsberg: degrees 3, 3, 5, 3', alt: 'A multigraph on A, B, C, D with seven edges; C is joined twice to A and twice to B. The walker crosses six of the bridges and gets stuck at B.'}],
        after: r`The walker gives it a try. After six bridges it stands at $B$, where every bridge is already used, and the bridge $CD$ is still left.`},

      {title: 'Eulerian circuits and trails',
        body: r`
          A circuit of a connected graph $G$ that contains every edge of $G$ is an **Eulerian circuit**, and $G$ is **Eulerian** if it has one. An open trail that contains every edge of $G$ is an **Eulerian trail**.

          Every cycle is Eulerian. A path has an Eulerian trail (itself) but no Eulerian circuit. $K_4$ has neither.`,
        figures: [
          {graph: C6, caption: r`$C_6$: Eulerian`, small: true, alt: 'Six-cycle'},
          {graph: P4, caption: r`$P_4$: Eulerian trail`, small: true, alt: 'Path of order 4'},
          {graph: K4, caption: r`$K_4$: neither`, small: true, alt: 'Complete graph of order 4'}
        ]},

      {title: "Euler's theorem",
        body: r`
          **Theorem 6.1.** A nontrivial connected graph $G$ is Eulerian if and only if every vertex of $G$ has even degree.

          One direction is Euler's observation about pairs of edges; you will put it in order in the practice. For the other, take a trail $T$ of greatest length in $G$. Because every degree is even, $T$ cannot get stuck anywhere except at its start, so $T$ is a circuit. If $T$ missed an edge, connectedness would give a missed edge at a vertex of $T$; starting there, going once round $T$ and then along that edge would give a longer trail.`},

      {title: 'Eulerian trails',
        body: r`
          **Corollary 6.2.** A connected graph $G$ has an Eulerian trail if and only if exactly two vertices of $G$ have odd degree. Every Eulerian trail of $G$ starts at one of these vertices and ends at the other.

          The idea: if $u$ and $v$ are the two odd vertices, add a new vertex joined to both. Now every degree is even, and an Eulerian circuit of the new graph, with the new vertex deleted, is an Eulerian trail from $u$ to $v$.`}
    ],

    exercises: [
      {id: 'k5-circuit', name: 'An Eulerian circuit', type: 'walk', trail: true,
        prompt: r`Every vertex of $K_5$ has degree 4, so $K_5$ is Eulerian. Trace an Eulerian circuit: use every edge exactly once and finish where you started.`,
        graph: K5, alt: 'K5 drawn as a pentagon with a pentagram inside: tap vertices to trace the circuit',
        answer: ['a', 'b', 'c', 'd', 'e', 'a', 'c', 'e', 'b', 'd', 'a'],
        check: (seq, g) => eulerMsg(seq, g, true),
        hints: ['Go once round the pentagon, then once round the star.', 'From $a$: $a, b, c, d, e, a$, then continue along the diagonals.'],
        explain: r`For example $a, b, c, d, e, a, c, e, b, d, a$: first the pentagon, then the pentagram. Any order works as long as you never use an edge twice; by Theorem 6.1 you can never get stuck before you are back at the start with edges unused.`},

      {id: 'envelope', name: 'In one stroke', type: 'walk', trail: true,
        prompt: r`Draw this "open envelope" in one stroke: trace an Eulerian trail, using every edge exactly once.`,
        graph: ENV, alt: 'A house shape p, q, s, t, r with both diagonals of the square: tap vertices to trace the trail',
        answer: ['p', 'q', 's', 'r', 't', 's', 'p', 'r', 'q'],
        check(seq, g, A) {
          const r0 = eulerMsg(seq, g, false);
          if (r0 !== true) {
            if (/twice|uses \d+ of/.test(r0) && A.deg(g, seq[0]) % 2 === 0) return r0 + ` Also: you started at $${seq[0]}$, which has even degree. By Corollary 6.2, an Eulerian trail must start at one of the two odd vertices.`;
            return r0;
          }
          return true;
        },
        hints: ['Which two vertices have odd degree? (Corollary 6.2.)', 'Start at $p$ and finish at $q$, or the other way round.'],
        explain: r`Only $p$ and $q$ have odd degree (3), so every Eulerian trail runs from one to the other. For example $p, q, s, r, t, s, p, r, q$.`},

      {id: 'which-eulerian', name: 'Which are Eulerian?', type: 'multi',
        prompt: 'Which of these graphs are Eulerian?',
        options: [r`$K_5$`, r`$K_4$`, r`$C_6$`, r`$K_{2,4}$`, r`$K_{3,3}$`, r`The cube $Q_3$`, 'The octahedron (every vertex has degree 4)', 'The Petersen graph'],
        answer: [0, 2, 3, 6],
        why: {
          1: r`Every vertex of $K_4$ has degree 3.`,
          4: r`Every vertex of $K_{3,3}$ has degree 3.`,
          5: r`Every vertex of $Q_3$ has degree 3.`,
          7: 'Every vertex of the Petersen graph has degree 3.'
        },
        missing: 'At least one more graph in the list is connected with only even degrees.',
        hints: ['By Theorem 6.1, a connected graph is Eulerian exactly when every degree is even.', r`In $K_{2,4}$, the two vertices on one side have degree 4 and the four on the other side have degree 2.`],
        explain: r`$K_5$ (degree 4), $C_6$ (degree 2), $K_{2,4}$ (degrees 4 and 2) and the octahedron (degree 4) are connected with even degrees, so they are Eulerian. The others have vertices of degree 3.`},

      {id: 'konigsberg-bridges', name: 'Fixing Königsberg', type: 'number',
        prompt: 'What is the smallest number of new bridges Königsberg would need so that a walk could cross every bridge exactly once and return to its start? (A new bridge may join any two land masses.)',
        figures: [{graph: KONIG, caption: 'Königsberg: degrees 3, 3, 5, 3', alt: 'The Königsberg multigraph'}],
        answer: 2,
        wrong: {
          1: 'One new bridge changes only two degrees, so two land masses would still have an odd number of bridges. That gives an Eulerian trail, but not a circuit.',
          4: 'Each new bridge changes the degrees of two land masses at once.',
          3: 'Each new bridge fixes two odd degrees at once. How many odd degrees are there?'
        },
        hints: ['Every land mass needs an even number of bridges. How many have an odd number now?', 'A new bridge adds 1 to the degree at each of its two ends.'],
        explain: r`All four degrees are odd. A new bridge raises two degrees by 1, so it can make two odd degrees even. Two bridges, for example $AB$ and $CD$, make every degree even, and the multigraph stays connected, so Theorem 6.1 (which also holds for multigraphs) gives the closed walk. One bridge is not enough.`},

      {id: 'even-proof', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order to prove this direction of Theorem 6.1. Two steps do not belong.',
        claim: r`**Theorem.** If a nontrivial connected graph $G$ is Eulerian, then every vertex of $G$ has even degree.`,
        steps: [
          {id: 's3', text: r`The first edge of $C$ leaves $u$ and the last edge arrives at $u$; these two edges at $u$ also form a pair.`},
          {id: 'x1', text: r`Every vertex of a circuit has degree 2, so every vertex of $G$ has degree 2.`},
          {id: 's1', text: r`Let $C$ be an Eulerian circuit of $G$ that begins and ends at the vertex $u$.`},
          {id: 's4', text: r`Since $C$ uses every edge of $G$ exactly once, the edges at each vertex are split into such pairs, so every vertex has even degree.`},
          {id: 'x2', text: r`$G$ is connected, so every vertex has degree at least 2.`},
          {id: 's2', text: r`Whenever $C$ passes through a vertex in the middle of the circuit, it arrives along one edge and leaves along another, so it uses two edges at that vertex.`}
        ],
        answers: [['s1', 's2', 's3', 's4'], ['s1', 's3', 's2', 's4']],
        why: {
          x1: r`A circuit may pass through a vertex several times: in $K_5$, an Eulerian circuit passes through each vertex twice, and every degree is 4.`,
          x2: r`False: a connected graph can have leaves. And degree at least 2 would not give even degree anyway.`
        },
        orderMsg: 'All the right steps are there, but not in a valid order. Choose the circuit first, pair up the edges, then conclude.',
        hints: ['Each visit to a vertex uses two edges at it. Treat the start vertex separately.'],
        explain: r`Every visit to a vertex in the middle of the circuit uses an edge in and an edge out, and the first and last edges pair up at the start. Since each edge is used exactly once, every degree is a sum of 2s.`},

      {id: 'flaw-even', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** If every vertex of a graph $G$ with at least one edge has even degree, then $G$ has a circuit containing every edge.`,
        options: [
          r`Let every vertex of $G$ have even degree.`,
          r`Every component of $G$ that has an edge is a nontrivial connected graph whose degrees are all even.`,
          r`By Theorem 6.1, each such component has an Eulerian circuit.`,
          r`Joining these circuits together gives one circuit containing every edge of $G$.`,
          r`So $G$ has a circuit containing every edge.`
        ],
        answer: 3,
        why: {
          0: 'This only sets up notation.',
          1: 'Degrees in a component are the same as in $G$.',
          2: 'This is Theorem 6.1 applied to each component.',
          4: 'This would follow from the line before. Look earlier.'
        },
        hints: ['Test the claim on two disjoint triangles.'],
        explain: r`Circuits in different components cannot be joined: there is no edge to travel from one to the other. Two disjoint triangles have only even degrees, but no single circuit contains all six edges. Theorem 6.1 needs $G$ to be connected.`},

      {id: 'build-trail', name: 'A trail but no circuit', type: 'build',
        prompt: r`Build a connected graph on these six vertices that has an Eulerian **trail** but no Eulerian **circuit**.`,
        graph: {square: true, ratio: 0.85, showDeg: true, vertices: ring(['a', 'b', 'c', 'd', 'e', 'f']), edges: []},
        alt: 'Six vertices a to f with degree labels: tap two vertices to join them',
        answer: [['a', 'b'], ['b', 'c'], ['c', 'd'], ['d', 'e'], ['e', 'f'], ['a', 'f'], ['a', 'd']],
        check(g, A) {
          if (A.components(g) > 1) return 'Your graph is not connected. All six vertices belong to the graph.';
          const odd = g.V.filter(v => A.deg(g, v) % 2 === 1);
          if (odd.length === 0) return 'Every degree is even, so by Theorem 6.1 your graph has an Eulerian circuit.';
          if (odd.length !== 2) return `Your graph has ${odd.length} vertices of odd degree. By Corollary 6.2, an Eulerian trail needs exactly two.`;
          return true;
        },
        hints: ['By Corollary 6.2, you need exactly two vertices of odd degree.', 'A path works; so does a 6-cycle with one chord.'],
        explain: r`Any connected graph with exactly two odd vertices works, for example the path $a, b, c, d, e, f$, or the 6-cycle with the chord $ad$ (odd vertices $a$ and $d$). Its Eulerian trails run from one odd vertex to the other.`}
    ]
  });
}

/* Lesson 8.4 Excursion: Instant Insanity (Chartrand & Zhang, Section 8.4). Optional.
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  // Four cubes. Each face pair: [top, bottom], [front, back], [left, right]. Colors R, G, B, W.
  const CUBES = [
    {top: 'G', bottom: 'R', front: 'R', back: 'B', left: 'G', right: 'B'},
    {top: 'G', bottom: 'W', front: 'W', back: 'B', left: 'W', right: 'R'},
    {top: 'B', bottom: 'G', front: 'R', back: 'R', left: 'G', right: 'G'},
    {top: 'R', bottom: 'B', front: 'R', back: 'W', left: 'G', right: 'W'}
  ];
  const PAIRS = c => [[c.top, c.bottom], [c.front, c.back], [c.left, c.right]];
  // The multigraph: one edge per pair of opposite faces, labelled with its cube. Edge i belongs to cube floor(i / 3) + 1.
  const EDGES = CUBES.flatMap(PAIRS);
  const CUBE_OF = EDGES.map((_, i) => Math.floor(i / 3) + 1);
  const MULTI = {multi: true, square: true, ratio: 0.85, colors: {R: 6, G: 3, B: 1},
    vertices: [{id: 'R', x: 0.15, y: 0.15}, {id: 'B', x: 0.85, y: 0.15}, {id: 'G', x: 0.85, y: 0.85}, {id: 'W', x: 0.15, y: 0.85}],
    edges: EDGES, edgeLabels: CUBE_OF.map(String), labelT: 0.33};
  const nets = CUBES.map((c, i) => ({net: c, small: true, caption: `Cube ${i + 1}`}));
  const NAME = {R: 'red', G: 'green', B: 'blue', W: 'white'};

  // Check a pair of color classes: each class takes one edge from every cube, and every color has degree 2 in it.
  function checkFactors(cl) {
    for (const i of [1, 2]) {
      const E = cl[i] || [];
      const cubes = E.map(j => CUBE_OF[j]);
      const twice = [1, 2, 3, 4].find(c => cubes.filter(x => x === c).length > 1);
      if (twice) return `The ${i === 1 ? 'first' : 'second'} color uses two edges of cube ${twice}. Each subgraph takes exactly one edge from every cube.`;
      const miss = [1, 2, 3, 4].find(c => !cubes.includes(c));
      if (miss) return `The ${i === 1 ? 'first' : 'second'} color has no edge of cube ${miss} yet. Each subgraph takes exactly one edge from every cube.`;
      const deg = {R: 0, G: 0, B: 0, W: 0};
      E.forEach(j => { deg[EDGES[j][0]]++; deg[EDGES[j][1]]++; });
      const bad = Object.keys(deg).find(c => deg[c] !== 2);
      if (bad) return `In the ${i === 1 ? 'first' : 'second'} subgraph, ${NAME[bad]} has degree ${deg[bad]}. Every color must have degree 2 (a loop counts twice), since it shows once on each of two opposite sides.`;
    }
    return true;
  }
  GW.insanity = {CUBES, EDGES, CUBE_OF, checkFactors};

  GW.addLesson({
    id: '8-4',
    sec: '8.4',
    title: 'Excursion: Instant Insanity',

    ideas: [
      {title: 'Four cubes',
        body: r`
          Each face of four cubes is painted red, green, blue or white. Stack the cubes in a tower so that **each of the four long sides of the tower shows all four colors**. That is the puzzle.

          It is old: a version was patented as the *Katzenjammer* puzzle in 1900, and Parker Brothers sold it as **Instant Insanity** from 1967, more than 12 million copies. Each cube can sit in 24 positions, so trial and error is slow. Graph theory gives a quick way through.

          Below are four cubes drawn as nets: fold the cross so that the middle square is the front. Then the top and bottom squares are opposite, the left and right squares are opposite, and the front is opposite the square at the far right of the row.`,
        figures: nets},

      {title: 'The multigraph of opposite faces',
        body: r`
          Only **opposite pairs** of faces matter: a cube's front and back are always opposite, and so are its left and right.

          Build a multigraph with a vertex for each color. For each cube, draw three edges, one for each pair of opposite faces, joining their two colors, and label the edges with the cube's number. A pair of faces with the same color gives a loop. The four cubes give 12 edges.`,
        figures: [{graph: MULTI, caption: 'The multigraph of the four cubes (labels are cube numbers)', alt: 'A multigraph on the colors R, B, G, W with 12 edges labelled 1 to 4, including a loop at R and a loop at G'}]},

      {title: 'Two subgraphs make a solution',
        body: r`
          Suppose the tower is solved. Look at the front and back sides only. Each cube contributes one front–back pair, which is one of its edges. These four edges form a subgraph $H_1$ that

          - uses exactly one edge from each cube, and
          - gives every color degree 2 (a loop counts twice), since each color appears once on the front and once on the back.

          The left and right sides give a second such subgraph $H_2$, with no edge in common with $H_1$ (a cube's front–back pair is not its left–right pair).

          Conversely, two such subgraphs give a solution: in $H_1$ and in $H_2$, every vertex has degree 2, so each is a union of cycles (loops and pairs of parallel edges count as cycles). Walk around each cycle and put each edge's first color on the front (for $H_1$) or the left (for $H_2$) and its second color on the back or the right. Each cube can then be turned so that its two chosen pairs face those directions.`}
    ],

    exercises: [
      {id: 'opposite', name: 'Opposite faces', type: 'choice',
        prompt: 'Which colors are on opposite faces of cube 1?',
        figures: [{net: CUBES[0], small: true, caption: 'Cube 1'}],
        options: [
          'green and red, red and blue, green and blue',
          'green and red twice, blue and blue',
          'green and green, red and red, blue and blue',
          'green and blue twice, red and red'
        ],
        answer: 0,
        why: {
          1: 'You paired squares that are next to each other in the net. Folded up, the front (red) is opposite the square at the end of the row (blue).',
          2: 'Faces of the same color need not be opposite. Fold the net: top with bottom, left with right, front with the end of the row.',
          3: 'Fold the net: the top (green) is opposite the bottom (red).'
        },
        hints: ['Top is opposite bottom; left is opposite right; the middle square is opposite the last square of the row.'],
        explain: r`Top and bottom: green and red. Front and back: red and blue. Left and right: green and blue. These are the three edges of cube 1 in the multigraph.`},

      {id: 'edges', name: 'Counting edges', type: 'number',
        prompt: 'How many edges does the multigraph of four cubes have, loops included?',
        answer: 12,
        wrong: {24: 'Each edge stands for a pair of faces, not a single face.', 6: 'Each cube gives three pairs of opposite faces.', 16: 'Each cube has three pairs of opposite faces, not four.'},
        hints: ['How many pairs of opposite faces does one cube have?'],
        explain: r`Each cube has 3 pairs of opposite faces, so 4 cubes give $4 \cdot 3 = 12$ edges.`},

      {id: 'degree-two', name: 'Choose the reason', type: 'choice',
        prompt: r`In a solved tower, why does every color have degree 2 in the front–back subgraph $H_1$?`,
        options: [
          r`Every color shows exactly once on the front and once on the back, and each edge of $H_1$ joins the front and back colors of one cube; so each color is an end of edges of $H_1$ exactly twice.`,
          r`Every color appears on every cube.`,
          r`Each cube has three pairs of opposite faces.`,
          r`Every vertex of the multigraph has the same degree.`
        ],
        answer: 0,
        why: {
          1: 'False: here white does not appear on cubes 1 and 3.',
          2: 'True, but it is about the whole multigraph, not about H1.',
          3: 'False: red and green have degree 7 here, blue and white degree 5.'
        },
        explain: r`The front side shows each color once and so does the back, so each color occurs twice among the 8 front and back faces. A loop (a cube with the same color in front and behind) accounts for both occurrences at once, which is why it counts 2.`},

      {id: 'solve', name: 'Solve the puzzle', type: 'factors', colors: 2, names: ['green (front and back)', 'amber (left and right)'],
        prompt: r`Paint two subgraphs of the multigraph: four edges in each color, one edge from each cube, every color of degree 2 in each. The cube numbers are on the edges.`,
        figures: nets,
        graph: MULTI, alt: 'The multigraph of the four cubes: tap an edge to paint it',
        answer: [[1, 3, 6, 10], [2, 4, 7, 11]],
        check: cl => checkFactors(cl),
        hints: ['Start with the loops: a loop gives its color degree 2 by itself. Can one of the loops be in a subgraph?', 'One subgraph is the 4-cycle R, B, G, W using cubes 1, 3, 2, 4 in that order around the cycle.'],
        explain: r`The only solution: $H_1$ is the 4-cycle red–blue (cube 1), blue–green (cube 3), green–white (cube 2), white–red (cube 4); $H_2$ is the loop at red (cube 3) together with the triangle green–blue (cube 1), blue–white (cube 2), white–green (cube 4). Put $H_1$ on the front and back and $H_2$ on the left and right, and the tower is solved.`},

      {id: 'true-false', name: 'True or false?', type: 'multi',
        prompt: 'Which statements about this method are true (for any four cubes)?',
        options: [
          'If some color has total degree less than 4 in the multigraph, the puzzle has no solution.',
          'The two subgraphs may share an edge.',
          'Each of the two subgraphs has exactly 4 edges.',
          'A loop can belong to one of the subgraphs.',
          'Every set of four cubes has exactly one solution.'
        ],
        answer: [0, 2, 3],
        why: {
          1: "A pair of opposite faces of a cube cannot face both front–back and left–right.",
          4: 'Some sets have several solutions and some have none.'
        },
        missing: 'Another statement is true as well.',
        explain: r`Each color needs degree 2 in each of two subgraphs with no common edge, so it needs total degree at least 4. A loop is a cube with the same color on two opposite faces, and it can be used: that color then shows on both of those sides.`}
    ]
  });
}

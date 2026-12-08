/* Lesson 3.4 Excursion: Reconstruction and Solvability (Chartrand & Zhang, Section 3.4). Optional.
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const at = list => list.map(([id, x, y]) => ({id, x, y, label: ''}));
  const ed = s => s.split(' ').map(e => [e[0], e[1]]);
  const ring = (ids, rad = 0.5, start = -90) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    return {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
  });
  const card = (vertices, edges) => ({square: true, ratio: 0.8, dots: true, vertices: at(vertices), edges: ed(edges)});

  // Idea 1: the paw (a triangle abc with d hanging from c) and its four cards.
  const PAW = {ratio: 0.5, vertices: [{id: 'a', x: 0, y: 0}, {id: 'b', x: 0, y: 1}, {id: 'c', x: 0.45, y: 0.5}, {id: 'd', x: 1, y: 0.5}], edges: ed('ab bc ac cd')};
  const PAWDECK = [
    {graph: card([['b', 0, 0.8], ['c', 0.5, 0.2], ['d', 1, 0.8]], 'bc cd'), cap: r`$G - a$`},
    {graph: card([['a', 0, 0.8], ['c', 0.5, 0.2], ['d', 1, 0.8]], 'ac cd'), cap: r`$G - b$`},
    {graph: card([['a', 0, 0.2], ['b', 0, 0.8], ['d', 1, 0.5]], 'ab'), cap: r`$G - c$`},
    {graph: card([['a', 0.5, 0.1], ['b', 0, 0.9], ['c', 1, 0.9]], 'ab bc ac'), cap: r`$G - d$`}
  ];

  // Exercises 1 to 3: the deck of the house (a square with a roof), cards in a mixed order.
  const HOUSE = {V: ['a', 'b', 'c', 'd', 'e'], E: ['a|b', 'a|c', 'b|c', 'b|d', 'c|e', 'd|e']};
  const DECK = [
    card([['1', 0, 0.85], ['2', 0.33, 0.15], ['3', 0.67, 0.85], ['4', 1, 0.15]], '12 23 34'),          // G - c: a path (3 edges)
    card([['1', 0.1, 0.1], ['2', 0.9, 0.1], ['3', 0.9, 0.9], ['4', 0.1, 0.9]], '12 23 34 41'),         // G - a: C4
    card([['1', 0.5, 0.05], ['2', 0.1, 0.55], ['3', 0.9, 0.55], ['4', 0.1, 1]], '12 13 23 24'),        // G - e: triangle with a pendant
    card([['1', 0, 0.15], ['2', 0.33, 0.85], ['3', 0.67, 0.15], ['4', 1, 0.85]], '12 23 34'),          // G - b: a path (3 edges)
    card([['1', 0.5, 0.05], ['2', 0.1, 0.55], ['3', 0.9, 0.55], ['4', 0.9, 1]], '12 13 23 34')         // G - d: triangle with a pendant
  ];
  const deckFigs = DECK.map((g, i) => ({graph: g, small: true, caption: `Card ${i + 1}`, alt: `Card ${i + 1} of the deck`}));
  const FIVE = {square: true, ratio: 0.8, vertices: ring(['1', '2', '3', '4', '5']), edges: []};
  const deckOf = s => s.map(g => ({V: g.vertices.map(v => v.id), E: g.edges.map(GW.edgeKey)}));

  GW.addLesson({
    id: '3-4',
    sec: '3.4',
    title: 'Excursion: Reconstruction and Solvability',

    ideas: [
      {title: 'Cards and decks',
        body: r`
          Delete one vertex $v$ from a graph $G$ (and its edges). The result $G - v$ is a **card**, drawn without labels. The $n$ cards of $G$, one for each vertex, form its **deck**. Below are the paw and its deck of four cards.

          **The Reconstruction Conjecture (Kelly and Ulam).** Every graph of order at least 3 is determined, up to isomorphism, by its deck.

          The order must be at least 3: $K_2$ and $\overline{K_2}$ both have the deck "two copies of $K_1$". The conjecture was posed in the 1940s and is still open. A computer search by McKay (2022) confirmed it for every graph with at most 13 vertices.`,
        figures: [{graph: PAW, small: true, caption: 'The paw $G$', alt: 'The paw: a triangle a, b, c with d hanging from c'}].concat(PAWDECK.map(c => ({graph: c.graph, small: true, caption: c.cap, alt: 'A card of the paw'})))},

      {title: 'What a deck tells you',
        body: r`
          Even without labels, a deck gives away a lot.

          - **Order.** $n$ is the number of cards.
          - **Size.** Each edge $uw$ appears on every card except $G - u$ and $G - w$, so on exactly $n - 2$ cards. Hence $m = \dfrac{\text{sum of the card sizes}}{n - 2}$. For the paw: $(2 + 2 + 1 + 3)/2 = 4$.
          - **Degrees.** The card $G - v$ has $m - \deg v$ edges, so $\deg v = m - (\text{size of } G - v)$. For the paw: $2, 2, 3, 1$.

          Kelly also showed that the deck tells whether $G$ is connected (for $n \ge 3$, exactly when at least two cards are connected), and that regular graphs, disconnected graphs and trees (Kelly, 1957) can be reconstructed from their decks.`},

      {title: 'Which collections are decks?',
        body: r`
          Turn the question around: given $n$ graphs of order $n - 1$, is there a graph whose deck they are? Not always. The card sizes must add up to a multiple of $n - 2$; the degrees $m - (\text{card size})$ must form the degree sequence of some graph; and each card must fit with the others. A collection that fails such a test is a **fake deck**.

          For example, four cards on 3 vertices with $1, 1, 1$ and $2$ edges cannot be a deck: the sizes add up to 5, which is not a multiple of $n - 2 = 2$. Passing the tests is not enough on its own either, so deciding whether a collection is a deck can take real work.`}
    ],

    exercises: [
      {id: 'size', name: 'The size from the deck', type: 'number',
        prompt: r`These five cards are the deck of a graph $G$. What is the size of $G$?`,
        figures: deckFigs,
        answer: 6,
        wrong: {
          18: r`That is the sum of the card sizes. Each edge of $G$ appears on $n - 2$ of the cards.`,
          9: r`Each edge appears on $n - 2 = 3$ cards, not 2.`,
          4: r`Each edge misses only the two cards of its ends. Divide the sum of the sizes by $n - 2$.`
        },
        hints: ['Add up the numbers of edges on the five cards.', 'Each edge of $G$ is on every card except the two of its ends: on $5 - 2 = 3$ cards.'],
        explain: r`The cards have $3, 4, 4, 3, 4$ edges, 18 in all. Each edge of $G$ is counted on $n - 2 = 3$ cards, so $m = 18/3 = 6$.`},

      {id: 'degree', name: 'A degree from the deck', type: 'number',
        prompt: r`In the same deck, Card 2 is $G - v$ for some vertex $v$. What is $\deg v$?`,
        figures: deckFigs,
        answer: 2,
        wrong: {
          4: r`That is the size of Card 2. The degree is $m$ minus the size of the card.`,
          3: r`Card 2 has 4 edges, and $m = 6$.`
        },
        hints: [r`$G - v$ lost exactly the $\deg v$ edges at $v$.`],
        explain: r`$\deg v = m - (\text{size of } G - v) = 6 - 4 = 2$. In the same way the five cards give the degrees $3, 2, 2, 3, 2$.`},

      {id: 'rebuild', name: 'Rebuild the graph', type: 'build',
        prompt: r`Rebuild $G$: draw a graph on these five vertices whose deck is the deck above.`,
        figures: deckFigs,
        graph: FIVE, alt: 'Five vertices numbered 1 to 5 on a pentagon: tap two vertices to join them',
        answer: [['1', '2'], ['1', '5'], ['2', '5'], ['2', '3'], ['5', '4'], ['3', '4']],
        check(g, A) {
          if (g.E.length !== 6) return `Your graph has ${g.E.length} edge${g.E.length === 1 ? '' : 's'}, but the deck says $m = 6$.`;
          const deg = g.V.map(v => A.deg(g, v)).sort().join(', ');
          if (deg !== '2, 2, 2, 3, 3') return `Your degrees are ${deg}, but the deck gives $2, 2, 2, 3, 3$.`;
          if (!A.sameDeck(A.deck(g), deckOf(DECK))) return 'The size and degrees are right, but some card of your graph is not in the deck. Compare your cards with the five drawn above.';
          return true;
        },
        hints: ['Use the size 6 and the degrees $3, 3, 2, 2, 2$ from the earlier exercises.', 'Card 2 is a 4-cycle, so deleting a vertex of degree 2 leaves a 4-cycle. Add a vertex joined to two adjacent vertices of a 4-cycle.'],
        explain: r`$G$ is the "house": a 4-cycle with a roof vertex joined to two adjacent corners. Deleting the roof gives Card 2 (the 4-cycle); deleting a top corner gives a path (Cards 1 and 4); deleting a bottom corner gives a triangle with a pendant edge (Cards 3 and 5). By the conjecture, which is true for graphs this small, the house is the only answer.`},

      {id: 'size-proof', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order to prove the size formula. Two steps do not belong.',
        claim: r`**Theorem.** If $G$ has order $n \ge 3$ and size $m$, then the sizes of its cards add up to $(n - 2)m$.`,
        steps: [
          {id: 's3', text: r`So each edge lies on exactly $n - 2$ cards, and the number of pairs is $(n - 2)m$.`},
          {id: 'x1', text: r`Each card has exactly $m - 1$ edges.`},
          {id: 's1', text: r`Count the pairs $(e, v)$ in which $e$ is an edge of the card $G - v$.`},
          {id: 's4', text: r`Counting card by card instead, the number of pairs is the sum of the sizes of the cards.`},
          {id: 'x2', text: r`So each edge lies on exactly $n - 1$ cards.`},
          {id: 's2', text: r`An edge $uw$ of $G$ is an edge of $G - v$ exactly when $v \ne u$ and $v \ne w$.`},
          {id: 's5', text: r`The two counts are equal, which proves the formula.`}
        ],
        answers: [['s1', 's2', 's3', 's4', 's5'], ['s1', 's4', 's2', 's3', 's5']],
        why: {
          x1: r`False: $G - v$ has $m - \deg v$ edges, which depends on $v$.`,
          x2: r`An edge is missing from two cards, those of its two ends, so it lies on $n - 2$ cards.`
        },
        orderMsg: 'All the right steps are there, but not in a valid order. Decide what you count, count it edge by edge, count it card by card, then compare.',
        hints: ['Count one thing in two ways: pairs (edge, card) where the edge is on the card.'],
        explain: r`Each edge misses exactly the two cards of its ends, so it is counted $n - 2$ times; counting card by card gives the sum of the card sizes. Hence the sum is $(n - 2)m$.`},

      {id: 'fake', name: 'Fake decks', type: 'multi',
        prompt: r`Each list gives the sizes of four cards (each card has 3 vertices). Which lists **cannot** be the card sizes of any graph of order 4?`,
        options: [r`$3, 3, 3, 3$`, r`$1, 1, 1, 2$`, r`$0, 0, 0, 0$`, r`$2, 2, 2, 0$`, r`$3, 3, 1, 1$`, r`$2, 2, 2, 2$`],
        answer: [1, 4],
        why: {
          0: r`That is the deck of $K_4$: every card is a triangle.`,
          2: r`That is the deck of the empty graph $\overline{K_4}$.`,
          3: r`That is the deck of the star $K_{1,3}$: $m = 6/2 = 3$, and the degrees are $1, 1, 1, 3$.`,
          5: r`That is the deck of $C_4$: $m = 8/2 = 4$, and every card is a path with 2 edges.`
        },
        missing: 'Another list cannot be a deck either. Work out m and the degrees for each list.',
        hints: [r`First compute $m = (\text{sum})/(n - 2)$. Is it a whole number?`, r`Then compute the degrees $m - (\text{card size})$. Is there a graph with those degrees?`],
        explain: r`For $1, 1, 1, 2$ the sum 5 is odd, so $m = 5/2$ is not a whole number. For $3, 3, 1, 1$ we get $m = 4$ and degrees $1, 1, 3, 3$; but two vertices of degree 3 in a graph of order 4 are adjacent to everything, so no vertex has degree 1. No graph has that degree sequence, so no graph has that deck.`},

      {id: 'flaw-deck', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** Two graphs with the same degree sequence have the same deck.`,
        options: [
          r`Let $G$ and $H$ have the same degree sequence, and pair each vertex $v$ of $G$ with a vertex $v'$ of $H$ of the same degree.`,
          r`The cards $G - v$ and $H - v'$ both have $n - 1$ vertices and $m - \deg v$ edges.`,
          r`Graphs with the same order and size are isomorphic, so $G - v \cong H - v'$.`,
          r`So $G$ and $H$ have the same deck.`
        ],
        answer: 2,
        why: {
          0: 'Graphs with the same degree sequence can be paired up like this.',
          1: 'This is true: the card loses exactly the edges at v.',
          3: 'This would follow from the line before. Look earlier.'
        },
        hints: [r`Try $C_6$ and two disjoint triangles $2K_3$.`],
        explain: r`Order and size do not determine a graph. $C_6$ and $2K_3$ both have degree sequence $2, 2, 2, 2, 2, 2$, but every card of $C_6$ is the path $P_5$, while every card of $2K_3$ is a triangle together with an edge.`}
    ]
  });
}

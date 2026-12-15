/* Lesson 11.1 The Ramsey Number of Graphs (Chartrand & Zhang, Section 11.1).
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
  const K = e => GW.edgeKey(e);
  // A red triangle among the red edges, or a blue K_t (t vertices with no red edge among them), or null.
  const redTriangle = (V, red) => GW.G.subsets(V, 3).find(([x, y, z]) => [[x, y], [y, z], [x, z]].every(p => red.has(K(p))));
  const blueClique = (V, red, t) => GW.G.subsets(V, t).find(S => S.every((x, i) => S.slice(i + 1).every(y => !red.has(K([x, y])))));

  // Idea 2: K_6 with the red edges forming K_{3,3}: no red triangle, so blue triangles appear.
  const SIX = ['a', 'b', 'c', 'd', 'e', 'f'];
  const K6 = {palette: 'rb', square: true, ratio: 0.9, vertices: ring(SIX), edges: all(SIX),
    edgeClass: Object.fromEntries(all(SIX).map(([x, y]) => [x + '-' + y, (SIX.indexOf(x) + SIX.indexOf(y)) % 2 ? 1 : 2]))};
  // Idea 5: Chvátal's construction for r(P_3, K_3) > 4: two red K_2's, blue between them.
  const CH = {palette: 'rb', square: true, ratio: 0.8, vertices: [{id: 'a', x: 0, y: 0}, {id: 'b', x: 0, y: 1}, {id: 'c', x: 1, y: 0}, {id: 'd', x: 1, y: 1}],
    edges: all(['a', 'b', 'c', 'd']), edgeClass: {'a-b': 1, 'c-d': 1, 'a-c': 2, 'a-d': 2, 'b-c': 2, 'b-d': 2}};

  // Exercise 1: K_5.
  const K5 = {square: true, ratio: 0.85, vertices: ring(['a', 'b', 'c', 'd', 'e']), edges: all(['a', 'b', 'c', 'd', 'e'])};
  // Exercise 4: K_8 on an octagon; tap the red edges.
  const EIGHT = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  const K8 = {square: true, ratio: 1, vertices: ring(EIGHT, 0.5, -112.5), edges: all(EIGHT)};

  // Idea 1: six people at a party; a 6-cycle has no triangle, and every other person gives three strangers.
  const PARTY = {ratio: 0.6, colors: {h: 1, j: 1, l: 1}, vertices: [
    {id: 'h', x: 0.3, y: 0.05, label: '', who: 'Hana', side: 'left'}, {id: 'i', x: 0.7, y: 0.05, label: '', who: 'Idris', side: 'right'},
    {id: 'j', x: 0.85, y: 0.5, label: '', who: 'Jon', side: 'right'}, {id: 'k', x: 0.7, y: 0.95, label: '', who: 'Kim', side: 'right'},
    {id: 'l', x: 0.3, y: 0.95, label: '', who: 'Leo', side: 'left'}, {id: 'm', x: 0.15, y: 0.5, label: '', who: 'Mia', side: 'left'}
  ], edges: ['hi', 'ij', 'jk', 'kl', 'lm', 'hm']};

  GW.addLesson({
    id: '11-1',
    sec: '11.1',
    title: 'The Ramsey Number of Graphs',

    ideas: [
      {title: 'Six people at a party',
        body: r`
          Six people come to a party. A line joins two people who already know each other.

          Are there three people who all know each other? Not at this party. Are there three people who are all strangers to each other?`,
        figures: [{graph: PARTY, alt: 'Hana, Idris, Jon, Kim, Leo and Mia in a ring; each person knows only the two next to them. Hana, Jon and Leo are blue.'}],
        after: r`
          Yes: Hana, Jon and Leo. No line joins any two of them.

          Could you invite six people so that **neither** happens, with no three who all know each other and no three strangers? You cannot. Whoever comes, one of the two always turns up. You will put the proof in order in the practice.`},

      {title: 'Red–blue colorings',
        body: r`
          A **red–blue coloring** of $K_n$ colors every edge red or blue, with no condition at all. For graphs $F$ and $H$, the **Ramsey number** $r(F, H)$ is the smallest $n$ such that every red–blue coloring of $K_n$ contains a **red $F$** (a copy of $F$ with all its edges red) or a **blue $H$**. Ramsey proved in 1930 that such an $n$ always exists.

          **Theorem.** $r(K_3, K_3) = 6$.

          Coloring a 5-cycle of $K_5$ red and the other 5-cycle blue avoids one-colored triangles (you will do it), so $r(K_3, K_3) > 5$. In $K_6$ they cannot be avoided. In the figure the red edges form $K_{3,3}$, which has no triangle, and the price is two blue triangles, $a, c, e$ and $b, d, f$.`,
        figures: [{graph: K6, caption: r`Red edges (dashed) form $K_{3,3}$; blue triangles $ace$ and $bdf$`, alt: 'K6 on a hexagon a to f; edges joining vertices an odd number of steps apart are red and dashed, the others are blue and solid, forming the blue triangles ace and bdf'}]},

      {title: 'Classical Ramsey numbers',
        body: r`
          Write $r(s, t) = r(K_s, K_t)$. Swapping the two colors shows $r(s, t) = r(t, s)$, and $r(2, t) = t$: a single red edge is a red $K_2$, and without one everything is blue.

          The known values are few: $r(3, 3) = 6$, $r(3, 4) = 9$, $r(3, 5) = 14$, $r(4, 4) = 18$, $r(4, 5) = 25$. The value of $r(5, 5)$ is still unknown: since 2024 it is known to lie between 43 and 46.

          In terms of graphs: $r(s, t)$ is the smallest $n$ such that every graph of order $n$ contains $K_s$ or has $t$ pairwise nonadjacent vertices (take the red edges as the graph).`},

      {title: 'Bounds',
        body: r`
          **Theorem.** For $s, t \ge 3$, $r(s, t) \le r(s - 1, t) + r(s, t - 1)$.

          In a coloring of $K_n$ with $n = r(s - 1, t) + r(s, t - 1)$, a vertex $v$ has $n - 1$ edges, so either at least $r(s - 1, t)$ of them are red or at least $r(s, t - 1)$ are blue. In the first case, the red neighbors of $v$ contain a blue $K_t$ or a red $K_{s-1}$, which with $v$ gives a red $K_s$. The second case is the same with the colors swapped.

          It follows that $r(s, t) \le \binom{s + t - 2}{s - 1}$, so $r(k, k) < 4^k$. In 1947 Erdős showed, by coloring at random, that $r(k, k) > 2^{k/2}$ for $k \ge 3$. Improving the base 4 took until 2023, when Campos, Griffiths, Morris and Sahasrabudhe proved $r(k, k) \le (4 - \varepsilon)^k$ for some fixed $\varepsilon > 0$.`},

      {title: 'Other graphs',
        body: r`
          The same question can be asked for any graphs $F$ and $H$. One complete answer:

          **Chvátal's Theorem.** If $T$ is a tree of order $m$, then $r(T, K_n) = (m - 1)(n - 1) + 1$.

          The lower bound comes from $n - 1$ disjoint red copies of $K_{m-1}$ with all other edges blue: a red tree of order $m$ would not fit in one red piece, and a blue $K_n$ would need two vertices in the same piece. The figure shows this for $T = P_3$ and $n = 3$: so $r(P_3, K_3) > 4$, and Chvátal's Theorem gives $r(P_3, K_3) = 5$.`,
        figures: [{graph: CH, caption: r`No red $P_3$ and no blue $K_3$ in $K_4$`, alt: 'K4 with vertices a, b, c, d: the edges ab and cd are red and dashed, the other four edges are blue and solid'}]}
    ],

    exercises: [
      {id: 'ramsey-k5', name: 'No one-colored triangle', type: 'paint', palette: 'rb',
        prompt: r`Color every edge of $K_5$ red or blue so that there is **no** triangle whose three edges have the same color.`,
        graph: K5, alt: 'K5 drawn as a pentagon a, b, c, d, e with all its diagonals: tap edges to color them',
        note: 'Tap an edge to make it red (dashed); tap again for blue (solid); one more tap clears it. Every edge needs a color.',
        answer: [['ab', 'bc', 'cd', 'de', 'ae'], ['ac', 'ce', 'be', 'bd', 'ad']],
        check(classes) {
          const ids = ['a', 'b', 'c', 'd', 'e'], col = {};
          Object.entries(classes).forEach(([i, E]) => E.forEach(e => { col[e] = +i; }));
          for (const [x, y, z] of GW.G.subsets(ids, 3)) {
            const c = [K([x, y]), K([y, z]), K([x, z])].map(e => col[e]);
            if (c[0] === c[1] && c[1] === c[2]) return `The triangle $${x}${y}${z}$ is all ${GW.redBlue[c[0] - 1]}.`;
          }
          return true;
        },
        hints: ['Each vertex has 4 edges. If 3 of them had the same color, could you avoid a triangle?', 'Give each vertex 2 red and 2 blue edges: try the pentagon in one color.'],
        explain: r`Color the pentagon $a, b, c, d, e$ red and the pentagram $a, c, e, b, d$ blue. Each color class is a 5-cycle, which has no triangle. So $r(K_3, K_3) > 5$. In fact these are the only good colorings: each color must be a 5-cycle.`},

      {id: 'r33-proof', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order. Two steps do not belong.',
        claim: r`**Theorem.** $r(K_3, K_3) \le 6$.`,
        steps: [
          {id: 's3', text: r`If one of the edges $xy$, $yz$, $xz$ is red, it forms a red triangle with $v$.`},
          {id: 'x1', text: r`Of the 5 edges at $v$, at least 4 have the same color.`},
          {id: 's1', text: r`Take any red–blue coloring of $K_6$, and a vertex $v$.`},
          {id: 's5', text: r`So every red–blue coloring of $K_6$ has a red $K_3$ or a blue $K_3$, and $r(K_3, K_3) \le 6$.`},
          {id: 'x2', text: r`All the edges at $v$ have the same color.`},
          {id: 's2', text: r`Of the 5 edges at $v$, at least 3 have the same color; say $v$ is joined by red edges to $x$, $y$ and $z$.`},
          {id: 's4', text: r`Otherwise $xy$, $yz$ and $xz$ are all blue, and $x, y, z$ form a blue triangle.`}
        ],
        answers: [['s1', 's2', 's3', 's4', 's5'], ['s1', 's2', 's4', 's3', 's5']],
        why: {
          x1: r`Five edges can split 3 and 2, so only 3 are guaranteed (the pigeonhole principle with 2 colors).`,
          x2: 'Nothing forces that: the coloring is arbitrary.'
        },
        orderMsg: 'All the right steps are there, but not in a valid order. Pick $v$, find three edges of one color, then look at the triangle $x, y, z$.',
        hints: ['Use the pigeonhole principle on the 5 edges at one vertex.'],
        explain: r`Five edges in two colors give at least three of one color, say red to $x, y, z$. Any red edge among $x, y, z$ closes a red triangle; if there is none, $x, y, z$ is a blue triangle.`},

      {id: 'stars', name: 'Ramsey number of stars', type: 'number',
        prompt: r`What is $r(K_{1,3}, K_{1,3})$, the smallest $n$ such that every red–blue coloring of $K_n$ has a vertex with 3 red edges or a vertex with 3 blue edges?`,
        answer: 6,
        wrong: {
          5: r`In $K_5$, color a 5-cycle red and the complementary 5-cycle blue: every vertex has only 2 edges of each color.`,
          7: r`In $K_6$ each vertex has 5 edges, so 3 of them have the same color.`,
          4: r`In $K_4$ each vertex has only 3 edges; color a 4-cycle red and the other two edges blue.`
        },
        hints: ['A red $K_{1,3}$ is just a vertex with 3 red edges.', r`Look at the degree of a vertex in $K_5$ and in $K_6$.`],
        explain: r`In $K_6$ every vertex has 5 edges, so at least 3 of them have one color: $r \le 6$. In $K_5$, two complementary 5-cycles give every vertex 2 red and 2 blue edges: $r > 5$. So $r(K_{1,3}, K_{1,3}) = 6$.`},

      {id: 'k8-red', name: 'No red triangle, no blue K4', type: 'pick', pick: 'edges', pickColor: 'red',
        prompt: r`All edges of $K_8$ start blue. Tap edges to make them red so that there is **no red triangle** and **no blue $K_4$** (four vertices with only blue edges among them). This shows $r(3, 4) > 8$.`,
        graph: K8, alt: 'K8 on an octagon a to h with all 28 edges: tap edges to make them red',
        answer: ['ab', 'bc', 'cd', 'de', 'ef', 'fg', 'gh', 'ah', 'ae', 'bf', 'cg', 'dh'],
        check(a) {
          const red = new Set(a);
          const t = redTriangle(EIGHT, red);
          if (t) return `The red edges $${t[0]}${t[1]}$, $${t[1]}${t[2]}$ and $${t[0]}${t[2]}$ form a red triangle.`;
          const b = blueClique(EIGHT, red, 4);
          if (b) return `The vertices $${b.join('$, $')}$ have only blue edges among them: a blue $K_4$. Make one of those six edges red.`;
          return true;
        },
        hints: ['The red graph must have no triangle, but any 4 vertices must contain a red edge, so it needs plenty of red edges.', 'Try the 8 sides of the octagon and its 4 longest diagonals: 12 red edges.'],
        explain: r`Make the 8 sides and the 4 long diagonals ($ae$, $bf$, $cg$, $dh$) red: red edges join vertices 1 or 4 steps apart around the octagon. A red triangle would need three steps of $\pm 1$ or $\pm 4$ adding up to a multiple of 8, and no three such steps do. Four vertices with no two neighbors on the octagon must be every other vertex, like $a, c, e, g$, and then $a$ and $e$ are joined by a red diagonal: no blue $K_4$. With $r(3, 4) \le 9$ (Try it on your own), $r(3, 4) = 9$.`},

      {id: 'r44-bound', name: 'A bound for r(4, 4)', type: 'number',
        prompt: r`Use $r(3, 4) = 9$ and the bound $r(s, t) \le r(s - 1, t) + r(s, t - 1)$ to give an upper bound for $r(4, 4)$.`,
        answer: 18,
        wrong: {
          9: r`That is $r(3, 4)$ alone. The bound adds $r(3, 4)$ and $r(4, 3)$.`,
          17: r`$r(4, 3) = r(3, 4) = 9$, and $9 + 9 = 18$.`,
          16: r`$r(4, 3) = r(3, 4) = 9$, and $9 + 9 = 18$.`
        },
        hints: [r`$r(4, 3) = r(3, 4)$ by symmetry.`],
        explain: r`$r(4, 4) \le r(3, 4) + r(4, 3) = 9 + 9 = 18$. Remarkably, this is exact: a coloring of $K_{17}$ without a one-colored $K_4$ exists, so $r(4, 4) = 18$.`},

      {id: 'true-false', name: 'True or false?', type: 'multi',
        prompt: 'Which of these statements are true?',
        options: [
          r`$r(F, H) = r(H, F)$ for all graphs $F$ and $H$.`,
          r`$r(K_2, K_n) = n$ for every $n \ge 2$.`,
          r`The value of $r(5, 5)$ is known.`,
          r`$r(K_3, K_3) = 6$.`,
          r`If $T$ is a tree of order $m$, then $r(T, K_3) = 2m - 1$.`,
          r`$r(s, t) \le s + t$ for all $s, t \ge 2$.`
        ],
        answer: [0, 1, 3, 4],
        why: {
          2: r`It is not: only $43 \le r(5, 5) \le 46$ is known.`,
          5: r`$r(4, 4) = 18 > 8$.`
        },
        missing: 'Another statement in the list is true as well.',
        hints: [r`For the tree, use Chvátal's Theorem with $n = 3$.`],
        explain: r`Swapping colors gives symmetry; $r(K_2, K_n) = n$; $r(K_3, K_3) = 6$; and Chvátal's Theorem with $n = 3$ gives $(m - 1) \cdot 2 + 1 = 2m - 1$. Ramsey numbers grow exponentially, so $s + t$ is far too small, and $r(5, 5)$ is still open.`},

      {id: 'flaw-r33', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** $r(K_3, K_3) \le 5$.`,
        options: [
          r`Take any red–blue coloring of $K_5$, and a vertex $v$.`,
          r`Of the 4 edges at $v$, at least 3 have the same color; say $v$ is joined by red edges to $x$, $y$ and $z$.`,
          r`If one of $xy$, $yz$, $xz$ is red, there is a red triangle; otherwise $x, y, z$ form a blue triangle.`,
          r`So every red–blue coloring of $K_5$ has a one-colored triangle, and $r(K_3, K_3) \le 5$.`
        ],
        answer: 1,
        why: {
          0: 'This only sets up the proof.',
          2: 'This is correct reasoning, given the line before.',
          3: 'This would follow from the lines before. Look earlier.'
        },
        hints: ['How many of 4 edges in two colors must share a color?'],
        explain: r`Four edges can split 2 and 2, so only 2 edges of one color are guaranteed, not 3. The coloring of $K_5$ from the first exercise gives every vertex exactly 2 red and 2 blue edges, and it has no one-colored triangle.`}
    ]
  });
}

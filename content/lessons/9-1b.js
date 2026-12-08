/* Lesson 9.1b Kuratowski's Theorem (Chartrand & Zhang, Section 9.1, second part).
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
  const at = (pos, label) => Object.entries(pos).map(([id, [x, y]]) => { const v = {id, x, y}; if (label !== undefined) v.label = label; return v; });
  const set = xs => '$\\{' + xs.join(', ') + '\\}$';

  // Is a set of edges (keys) a subdivision of K_5 or K_{3,3}? Returns true or a message.
  const K5g = {V: ['1', '2', '3', '4', '5'], E: all(['1', '2', '3', '4', '5']).map(e => GW.ekey(...e))};
  const K33g = {V: ['1', '2', '3', '4', '5', '6'], E: ['1', '2', '3'].flatMap(a => ['4', '5', '6'].map(b => GW.ekey(a, b)))};
  const kuratowski = (E, A) => {
    const V = [...new Set(E.flatMap(e => e.split('|')))], h = {V, E}, deg = v => A.deg(h, v);
    const one = V.find(v => deg(v) === 1);
    if (one) return `$${one}$ meets only one of your edges. In a subdivision of $K_5$ or $K_{3,3}$ every vertex has degree 2, 3 or 4, so that edge leads nowhere.`;
    if (A.components(h) > 1) return 'Your edges fall into separate pieces. A subdivision of $K_5$ or $K_{3,3}$ is connected.';
    const br = V.filter(v => deg(v) > 2).sort();
    const is33 = br.length === 6 && br.every(v => deg(v) === 3), is5 = br.length === 5 && br.every(v => deg(v) === 4);
    if (!is33 && !is5) return `Your edges have ${br.length} branch vertices (vertices of degree more than 2)${br.length ? ': ' + set(br) : ''}. A subdivision of $K_{3,3}$ has exactly 6 branch vertices, each of degree 3; one of $K_5$ has exactly 5, each of degree 4.`;
    // Follow each path from a branch vertex through vertices of degree 2 to the next branch vertex.
    const cnt = {};
    for (const b of br) for (const n0 of A.nbrs(h, b)) {
      let prev = b, cur = n0;
      while (!br.includes(cur)) { const nx = A.nbrs(h, cur).find(x => x !== prev); prev = cur; cur = nx; }
      if (cur === b) return `A path of your edges leaves $${b}$ and comes back to $${b}$. In a subdivision, each path joins two different branch vertices.`;
      const k = GW.ekey(b, cur); cnt[k] = (cnt[k] || 0) + 1;
    }
    const twice = Object.keys(cnt).find(k => cnt[k] > 2);
    if (twice) return `Two of your paths join $${twice.split('|')[0]}$ and $${twice.split('|')[1]}$. In a subdivision, each pair of branch vertices is joined by at most one path.`;
    const S = {V: br, E: Object.keys(cnt)};
    if (is5 && !A.isomorphic(S, K5g)) return 'Your 5 branch vertices are not all joined to each other by paths, so this is not a subdivision of $K_5$.';
    if (is33 && !A.isomorphic(S, K33g)) {
      const tri = br.flatMap((x, i) => br.slice(i + 1).flatMap((y, j) => br.slice(i + j + 2).map(z => [x, y, z]))).find(([x, y, z]) => [[x, y], [y, z], [x, z]].every(p => cnt[GW.ekey(...p)]));
      return `Smoothing out the vertices of degree 2 leaves a graph on ${set(br)} that is not $K_{3,3}$${tri ? `: the branch vertices $${tri[0]}$, $${tri[1]}$, $${tri[2]}$ are joined in pairs, and $K_{3,3}$ has no triangle` : ''}.`;
    }
    return true;
  };
  GW.kuratowski = kuratowski;

  // Idea 1: K_{3,3} and a subdivision of it.
  const K33 = {ratio: 0.7, vertices: at({a1: [0, 0], a2: [0.5, 0], a3: [1, 0], b1: [0, 1], b2: [0.5, 1], b3: [1, 1]}, ''), edges: ['a1', 'a2', 'a3'].flatMap(a => ['b1', 'b2', 'b3'].map(b => [a, b]))};
  const SUB = {ratio: 0.7, vertices: at({a1: [0, 0], a2: [0.5, 0], a3: [1, 0], b1: [0, 1], b2: [0.5, 1], b3: [1, 1], s: [0.38, 0.56], t: [0.9, 0.36], u: [0.62, 0.88]}, ''), colors: {s: 1, t: 1, u: 1},
    edges: [['a1', 's'], ['s', 'b2'], ['a1', 'b1'], ['a1', 'b3'], ['a2', 'b1'], ['a2', 'b2'], ['a2', 'b3'], ['a3', 't'], ['t', 'u'], ['u', 'b1'], ['a3', 'b2'], ['a3', 'b3']]};
  // Idea 3: a graph containing a subdivision of K_5 (branch vertices a to e; f and g subdivide ab and ce; fg is extra).
  const G7sub = [['a', 'f'], ['f', 'b'], ['c', 'g'], ['g', 'e'], 'ac', 'ad', 'ae', 'bc', 'bd', 'be', 'cd', 'de'];
  const G7 = {square: true, ratio: 1, vertices: ring(['a', 'b', 'c', 'd', 'e'], 0.42, -90).map(v => ({...v, y: v.y + 0.06})).concat([{id: 'f', x: 0.92, y: 0.05}, {id: 'g', x: 0.46, y: 0.69}]),
    edges: G7sub.concat(['fg']), edgeClass: Object.fromEntries(G7sub.map(e => [Array.isArray(e) ? e.join('-') : e, 1]))};

  // Exercise 1: the Petersen graph, labelled: outer a to e, inner f to j, spokes af, bg, ch, di, ej.
  const PET = {square: true, ratio: 1, vertices: ring(['a', 'b', 'c', 'd', 'e'], 0.5).concat(ring(['f', 'g', 'h', 'i', 'j'], 0.25)),
    edges: ['ab', 'bc', 'cd', 'de', 'ae', 'af', 'bg', 'ch', 'di', 'ej', 'fh', 'hj', 'gj', 'gi', 'fi']};
  // Exercise 2: the Wagner graph: an 8-cycle with its four long diagonals.
  const WAG = {square: true, ratio: 1, vertices: ring(['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], 0.5, -112.5),
    edges: ['ab', 'bc', 'cd', 'de', 'ef', 'fg', 'gh', 'ah', 'ae', 'bf', 'cg', 'dh']};
  // Exercise 4: K_{3,3} minus the edge a_1 b_1, in the usual two rows.
  const K33e = {ratio: 0.85, vertices: at({a_1: [0, 0], a_2: [0.5, 0], a_3: [1, 0], b_1: [0, 1], b_2: [0.5, 1], b_3: [1, 1]}),
    edges: ['a_1-b_2', 'a_1-b_3', 'a_2-b_1', 'a_2-b_2', 'a_2-b_3', 'a_3-b_1', 'a_3-b_2', 'a_3-b_3']};

  GW.addLesson({
    id: '9-1b',
    sec: '9.1',
    title: "Kuratowski's Theorem",

    ideas: [
      {title: 'Subdivisions',
        body: r`
          To **subdivide** an edge $uv$, replace it by a path $u, w, v$ through a new vertex $w$. A **subdivision** of a graph $H$ is a graph obtained from $H$ by subdividing edges, any number of times.

          A subdivision of $H$ is planar exactly when $H$ is: in a drawing, the new vertices are just points on the old curves. So every subdivision of $K_5$ or of $K_{3,3}$ is nonplanar, and so is every graph that contains one as a subgraph.

          In a subdivision of $K_{3,3}$, the six original vertices, the **branch vertices**, have degree 3 and the new vertices have degree 2.`,
        figures: [
          {graph: K33, caption: r`$K_{3,3}$`, small: true, alt: 'K3,3 with three vertices on top and three below'},
          {graph: SUB, caption: r`A subdivision of $K_{3,3}$ (new vertices colored)`, small: true, alt: 'K3,3 with one edge subdivided once and another subdivided twice; the three new vertices are colored'}
        ]},

      {title: "Kuratowski's Theorem",
        body: r`
          The converse is the deep part.

          **Kuratowski's Theorem.** A graph is planar if and only if it contains no subgraph that is a subdivision of $K_5$ or $K_{3,3}$.

          So $K_5$ and $K_{3,3}$ are, in this sense, the only obstacles to planarity. To show that a graph is **not** planar, it is enough to exhibit one such subdivision. To show that a graph **is** planar, the usual way is still to draw it without crossings.`},

      {title: 'Using the theorem',
        body: r`
          In the graph below, the green edges form a subdivision of $K_5$: the branch vertices are $a, b, c, d, e$, and the vertices $f$ and $g$ subdivide the paths from $a$ to $b$ and from $c$ to $e$. The edge $fg$ is not needed.

          The Petersen graph is 3-regular, so it cannot contain a subdivision of $K_5$, whose branch vertices have degree 4. It is still nonplanar: it contains a subdivision of $K_{3,3}$. You will find one in the first exercise.`,
        figures: [{graph: G7, caption: r`A subdivision of $K_5$ (green) inside a larger graph`, alt: 'Five vertices a to e with paths between every pair, two of the paths running through extra vertices f and g, and one more edge fg'}]}
    ],

    exercises: [
      {id: 'petersen-k33', name: 'Inside the Petersen graph', type: 'pick', pick: 'edges',
        prompt: r`Tap the edges of a subgraph of the Petersen graph that is a subdivision of $K_{3,3}$.`,
        graph: PET, alt: 'The Petersen graph: an outer 5-cycle a to e, an inner five-pointed star f to j, and spokes af, bg, ch, di, ej: tap edges',
        answer: ['ab', 'bc', 'cd', 'de', 'ae', 'af', 'bg', 'ch', 'di', 'fh', 'gi', 'fi'],
        check: (a, A) => kuratowski(a, A),
        hints: [r`A subdivision of $K_{3,3}$ in a 3-regular graph uses 6 branch vertices with all three of their edges, and the other vertices on paths.`, r`Delete one vertex, say $j$, and its three edges, and look for a subdivision of $K_{3,3}$ in what is left.`],
        explain: r`One answer: delete $j$ and its three edges. What is left is a subdivision of $K_{3,3}$ with branch vertices $a, c, i$ on one side and $b, d, f$ on the other. The neighbors of $j$ now have degree 2 and lie on paths: $e$ on $a, e, d$; $g$ on $b, g, i$; and $h$ on $c, h, f$. Other answers are accepted too.`},

      {id: 'wagner-sub', name: 'Inside the Wagner graph', type: 'pick', pick: 'edges',
        prompt: r`This graph, the Wagner graph, is not planar. Tap the edges of a subgraph that is a subdivision of $K_5$ or of $K_{3,3}$.`,
        graph: WAG, alt: 'An 8-cycle a to h with the four long diagonals ae, bf, cg, dh: tap edges',
        answer: ['ab', 'bc', 'cd', 'de', 'ef', 'fg', 'gh', 'ah', 'bf', 'cg', 'dh'],
        check: (a, A) => kuratowski(a, A),
        hints: ['The graph is 3-regular. Can it contain a subdivision of $K_5$?', r`Try leaving out one of the long diagonals.`],
        explain: r`Leave out the diagonal $ae$. Then $a$ and $e$ have degree 2 and the branch vertices are $b, d, g$ and $c, f, h$: $b$ reaches $c$, $f$ and (through $a$) $h$; $d$ reaches $c$, $h$ and (through $e$) $f$; $g$ reaches $f$, $h$ and $c$. That is a subdivision of $K_{3,3}$.`},

      {id: 'which-planar', name: 'Which are planar?', type: 'multi',
        prompt: 'Which of these graphs are planar?',
        options: [r`$Q_3$`, r`$K_{2,4}$`, r`$K_{3,3}$ minus one edge`, 'The Petersen graph', r`$K_5$ minus one edge`, r`$K_{1,2,3}$`],
        answer: [0, 1, 2, 4],
        why: {
          3: r`The Petersen graph contains a subdivision of $K_{3,3}$ (first exercise).`,
          5: r`$K_{1,2,3}$ contains $K_{3,3}$ itself: put the vertex of the part of size 1 and the two vertices of the part of size 2 on one side, and the three vertices of the part of size 3 on the other.`
        },
        missing: 'Another graph in the list is planar as well.',
        hints: [r`$K_{1,2,3}$ is the complete 3-partite graph with parts of sizes 1, 2 and 3. Look for a $K_{3,3}$ inside it.`],
        explain: r`$Q_3$, $K_{2,4}$, $K_{3,3}$ minus an edge and $K_5$ minus an edge all have plane drawings. The Petersen graph and $K_{1,2,3}$ contain a subdivision of $K_{3,3}$ (for $K_{1,2,3}$, even $K_{3,3}$ itself).`},

      {id: 'drag-k33e', name: 'Untangle K3,3 minus an edge', type: 'drag',
        prompt: r`This is $K_{3,3}$ with the edge $a_1b_1$ removed. Drag the vertices to show that it is planar.`,
        graph: K33e, alt: 'K3,3 without the edge a1 b1, with three vertices on top and three below, so that edges cross: drag the vertices',
        answer: {a_2: [0.5, 0], b_2: [0, 1], b_3: [1, 1], a_3: [0.5, 0.64], b_1: [0.5, 0.32], a_1: [0.5, 1]},
        hints: [r`$a_1$ and $b_1$ now have degree 2. Think of them as points on two edges.`, r`Without $a_1$ and $b_1$, the vertices $a_2, a_3, b_2, b_3$ and the paths through $a_1$ and $b_1$ form a subdivision of $K_4$. Draw $K_4$ as a triangle with a vertex inside.`],
        explain: r`Smoothing out $a_1$ and $b_1$ leaves $K_4$ on $a_2, a_3, b_2, b_3$. Draw it as the triangle $a_2, b_2, b_3$ with $a_3$ inside, put $b_1$ on the segment from $a_2$ to $a_3$ and $a_1$ on the segment from $b_2$ to $b_3$.`},

      {id: 'subdivision-proof', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order. Two steps do not belong.',
        claim: r`**Theorem.** If a graph $G$ contains a subgraph that is a subdivision of $K_5$, then $G$ is not planar.`,
        steps: [
          {id: 's4', text: r`The result is a plane drawing of $K_5$, since each path between two branch vertices has become a single edge.`},
          {id: 'x1', text: r`Then $H$ has at least 10 edges, so $G$ has more than $3n - 6$ edges.`},
          {id: 's2', text: r`A plane drawing of $G$ contains a plane drawing of $H$.`},
          {id: 's1', text: r`Let $H$ be a subgraph of $G$ that is a subdivision of $K_5$, and suppose that $G$ is planar.`},
          {id: 'x2', text: r`Every vertex of $H$ has degree 4.`},
          {id: 's5', text: r`This contradicts the fact that $K_5$ is not planar. So $G$ is not planar.`},
          {id: 's3', text: r`In that drawing of $H$, erase each vertex of degree 2 and join its two edges into one curve.`}
        ],
        answers: [['s1', 's2', 's3', 's4', 's5']],
        why: {
          x1: r`$H$ having 10 or more edges says nothing about $3n - 6$: a subdivision has more vertices too.`,
          x2: 'Only the five branch vertices have degree 4. The vertices added by subdividing have degree 2.'
        },
        orderMsg: 'All the right steps are there, but not in a valid order. You need a drawing of $H$ before you can change it into a drawing of $K_5$.',
        hints: ['Turn a plane drawing of the subdivision into a plane drawing of $K_5$.'],
        explain: r`A plane drawing of $G$ restricts to one of $H$; smoothing out the vertices of degree 2 turns it into a plane drawing of $K_5$, which does not exist. The same proof works for $K_{3,3}$.`},

      {id: 'flaw-petersen', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** The Petersen graph $P$ is planar.`,
        options: [
          r`$P$ is 3-regular, so it has no subgraph isomorphic to $K_5$.`,
          r`$P$ has no cycles of length 4, so it has no subgraph isomorphic to $K_{3,3}$.`,
          r`So $P$ has no subgraph that is a subdivision of $K_5$ or $K_{3,3}$.`,
          r`By Kuratowski's Theorem, $P$ is planar.`
        ],
        answer: 2,
        why: {
          0: r`True: every vertex of $K_5$ has degree 4.`,
          1: r`True: $K_{3,3}$ has 4-cycles, and the shortest cycles of $P$ have length 5.`,
          3: 'This would follow from the line before. Look earlier.'
        },
        hints: ['Is a subdivision of $K_{3,3}$ the same thing as $K_{3,3}$?'],
        explain: r`A subdivision of $K_{3,3}$ need not be isomorphic to $K_{3,3}$: its paths can be longer than one edge. The first two lines rule out copies of $K_5$ and $K_{3,3}$ themselves, not their subdivisions, and $P$ does contain a subdivision of $K_{3,3}$.`}
    ]
  });
}

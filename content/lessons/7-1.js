/* Lesson 7.1 Strong Digraphs (Chartrand & Zhang, Section 7.1).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const ring = (ids, rad = 0.5, start = -90, label) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    const v = {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
    if (label !== undefined) v.label = label;
    return v;
  });
  const sq = (label) => [{id: '1', x: 0, y: 0}, {id: '2', x: 1, y: 0}, {id: '3', x: 1, y: 1}, {id: '4', x: 0, y: 1}].map(v => label === undefined ? v : {...v, label});

  // Idea 2: a small digraph with its out- and in-degrees.
  const IDEA1 = {directed: true, ratio: 0.5, vertices: [{id: 'u', x: 0, y: 0.5}, {id: 'v', x: 0.35, y: 0.05}, {id: 'w', x: 0.35, y: 0.95}, {id: 'x', x: 0.7, y: 0.5}, {id: 'y', x: 1, y: 0.5}],
    edges: ['u>v', 'v>w', 'w>u', 'v>x', 'x>w', 'x>y']};
  // Idea 3: weakly connected but not strong; and strong.
  const WEAK = {directed: true, square: true, ratio: 1, vertices: sq(''), edges: ['1>2', '2>3', '3>4', '1>4']};
  const STRONG = {directed: true, square: true, ratio: 1, vertices: sq(''), edges: ['1>2', '2>3', '3>4', '4>1', '1>3']};
  // Idea 5: a strong orientation of a bridgeless graph (a 6-cycle with a chord).
  const ORIENTED = {directed: true, square: true, ratio: 0.8, vertices: ring(['a', 'b', 'c', 'd', 'e', 'f']), edges: ['a>b', 'b>c', 'c>d', 'd>e', 'e>f', 'f>a', 'd>a']};

  // Exercise 2: four small digraphs.
  const A2 = {directed: true, square: true, ratio: 1, vertices: sq(''), edges: ['1>2', '2>3', '3>4', '4>1']};
  const B2 = {directed: true, square: true, ratio: 1, vertices: sq(''), edges: ['1>2', '2>3', '3>4', '1>4', '2>4']};
  const C2 = {directed: true, square: true, ratio: 1, vertices: ring(['1', '2', '3', '4', '5'], 0.5, -90, ''), edges: ['1>2', '2>3', '3>1', '3>4', '4>5', '5>4']};
  const D2 = {directed: true, square: true, ratio: 1, vertices: [{id: 'c', x: 0.5, y: 0.5, label: ''}, {id: '1', x: 0, y: 0.05, label: ''}, {id: '2', x: 0, y: 0.95, label: ''}, {id: '3', x: 1, y: 0.05, label: ''}, {id: '4', x: 1, y: 0.95, label: ''}],
    edges: ['c>1', '1>2', '2>c', 'c>4', '4>3', '3>c']};
  // Exercise 3: directed distance.
  const DIST = {directed: true, square: true, ratio: 0.75, vertices: [{id: 'u', x: 0, y: 0}, {id: 'v', x: 1, y: 0}, {id: 'w', x: 1, y: 1}, {id: 'x', x: 0, y: 1}],
    edges: ['u>v', 'v>w', 'w>x', 'x>u', 'u>w']};
  // Exercise 4: two directed triangles sharing c (strong, not Hamiltonian).
  const BOW = {directed: true, ratio: 0.5, vertices: [{id: 'a', x: 0, y: 0.05}, {id: 'b', x: 0, y: 0.95}, {id: 'c', x: 0.5, y: 0.5}, {id: 'd', x: 1, y: 0.05}, {id: 'e', x: 1, y: 0.95}],
    edges: ['c>a', 'a>b', 'b>c', 'c>d', 'd>e', 'e>c']};
  // Exercise 5: a bridgeless graph to orient: a 6-cycle with two chords.
  const TO_ORIENT = {square: true, ratio: 0.8, vertices: ring(['a', 'b', 'c', 'd', 'e', 'f']), edges: ['ab', 'bc', 'cd', 'de', 'ef', 'af', 'be', 'cf']};

  // Idea 1: one-way streets; one street from home h to the bakery b, three streets back.
  const BIKE = {directed: true, ratio: 0.55, vertices: [
    {id: 'h', x: 0.22, y: 0.05, label: '', who: 'Home', side: 'left'}, {id: 'b', x: 0.78, y: 0.05, label: '', who: 'Bakery', side: 'right'},
    {id: 'p', x: 0.78, y: 0.62, label: ''}, {id: 'q', x: 0.5, y: 1, label: ''}, {id: 's', x: 0.22, y: 0.62, label: ''}
  ], edges: ['h>b', 'b>p', 'p>s', 'p>q', 'q>s', 's>h']};

  GW.addLesson({
    id: '7-1',
    sec: '7.1',
    title: 'Strong Digraphs',

    ideas: [
      {title: 'There and back',
        body: r`
          Uma goes to the bakery by bike. All the streets here are one-way, and the arrows show the direction. The bakery is only one street away. And the way back?`,
        figures: [{graph: BIKE, walker: {at: 'h', path: ['b', 'p', 's', 'h']}, alt: 'One-way streets: an arrow leads from Home to the Bakery, and other arrows lead from the Bakery down, across and up again to Home. The walker goes to the Bakery and comes back the long way.'}],
        after: r`
          Going back along the same street is not allowed, so the shortest way home takes three streets. With arrows, there and back can be two different questions.

          It could be worse. If the last street ran the other way, no arrow would lead to Uma's home, and there would be no way back at all.`},

      {title: 'Digraphs',
        body: r`
          A **digraph** $D$ has a set of vertices and a set of **arcs**, which are ordered pairs $(u, v)$ of distinct vertices, drawn as arrows from $u$ to $v$. Then $u$ is **adjacent to** $v$, and $v$ is **adjacent from** $u$. The **out-degree** $\operatorname{od} v$ counts the arcs leaving $v$, and the **in-degree** $\operatorname{id} v$ counts the arcs entering $v$ (Section 1.4).

          **Theorem 7.1 (First Theorem of Digraph Theory).** If $D$ is a digraph of size $m$, then $\sum \operatorname{od} v = \sum \operatorname{id} v = m$.

          Each arc leaves exactly one vertex and enters exactly one vertex.`,
        figures: [{graph: IDEA1, caption: r`$\operatorname{od} v = 2$, $\operatorname{id} v = 1$`, alt: 'A digraph on u, v, w, x, y with six arcs'}]},

      {title: 'Strong digraphs',
        body: r`
          A **directed path** follows the arcs in their direction. A digraph is **weakly connected** if its underlying graph (forget the directions) is connected, and **strong** (or strongly connected) if for every two vertices $u$ and $v$ there is a directed $u$–$v$ path **and** a directed $v$–$u$ path.

          The **directed distance** $\vec{d}(u, v)$ is the length of a shortest directed $u$–$v$ path. It need not equal $\vec{d}(v, u)$.

          **Theorem 7.3.** A digraph is strong if and only if it has a closed directed walk that contains every vertex.`,
        figures: [
          {graph: WEAK, caption: 'Weakly connected, not strong', small: true, alt: 'Four vertices with the arcs 1 to 2, 2 to 3, 3 to 4 and 1 to 4'},
          {graph: STRONG, caption: 'Strong', small: true, alt: 'A directed 4-cycle with a chord'}
        ]},

      {title: 'Eulerian digraphs',
        body: r`
          An **Eulerian circuit** of a digraph is a closed directed trail that contains every arc.

          **Theorem 7.4.** A nontrivial connected digraph $D$ is Eulerian if and only if $\operatorname{od} v = \operatorname{id} v$ for every vertex $v$.

          This is the directed version of Theorem 6.1: each visit to a vertex uses one arc in and one arc out, so arcs in and arcs out must match.`},

      {title: 'Orientations',
        body: r`
          Directing every edge of a graph $G$ gives an **orientation** of $G$. Can the streets of a town be made one-way so that every place can still reach every other place?

          **Theorem 7.5.** A nontrivial connected graph has a strong orientation if and only if it has no bridge.

          Below is a strong orientation of a 6-cycle with one chord.`,
        figures: [{graph: ORIENTED, walker: {at: 'a', path: ['b', 'c', 'd', 'e', 'f', 'a']}, caption: 'A strong orientation: following the arrows, the walker reaches every vertex and comes back.', alt: 'A 6-cycle a to f directed around, with the chord directed from d to a; the walker goes all the way around'}]}
    ],

    exercises: [
      {id: 'first-theorem', name: 'Counting arcs', type: 'number',
        prompt: r`A digraph has six vertices with out-degrees $2, 1, 3, 0, 2, 1$. What is the sum of the in-degrees?`,
        answer: 9,
        wrong: {
          18: r`For graphs the degrees add up to twice the size. In a digraph, each arc adds 1 to one out-degree and 1 to one in-degree, so each sum equals the size.`,
          6: 'That is the number of vertices. Count arcs instead.'
        },
        hints: ['Each arc leaves one vertex and enters one vertex.'],
        explain: r`The out-degrees add up to $9$, which is the number of arcs. By Theorem 7.1 the in-degrees add up to the same number, $9$.`},

      {id: 'which-strong', name: 'Which are strong?', type: 'multi',
        prompt: 'Which of these digraphs are strong?',
        figures: [
          {graph: A2, caption: 'A', small: true, alt: 'Digraph A'},
          {graph: B2, caption: 'B', small: true, alt: 'Digraph B'},
          {graph: C2, caption: 'C', small: true, alt: 'Digraph C'},
          {graph: D2, caption: 'D', small: true, alt: 'Digraph D'}
        ],
        options: ['A', 'B', 'C', 'D'],
        answer: [0, 3],
        why: {
          1: 'In B no arc enters the top-left vertex, so no other vertex can reach it.',
          2: 'In C the arcs between the triangle and the rest only go one way: from the triangle you can reach the other two vertices, but never come back.'
        },
        missing: 'Another digraph in the list is strong too.',
        hints: ['A strong digraph needs every vertex to have positive in-degree and out-degree. That is necessary, not sufficient.', 'Look for a closed directed walk through every vertex (Theorem 7.3).'],
        explain: r`A is a directed 4-cycle, and D is two directed triangles sharing a vertex: in both, a closed directed walk passes every vertex. B has a vertex with in-degree 0. C has positive in- and out-degrees everywhere, but no arc leads back into the triangle.`},

      {id: 'directed-distance', name: 'Distance there and back', type: 'choice',
        prompt: r`In this digraph, what are $\vec{d}(u, v)$ and $\vec{d}(v, u)$?`,
        figures: [{graph: DIST, caption: 'A digraph', alt: 'A directed 4-cycle u, v, w, x with an extra arc from u to w'}],
        options: [
          r`$\vec{d}(u, v) = 1$ and $\vec{d}(v, u) = 1$`,
          r`$\vec{d}(u, v) = 1$ and $\vec{d}(v, u) = 3$`,
          r`$\vec{d}(u, v) = 3$ and $\vec{d}(v, u) = 1$`,
          r`$\vec{d}(u, v) = 1$ and $\vec{d}(v, u) = 2$`
        ],
        answer: 1,
        why: {
          0: r`There is no arc from $v$ to $u$: the arc between them points from $u$ to $v$.`,
          2: r`The arc $(u, v)$ gives $\vec{d}(u, v) = 1$.`,
          3: r`From $v$, the only arc goes to $w$, then to $x$, then to $u$. The arc $(u, w)$ points the wrong way to help.`
        },
        hints: ['Follow the arrows. From $v$, where can you go first?'],
        explain: r`The arc $(u, v)$ gives $\vec{d}(u, v) = 1$. From $v$ the only directed route to $u$ is $v, w, x, u$, so $\vec{d}(v, u) = 3$. Directed distance is not symmetric.`},

      {id: 'spanning-walk', name: 'A closed spanning walk', type: 'walk',
        prompt: 'This digraph is strong. Trace a closed directed walk that visits every vertex (Theorem 7.3). Vertices may be visited more than once.',
        graph: BOW, alt: 'Two directed triangles c, a, b and c, d, e sharing the vertex c: tap vertices along the arcs',
        note: 'Tap a vertex to start, then follow the arrows one vertex at a time. Finish at your starting vertex. Tap the last vertex to step back.',
        answer: ['c', 'a', 'b', 'c', 'd', 'e', 'c'],
        check(seq, g) {
          if (seq[0] !== seq[seq.length - 1]) return 'Your walk is not closed yet: finish where you started.';
          const miss = g.V.filter(v => !seq.includes(v));
          if (miss.length) return `Your closed walk misses ${miss.map(v => '$' + v + '$').join(', ')}.`;
          return true;
        },
        hints: ['No single cycle contains every vertex. You will pass through $c$ twice.'],
        explain: r`For example $c, a, b, c, d, e, c$. This digraph has no directed cycle through all five vertices, but a closed spanning walk exists because it is strong.`},

      {id: 'orient-strong', name: 'One-way streets', type: 'orient',
        prompt: 'This graph has no bridge. Give every edge a direction so that the digraph is **strong**.',
        graph: TO_ORIENT, alt: 'A 6-cycle a to f with the chords be and cf: tap edges to direct them',
        answer: ['a>b', 'b>c', 'c>d', 'd>e', 'e>f', 'f>a', 'b>e', 'f>c'],
        check(D, G) {
          const p = G.unreachable(D);
          if (p) return `There is no directed path from $${p[0]}$ to $${p[1]}$, so the digraph is not strong.`;
          return true;
        },
        hints: ['Direct the outer 6-cycle all the way round first.', 'Once the 6-cycle is a directed cycle, the chords can point either way.'],
        explain: r`Direct the 6-cycle as $a \to b \to c \to d \to e \to f \to a$; then every vertex reaches every other one along the cycle, whatever the directions of the chords. Theorem 7.5 guarantees a strong orientation for every connected graph without bridges.`},

      {id: 'bridge-proof', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order to prove this direction of Theorem 7.5. Two steps do not belong.',
        claim: r`**Theorem.** If a connected graph $G$ has a bridge, then $G$ has no strong orientation.`,
        steps: [
          {id: 's3', text: r`In $D$ that edge is directed from $u$ to $v$, so a directed path from $v$ to $u$ cannot use it.`},
          {id: 'x1', text: r`A bridge lies on no cycle, so $D$ has no directed cycle.`},
          {id: 's1', text: r`Let $uv$ be a bridge of $G$, and let $D$ be any orientation of $G$; say the bridge is directed from $u$ to $v$.`},
          {id: 's4', text: r`So $D$ has no directed $v$–$u$ path, and $D$ is not strong. Since $D$ was any orientation, $G$ has no strong orientation.`},
          {id: 'x2', text: r`Direct the bridge both ways, so that $u$ and $v$ can reach each other.`},
          {id: 's2', text: r`Every $v$–$u$ path in $G$ uses the edge $uv$, because $u$ and $v$ lie in different components of $G - uv$.`}
        ],
        answers: [['s1', 's2', 's3', 's4'], ['s1', 's3', 's2', 's4']],
        why: {
          x1: 'Other parts of $G$ can still contain directed cycles. What matters is only the direction of the bridge.',
          x2: 'An orientation gives each edge exactly one direction.'
        },
        orderMsg: 'All the right steps are there, but not in a valid order. Choose the bridge and its direction, explain why every route uses it, then conclude.',
        hints: ['Whichever way the bridge points, one of its ends cannot get back to the other.'],
        explain: r`Every route between the two sides of a bridge must cross the bridge, and an orientation lets you cross it in one direction only. So one side can never reach the other.`},

      {id: 'flaw-positive', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** If a digraph $D$ is weakly connected and every vertex has positive out-degree and positive in-degree, then $D$ is strong.`,
        options: [
          r`Let $D$ be weakly connected, with $\operatorname{od} v \ge 1$ and $\operatorname{id} v \ge 1$ for every vertex $v$.`,
          r`From any vertex we can always continue along some arc, because every out-degree is positive.`,
          r`So from any vertex $u$, following arcs, we can reach every other vertex.`,
          r`In the same way, every vertex can be reached from every other vertex.`,
          r`So $D$ is strong.`
        ],
        answer: 2,
        why: {
          0: 'This only sets up notation.',
          1: 'True: a walk never gets stuck. But never getting stuck does not mean going everywhere.',
          3: 'This repeats the error of the line before.',
          4: 'This would follow from the lines before. Look earlier.'
        },
        hints: ['Test the claim on two directed triangles joined by a single arc.'],
        explain: r`A walk that never gets stuck can still go round in circles inside one part of the digraph. Two directed triangles joined by one arc from the first to the second are weakly connected with all in- and out-degrees positive, but no vertex of the second triangle can reach the first.`}
    ]
  });
}

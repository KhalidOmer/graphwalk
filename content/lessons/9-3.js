/* Lesson 9.3 Graph Minors (Chartrand & Zhang, Section 9.3, an Excursion).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const ring = (ids, rad = 0.5, start = -90, label) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    const v = {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
    if (label !== undefined) v.label = label;
    return v;
  });
  const at = (pos, label) => Object.entries(pos).map(([id, [x, y]]) => { const v = {id, x, y}; if (label !== undefined) v.label = label; return v; });

  // Idea 1: contracting a rung of the prism gives the wheel with four spokes.
  const PRISM = {ratio: 0.8, vertices: at({a: [0.5, 0], b: [0, 1], c: [1, 1], d: [0.5, 0.36], e: [0.3, 0.78], f: [0.7, 0.78]}), edges: ['ab', 'bc', 'ac', 'de', 'ef', 'df', 'ad', 'be', 'cf'], highlight: ['ad']};
  const W4 = {ratio: 0.8, vertices: [{id: 'x', x: 0.5, y: 0.5, label: 'ad'}].concat(at({e: [0, 0], f: [1, 0], b: [0, 1], c: [1, 1]})),
    edges: ['x-b', 'x-c', 'x-e', 'x-f', 'bc', 'be', 'cf', 'ef']};
  // Exercise 1: the Petersen graph, unlabelled; contracting its five spokes gives K_5.
  const PET = (() => {
    const V = ring([0, 1, 2, 3, 4].map(i => 'p' + i), 0.5, -90, '').concat(ring([5, 6, 7, 8, 9].map(i => 'p' + i), 0.25, -90, ''));
    const E = [];
    for (let i = 0; i < 5; i++) E.push(`p${i}-p${(i + 1) % 5}`, `p${i}-p${i + 5}`, `p${i + 5}-p${(i + 2) % 5 + 5}`);
    return {square: true, ratio: 1, dots: true, vertices: V, edges: E};
  })();

  GW.addLesson({
    id: '9-3',
    sec: '9.3',
    title: 'Graph Minors',

    ideas: [
      {title: 'Minors',
        body: r`
          To **contract** an edge $uv$, replace $u$ and $v$ by a single new vertex adjacent to every vertex that was adjacent to $u$ or to $v$ (and keep the graph simple: no loops, no repeated edges).

          A graph $H$ is a **minor** of $G$ if $H$ can be obtained from $G$ by deleting vertices, deleting edges, and contracting edges. Every subgraph of $G$ is a minor of $G$, and a minor of a minor of $G$ is a minor of $G$.

          Contracting the edge $ad$ of the prism gives the wheel with four spokes.`,
        figures: [
          {graph: PRISM, caption: r`The prism; contract $ad$`, alt: 'The prism, two triangles abc and def joined by ad, be, cf, with the edge ad marked'},
          {graph: W4, caption: r`The result: a wheel`, alt: 'A vertex ad in the middle joined to b, c, e and f, which form a 4-cycle'}
        ]},

      {title: "Wagner's Theorem",
        body: r`
          Deleting keeps a plane drawing plane, and so does contracting an edge: shrink the edge to a point, pulling its ends together. So **every minor of a planar graph is planar**.

          If $G$ contains a subdivision of $H$, then $H$ is a minor of $G$: contract the paths back to single edges. So by Kuratowski's Theorem, a nonplanar graph has $K_5$ or $K_{3,3}$ as a minor. This gives:

          **Wagner's Theorem.** A graph is planar if and only if neither $K_5$ nor $K_{3,3}$ is a minor of it.

          The converse of "subdivision gives a minor" is false. The Petersen graph has $K_5$ as a minor, but it contains no subdivision of $K_5$.`},

      {title: 'The Graph Minor Theorem',
        body: r`
          Wagner's Theorem describes planar graphs by two **forbidden minors**. This works because planarity is **closed under minors**: a minor of a planar graph is planar. The same is true for embedding on any surface $S_k$.

          **The Graph Minor Theorem (Robertson and Seymour).** In every infinite set of graphs, one graph is a minor of another.

          Its consequence: every property closed under minors is described by a finite list of forbidden minors. For the plane the list is $K_5$ and $K_{3,3}$. For the torus the list is finite too, but nobody knows it: more than 17,000 forbidden minors have been found. The proof of the theorem took Robertson and Seymour a series of twenty papers, written over two decades.`}
    ],

    exercises: [
      {id: 'contract-petersen', name: 'K5 inside the Petersen graph', type: 'contract',
        prompt: r`Contract edges of the Petersen graph until you are left with $K_5$.`,
        graph: PET, alt: 'The Petersen graph, drawn with an outer 5-cycle, an inner five-pointed star and five spokes: tap an edge to contract it',
        answer: ['p0-p5', 'p1-p6', 'p2-p7', 'p3-p8', 'p4-p9'],
        check(cur, A) {
          const n = cur.V.length, m = cur.E.length;
          if (n > 5) return `There are still ${n} vertices; $K_5$ has 5. Keep contracting.`;
          if (n < 5) return `Only ${n} vertices are left, and $K_5$ needs 5. Undo a step.`;
          if (m < 10) return `You have 5 vertices, but only ${m} of the 10 pairs are adjacent, so this is not $K_5$. Undo some steps and choose other edges.`;
          return true;
        },
        hints: ['Each contraction removes one vertex, so you need 5 of them.', 'Try the five spokes, the edges joining the outer cycle to the inner star.'],
        explain: r`Contract the five spokes. Each outer vertex merges with the inner vertex below it; the new vertex keeps the two outer neighbors and the two inner neighbors, and these four are all the other new vertices. So the result is $K_5$, and the Petersen graph is not planar, by Wagner's Theorem.`},

      {id: 'count-contractions', name: 'How many contractions?', type: 'number',
        prompt: r`Using contractions only (no deletions), how many edges of the Petersen graph must be contracted to obtain $K_5$?`,
        answer: 5,
        wrong: {
          10: 'Each contraction merges two vertices into one, so it lowers the order by exactly 1.',
          4: r`After 4 contractions, 6 vertices remain.`,
          15: 'Contracting every edge would leave a single vertex.'
        },
        hints: ['What does one contraction do to the number of vertices?'],
        explain: r`Each contraction lowers the order by 1, and we go from 10 vertices to 5: exactly 5 contractions. The number of edges also drops from 15 to 10, since each contraction of a spoke removes exactly one edge.`},

      {id: 'minors-k33', name: 'Minors of K3,3', type: 'multi',
        prompt: r`Which of these graphs are minors of $K_{3,3}$?`,
        options: [r`$K_4$`, r`$C_6$`, r`$K_{2,3}$`, r`$K_5$`, r`$K_{1,4}$`, 'The Petersen graph'],
        answer: [0, 1, 2, 4],
        why: {
          3: r`A minor never has more edges than the graph: $K_5$ has 10 edges and $K_{3,3}$ only 9.`,
          5: 'A minor never has more vertices than the graph: the Petersen graph has 10, $K_{3,3}$ only 6.'
        },
        missing: 'Another graph in the list is a minor of $K_{3,3}$ as well.',
        hints: [r`Contract one edge of $K_{3,3}$. What is the degree of the new vertex?`],
        explain: r`$C_6$ and $K_{2,3}$ are subgraphs. Contracting one edge $a_1b_1$ gives a vertex of degree 4 joined to a 4-cycle (a wheel), which contains $K_{1,4}$; contracting one more edge of the 4-cycle gives $K_4$. $K_5$ and the Petersen graph are too big.`},

      {id: 'subdivision-minor', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order. Two steps do not belong.',
        claim: r`**Theorem.** If $G$ contains a subgraph that is a subdivision of $H$, then $H$ is a minor of $G$.`,
        steps: [
          {id: 's3', text: r`Each edge of $H$ has become a path in $S$ whose inner vertices have degree 2 in $S$.`},
          {id: 'x1', text: r`Contract every edge of each such path.`},
          {id: 's1', text: r`Let $S$ be a subgraph of $G$ that is a subdivision of $H$.`},
          {id: 's4', text: r`In each such path, contract all the edges but one. The path becomes a single edge, and the result is $H$.`},
          {id: 'x2', text: r`Each vertex of $S$ has the same degree as the corresponding vertex of $H$.`},
          {id: 's2', text: r`Deleting the vertices and edges of $G$ that are not in $S$ shows that $S$ is a minor of $G$.`},
          {id: 's5', text: r`So $H$ is a minor of $S$, and therefore a minor of $G$.`}
        ],
        answers: [['s1', 's2', 's3', 's4', 's5'], ['s1', 's3', 's2', 's4', 's5'], ['s1', 's3', 's4', 's2', 's5']],
        why: {
          x1: r`Contracting every edge of a path merges its two ends, two different vertices of $H$, into one.`,
          x2: 'The vertices added by subdividing have degree 2, and they do not correspond to vertices of $H$.'
        },
        orderMsg: 'All the right steps are there, but not in a valid order. Name $S$ first and finish with the conclusion; describe the paths before contracting them.',
        hints: ['Two operations are needed: deletion (to get down to $S$) and contraction (to shorten the paths).'],
        explain: r`Delete everything outside $S$, then shorten each path of $S$ to one edge by contracting all its edges but one. That turns $S$ back into $H$.`},

      {id: 'flaw-minor', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** The Petersen graph $P$ contains a subdivision of $K_5$.`,
        options: [
          r`Contracting the five spokes of $P$ gives $K_5$, so $K_5$ is a minor of $P$.`,
          r`If $G$ contains a subdivision of $H$, then $H$ is a minor of $G$.`,
          r`So the converse holds as well: since $K_5$ is a minor of $P$, $P$ contains a subdivision of $K_5$.`,
          r`Its five branch vertices have degree 4.`
        ],
        answer: 2,
        why: {
          0: 'True: this is the first exercise.',
          1: 'True: this is the theorem you just proved.',
          3: 'This would be true of a subdivision of $K_5$. The error is earlier.'
        },
        hints: ['Does a theorem imply its converse?'],
        explain: r`A theorem does not imply its converse, and here the converse is false: $P$ is 3-regular, so it has no vertex of degree 4, and no subdivision of $K_5$ can be a subgraph of it. Contraction can create vertices of higher degree; subdivision cannot.`}
    ]
  });
}

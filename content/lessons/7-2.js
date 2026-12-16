/* Lesson 7.2 Tournaments (Chartrand & Zhang, Section 7.2).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const ring = (ids, rad = 0.5, start = -90, label) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    const v = {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
    if (label !== undefined) v.label = label;
    return v;
  });
  const tri = label => [{id: 'a', x: 0.5, y: 0, label}, {id: 'b', x: 0, y: 1, label}, {id: 'c', x: 1, y: 1, label}];

  // Idea 1: the two tournaments of order 3.
  const TRANS3 = {directed: true, square: true, ratio: 1, vertices: tri(''), edges: ['a>b', 'a>c', 'b>c']};
  const CYC3 = {directed: true, square: true, ratio: 1, vertices: tri(''), edges: ['a>b', 'b>c', 'c>a']};
  // Idea 2: the transitive tournament of order 4 (scores 3, 2, 1, 0).
  const TRANS4 = {directed: true, square: true, ratio: 0.8, vertices: [{id: '1', x: 0, y: 0}, {id: '2', x: 1, y: 0}, {id: '3', x: 1, y: 1}, {id: '4', x: 0, y: 1}],
    edges: ['1>2', '1>3', '1>4', '2>3', '2>4', '3>4']};
  // Ideas 3 and exercise 4: a tournament of order 5, with a Hamiltonian path highlighted in the idea.
  const T5edges = ['b>a', 'a>c', 'a>d', 'e>a', 'c>b', 'b>d', 'b>e', 'd>c', 'c>e', 'e>d'];
  const T5 = {directed: true, square: true, ratio: 0.85, vertices: ring(['a', 'b', 'c', 'd', 'e']), edges: T5edges};
  // Exercise 5: a tournament of order 6.
  const T6 = {directed: true, square: true, ratio: 0.85, vertices: ring(['a', 'b', 'c', 'd', 'e', 'f']),
    edges: ['b>a', 'c>a', 'd>a', 'e>a', 'a>f', 'c>b', 'b>d', 'e>b', 'b>f', 'd>c', 'c>e', 'f>c', 'e>d', 'd>f', 'e>f']};
  const T6D = {V: T6.vertices.map(v => v.id), A: T6.edges};
  // Exercises 2 and 3: K4 to orient.
  const K4 = {square: true, ratio: 0.8, vertices: [{id: 'a', x: 0, y: 0}, {id: 'b', x: 1, y: 0}, {id: 'c', x: 1, y: 1}, {id: 'd', x: 0, y: 1}], edges: ['ab', 'bc', 'cd', 'ad', 'ac', 'bd']};

  GW.addLesson({
    id: '7-2',
    sec: '7.2',
    title: 'Tournaments',

    ideas: [
      {title: 'Tournaments',
        body: r`
          A **tournament** is an orientation of a complete graph: between every two vertices there is exactly one arc. Think of a round-robin competition in which every two players meet once and there are no draws: the arc points from the winner to the loser, and the out-degree of a player is their number of wins, their **score**.

          Up to isomorphism there are two tournaments of order 3: the transitive triangle and the directed 3-cycle.`,
        figures: [
          {graph: TRANS3, caption: 'Transitive', small: true, alt: 'Three vertices: the top beats both others, and the left beats the right'},
          {graph: CYC3, caption: 'A directed 3-cycle', small: true, alt: 'Three vertices, each beating the next around the triangle'}
        ]},

      {title: 'Transitive tournaments',
        body: r`
          A tournament is **transitive** if whenever $u \to v$ and $v \to w$, also $u \to w$: if $u$ beat $v$ and $v$ beat $w$, then $u$ beat $w$. The players can then be ranked, with each player beating everyone below them, and the scores are $n - 1, n - 2, \dots, 1, 0$.

          **Theorem 7.6.** A tournament is transitive if and only if it contains no (directed) cycle.

          Up to isomorphism there is exactly one transitive tournament of each order.`,
        figures: [{graph: TRANS4, caption: 'The transitive tournament of order 4', alt: 'Vertex 1 beats 2, 3 and 4; vertex 2 beats 3 and 4; vertex 3 beats 4'}]},

      {title: 'Winners and rankings',
        body: r`
          **Theorem 7.7.** If $u$ is a vertex of largest out-degree in a tournament, then $\vec{d}(u, v) \le 2$ for every vertex $v$.

          So a player with the most wins either beat each other player, or beat someone who beat them. (Such a vertex is sometimes called a **king**.)

          **Theorem 7.8.** Every tournament has a Hamiltonian path.

          So the players can always be listed so that each one beat the next, even when the results are full of upsets. The highlighted path below is one such list.`,
        figures: [{graph: T5, walker: {at: 'b', path: ['a', 'd', 'c', 'e']}, caption: r`A Hamiltonian path $b, a, d, c, e$`, alt: 'A tournament on five vertices; the walker goes along the path b, a, d, c, e'}]},

      {title: 'Strong tournaments',
        body: r`
          **Theorem 7.9.** Every vertex of a nontrivial strong tournament lies on a directed triangle.

          **Theorem 7.10.** A nontrivial tournament is Hamiltonian (has a directed Hamiltonian cycle) if and only if it is strong.

          **Theorem 7.11.** Every strong tournament of order at least 4 has a vertex whose deletion leaves a strong tournament.

          Compare Theorem 7.10 with Section 6.2: for graphs no simple test for Hamiltonian cycles is known, but for tournaments it is simply strong connectivity.`}
    ],

    exercises: [
      {id: 'count-t4', name: 'Tournaments of order 4', type: 'number',
        prompt: 'How many tournaments of order 4 are there, up to isomorphism?',
        answer: 4,
        wrong: {
          64: r`$2^6 = 64$ counts the tournaments on four **labelled** vertices. Many of them are isomorphic.`,
          2: 'There are two of order 3. Order 4 has more: sort them by their score sequences.',
          3: 'Sort them by score sequence: one score sequence belongs to two different tournaments.'
        },
        hints: ['Sort by score sequence. The scores add up to $\\binom{4}{2} = 6$.', 'The possible score sequences are $3,2,1,0$; $3,1,1,1$; $2,2,2,0$; and $2,2,1,1$.'],
        explain: r`The score sequences are $(3,2,1,0)$, the transitive tournament; $(3,1,1,1)$, one vertex beating a directed triangle; $(2,2,2,0)$, a directed triangle beating one vertex; and $(2,2,1,1)$, the strong tournament with a Hamiltonian cycle. Each sequence belongs to exactly one tournament, so there are 4.`},

      {id: 'orient-transitive', name: 'A transitive tournament', type: 'orient',
        prompt: r`Direct every edge of $K_4$ so that the tournament is **transitive**.`,
        graph: K4, alt: 'K4 on a, b, c, d: tap edges to direct them',
        answer: ['a>b', 'a>c', 'a>d', 'b>c', 'b>d', 'c>d'],
        check(D, G) {
          const c = G.cycle(D);
          if (c) return `Your tournament has the directed cycle ${c.concat([c[0]]).map(v => '$' + v + '$').join(' → ')}, so it is not transitive (Theorem 7.6).`;
          return true;
        },
        hints: ['Rank the players $a, b, c, d$; every arc goes from the higher-ranked player to the lower one.'],
        explain: r`Rank the vertices, for example $a, b, c, d$, and direct every edge from the earlier vertex to the later one. There is then no directed cycle, so by Theorem 7.6 the tournament is transitive.`},

      {id: 'orient-strong', follows: true, name: 'A strong tournament', type: 'orient',
        prompt: r`Now direct every edge of $K_4$ so that the tournament is **strong**.`,
        graph: K4, alt: 'K4 on a, b, c, d: tap edges to direct them',
        answer: ['a>b', 'b>c', 'c>d', 'd>a', 'a>c', 'b>d'],
        check(D, G) {
          const p = G.unreachable(D);
          if (p) return `There is no directed path from $${p[0]}$ to $${p[1]}$, so your tournament is not strong.`;
          return true;
        },
        hints: ['By Theorem 7.10, a strong tournament has a Hamiltonian cycle. Direct the outer 4-cycle all the way round first.'],
        explain: r`Direct the 4-cycle $a \to b \to c \to d \to a$; the diagonals can then point either way. The tournament has a Hamiltonian cycle, so it is strong (Theorem 7.10).`},

      {id: 'ham-path', name: 'Line them up', type: 'walk',
        prompt: 'Trace a Hamiltonian path in this tournament: list all five players so that each one beat the next.',
        graph: T5, alt: 'A tournament on a, b, c, d, e: tap vertices along the arcs',
        note: 'Tap a vertex to start, then follow the arrows one vertex at a time, visiting each vertex once. Tap the last vertex to step back.',
        answer: ['b', 'a', 'd', 'c', 'e'],
        check(seq, g) {
          const rep = seq.find((x, i) => seq.indexOf(x) !== i);
          if (rep) return `Your walk visits $${rep}$ twice. A Hamiltonian path visits each vertex once.`;
          if (seq.length < g.V.length) return `Your path visits ${seq.length} of the ${g.V.length} vertices.`;
          return true;
        },
        hints: ['Start with the player with the most wins.', 'If a path gets stuck, a missing vertex can be squeezed in between two consecutive vertices of the path (that is the proof of Theorem 7.8).'],
        explain: r`For example $b, a, d, c, e$: $b$ beat $a$, $a$ beat $d$, $d$ beat $c$ and $c$ beat $e$. Theorem 7.8 promises such a list in every tournament.`},

      {id: 'king', name: 'Within two steps', type: 'pick', pick: 'vertices',
        prompt: 'Tap one vertex that reaches every other vertex by a directed path of length at most 2.',
        graph: T6, alt: 'A tournament on a to f: tap a vertex',
        answer: ['e'],
        check(sel, A, V) {
          if (sel.length !== 1) return 'Tap just one vertex.';
          const u = sel[0], d = GW.D.dists(T6D, u);
          const far = V.find(v => d[v] == null || d[v] > 2);
          if (far) return `From $${u}$, the vertex $${far}$ ${d[far] == null ? 'cannot be reached at all' : `needs ${d[far]} steps`}.`;
          return true;
        },
        hints: ['Theorem 7.7: a vertex with the largest out-degree always works.', 'Count the out-degrees: one vertex has out-degree 4.'],
        explain: r`Vertex $e$ has the largest out-degree, 4: it beats $a$, $b$, $d$ and $f$, and reaches $c$ through $d$. So $e$ works, by Theorem 7.7. Vertices $c$ and $d$ work too. But $b$ does not, even though it also has out-degree 3: every directed path from $b$ to $e$ has length at least 3. Theorem 7.7 only guarantees the top scorers.`},

      {id: 'ham-path-proof', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order to prove Theorem 7.8. Two steps do not belong.',
        claim: r`**Theorem 7.8.** Every tournament has a Hamiltonian path.`,
        steps: [
          {id: 's3', text: r`If $w \to v_1$, then $w, v_1, \dots, v_k$ is a longer directed path; so $v_1 \to w$. In the same way, if $v_k \to w$ the path could be extended at the end; so $w \to v_k$.`},
          {id: 'x1', text: r`The vertex of largest out-degree beats everyone else, so it can be placed first.`},
          {id: 's1', text: r`Let $T$ be a tournament, and let $P = v_1, v_2, \dots, v_k$ be a longest directed path in $T$.`},
          {id: 's5', text: r`Then $v_1, \dots, v_{i-1}, w, v_i, \dots, v_k$ is a directed path longer than $P$, a contradiction. So $P$ contains every vertex.`},
          {id: 'x2', text: r`Every tournament is strong, so it has a Hamiltonian cycle; deleting one arc of it gives a Hamiltonian path.`},
          {id: 's4', text: r`Let $i$ be the first index with $w \to v_i$. Then $i \ge 2$, and $v_{i-1} \to w$.`},
          {id: 's2', text: r`Suppose some vertex $w$ is not on $P$.`}
        ],
        answers: [['s1', 's2', 's3', 's4', 's5']],
        why: {
          x1: 'A vertex of largest out-degree need not beat everyone: in a directed triangle every vertex has out-degree 1.',
          x2: 'Not every tournament is strong: a transitive tournament has no cycle at all.'
        },
        orderMsg: 'All the right steps are there, but not in a valid order. Take a longest path, suppose a vertex is missing, look at its arcs to the two ends, then squeeze it in.',
        hints: ['Take a longest path and suppose a vertex $w$ is missing. Where could $w$ be inserted?'],
        explain: r`A missing vertex $w$ loses to the first vertex of the path and beats the last one, so somewhere along the path the results switch from "beats $w$" to "loses to $w$". Inserting $w$ at that switch gives a longer path.`},

      {id: 'tournament-facts', name: 'True or false?', type: 'multi',
        prompt: 'Which statements are true for every tournament $T$ of order $n \\ge 3$?',
        options: [
          r`$T$ has a Hamiltonian cycle.`,
          r`$T$ is transitive if and only if it has no directed cycle.`,
          r`If $T$ is strong, every vertex lies on a directed triangle.`,
          r`At most one vertex of $T$ has out-degree $n - 1$.`,
          r`A vertex of largest out-degree beats every other vertex.`
        ],
        answer: [1, 2, 3],
        why: {
          0: 'A transitive tournament has no cycle at all. By Theorem 7.10, only strong tournaments are Hamiltonian.',
          4: 'In a directed 3-cycle, every vertex has the largest out-degree, 1, and none beats both others.'
        },
        missing: 'At least one more statement is true.',
        hints: ['If two vertices both had out-degree $n - 1$, which of them won their game?'],
        explain: r`Theorems 7.6 and 7.9 give the second and third statements. Two vertices of out-degree $n - 1$ would each have beaten the other, which is impossible. Transitive tournaments show that not every tournament is Hamiltonian.`},

      {id: 'flaw-no-loser', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** If no vertex of a tournament $T$ has out-degree 0, then $T$ is strong.`,
        options: [
          r`Let $T$ be a tournament in which every vertex has out-degree at least 1.`,
          r`Let $u$ and $v$ be two vertices. We look for a directed $u$–$v$ path.`,
          r`If $u \to v$, the arc itself is such a path.`,
          r`If $v \to u$, then $u$ beats some vertex $w$, and $w$ beats $v$, so $u, w, v$ is a directed path.`,
          r`So every vertex can reach every other vertex, and $T$ is strong.`
        ],
        answer: 3,
        why: {
          0: 'This only sets up notation.',
          1: 'This is what has to be shown.',
          2: 'An arc is a directed path of length 1.',
          4: 'This would follow from the lines before. Look earlier.'
        },
        hints: ['Why should $w$ beat $v$? Try two directed triangles, with every player of the first beating every player of the second.'],
        explain: r`Nothing forces $w$ to beat $v$. Take two directed triangles and let every vertex of the first beat every vertex of the second. Every vertex has out-degree at least 1, but no vertex of the second triangle can reach the first, so the tournament is not strong.`}
    ]
  });
}

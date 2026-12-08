/* Lesson 13.3 Exploration: Lights Out (Chartrand & Zhang, Section 13.3). Optional.
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const ring = (ids, rad = 0.5, start = -90) => ids.map((id, k) => {
    const a = (start + 360 * k / ids.length) * Math.PI / 180;
    return {id: String(id), x: 0.5 + rad * Math.cos(a), y: 0.5 + rad * Math.sin(a)};
  });
  const C5 = {square: true, ratio: 0.8, vertices: ring(['a', 'b', 'c', 'd', 'e'], 0.45), edges: ['ab', 'bc', 'cd', 'de', 'ae']};
  const GRID = {square: true, ratio: 0.8, vertices: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i'].map((id, k) => ({id, x: 0.1 + 0.4 * (k % 3), y: 0.1 + 0.4 * Math.floor(k / 3)})),
    edges: ['ab', 'bc', 'de', 'ef', 'gh', 'hi', 'ad', 'dg', 'be', 'eh', 'cf', 'fi']};
  const PET = {square: true, ratio: 0.9, vertices: ring(['a', 'b', 'c', 'd', 'e'], 0.5).concat(ring(['f', 'g', 'h', 'i', 'j'], 0.25)),
    edges: ['ab', 'bc', 'cd', 'de', 'ae', 'af', 'bg', 'ch', 'di', 'ej', 'fh', 'hj', 'gj', 'gi', 'fi']};
  // The vertices pressed an odd number of times: the presses that count.
  const net = presses => { const c = {}; presses.forEach(v => { c[v] = (c[v] || 0) + 1; }); return Object.keys(c).filter(v => c[v] % 2).sort(); };
  const left = on => `${on.length === 1 ? 'One light is' : on.length + ' lights are'} still on.`;

  GW.addLesson({
    id: '13-3',
    sec: '13.3',
    title: 'Exploration: Lights Out',

    ideas: [
      {title: 'The game',
        body: r`
          **Lights Out** is a handheld game sold by Tiger Electronics from 1995. It has a $5 \times 5$ grid of lit buttons. Pressing a button switches it and the buttons directly above, below, left and right of it: lit ones go dark and dark ones light up. The aim is to switch every light off.

          The game works on any graph $G$. Every vertex has a light, and **pressing** a vertex $v$ switches the light at every vertex of the closed neighborhood $N[v]$: $v$ itself and its neighbors. The original game is played on the $5 \times 5$ grid graph.`},

      {title: 'A solution is a set of vertices',
        body: r`
          Two observations make the game much simpler.

          - The **order** of the presses does not matter: the light at $u$ ends up on or off according to how many times it was switched, and that is the number of presses at vertices of $N[u]$.
          - Pressing a vertex **twice** is the same as not pressing it.

          So a solution is just a set $S$ of vertices, each pressed once. Starting with every light on, $S$ switches every light off exactly when **every** closed neighborhood contains an odd number of vertices of $S$:
          $$|N[u] \cap S| \text{ is odd for every vertex } u.$$
          Such a set is called an **odd dominating set**. It is a dominating set in the sense of 13.1, since $|N[u] \cap S| \ge 1$ for every $u$, with an extra parity condition.`},

      {title: 'Can the lights always be switched off?',
        body: r`
          Not from every starting position. On $K_2$ with one light on, each press switches both lights, so one light is always on.

          From the position where **every** light is on, though, the answer is always yes. Klaus Sutner proved in 1989 that **every graph has an odd dominating set**. You will put the steps of a proof in order below; it is a neat piece of linear algebra over $\mathbb{Z}_2$.

          On the $5 \times 5$ board, exactly one starting position in four can be switched off. On the $3 \times 3$ board every starting position can.`}
    ],

    exercises: [
      {id: 'c5', name: 'Lights out on a cycle', type: 'lights',
        prompt: r`Every light on $C_5$ is on. Switch them all off.`,
        graph: C5, alt: 'The 5-cycle a, b, c, d, e with every light on',
        answer: ['a', 'b', 'c', 'd', 'e'],
        hints: ['Each press switches three lights, and the order does not matter.', 'Every vertex lies in exactly three closed neighborhoods.'],
        explain: r`Press every vertex once. Each light is switched three times, once for each vertex of its closed neighborhood, and 3 is odd. This is the only solution: on $C_5$ the set of all five vertices is the only odd dominating set.`},

      {id: 'grid', name: 'The 3 × 3 board', type: 'lights',
        prompt: r`This is Lights Out on a $3 \times 3$ board, with every light on. Switch them all off.`,
        graph: GRID, alt: 'The 3 by 3 grid graph: rows a, b, c; d, e, f; g, h, i; every light on',
        answer: ['a', 'c', 'e', 'g', 'i'],
        hints: ['Try a pattern with the same symmetry as the board.', 'Press the four corners first. Which lights are still on?'],
        explain: r`Press the four corners and the center. A corner is switched once (by itself). A side vertex such as $b$ is switched three times (by $a$, $c$ and $e$). The center is switched once (by itself). On the $3 \times 3$ board this is the only solution.`},

      {id: 'why-order', name: 'Choose the reason', type: 'choice',
        prompt: 'Why does the order in which you press the vertices not matter?',
        options: [
          r`Whether the light at $u$ ends up on depends only on how many times it was switched, which is the number of presses at vertices of $N[u]$; changing the order does not change that number.`,
          r`Each vertex can only be pressed once.`,
          r`Pressing two adjacent vertices always switches the same lights in either order, but pressing two non-adjacent vertices does not.`,
          r`Every light is switched by exactly one press.`
        ],
        answer: 0,
        why: {1: 'You may press a vertex as often as you like; pressing it twice just undoes the first press.', 2: 'Any two presses commute, adjacent or not.', 3: 'A light is switched by every press in its closed neighborhood, which can be several.'},
        explain: r`Switching a light is its own inverse, and different switchings commute. So only the number of presses at each vertex matters, and only its parity: a solution is a set of vertices.`},

      {id: 'petersen', name: 'As few presses as possible', type: 'lights',
        prompt: r`Every light on the Petersen graph is on. Switch them all off with **as few presses as you can**.`,
        graph: PET, alt: 'The Petersen graph: outer 5-cycle a, b, c, d, e, inner star f, g, h, i, j, with spokes af, bg, ch, di, ej; every light on',
        answer: ['a', 'c', 'g'],
        check(on, presses) {
          if (on.length) return left(on) + ' Remember that pressing a vertex twice undoes the first press.';
          const S = net(presses);
          if (S.length > 3) return `All the lights are off, using ${S.length} vertices (presses that cancel out do not count). It can be done with fewer.`;
          return true;
        },
        hints: ['Each press switches exactly 4 lights. How many presses must you make, at least?', 'Try pressing the three neighbors of one vertex.'],
        explain: r`Press the three neighbors of any vertex $v$, for example $a$, $c$ and $g$, the neighbors of $b$. The light at $v$ is switched three times. Each neighbor of $v$ is switched once (by itself; two neighbors of $v$ are not adjacent, since $P$ has no triangles). Each of the six vertices at distance 2 from $v$ has exactly one neighbor in $N(v)$, since $P$ has no 4-cycles. Every light is switched an odd number of times.`},

      {id: 'why-three', name: 'Choose the reason', type: 'choice',
        prompt: r`Why can't the Petersen graph be switched off with fewer than 3 presses?`,
        options: [
          r`Each press switches exactly 4 lights, so 2 presses switch at most 8 lights, and all 10 lights must be switched at least once.`,
          r`Each press switches exactly 4 lights, and 10 is not a multiple of 4.`,
          r`The Petersen graph has girth 5.`,
          r`The Petersen graph is not Hamiltonian.`
        ],
        answer: 0,
        why: {
          1: 'A light may be switched more than once: with 3 presses, 12 switchings cover 10 lights, one of them switched three times. And this would rule out 3 presses too.',
          2: 'Girth 5 explains why pressing the three neighbors of a vertex works, not why fewer presses fail.',
          3: 'Hamiltonian cycles have nothing to do with this.'
        },
        explain: r`Every light is on, so every light must be switched an odd number of times, at least once. A press switches $|N[v]| = 4$ lights, so $|S|$ presses switch at most $4|S|$ lights: $4|S| \ge 10$ gives $|S| \ge 3$. (Equivalently: a set that switches every light off is a dominating set, and $\gamma(P) = 3$.)`},

      {id: 'sutner-proof', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order to prove the theorem. Two steps do not belong.',
        claim: r`**Theorem (Sutner).** On every graph $G$, the position with every light on can be switched off.`,
        steps: [
          {id: 's3', text: r`Let $My = 0$. Working mod 2, $0 = y^{T}My = \sum_{u,v} M_{uv}\,y_u y_v = \sum_v y_v + 2\sum_{u < v} M_{uv}\,y_u y_v = \sum_v y_v$, using $M_{vv} = 1$ and $y_v^2 = y_v$.`},
          {id: 'x1', text: r`Since $M$ is invertible, $Mx = \mathbf{1}$ has exactly one solution.`},
          {id: 's1', text: r`Let $M = A + I$ over $\mathbb{Z}_2$, where $A$ is the adjacency matrix. If $x$ is the characteristic vector of $S$, then $(Mx)_u = |N[u] \cap S| \bmod 2$, so we need $x$ with $Mx = \mathbf{1}$.`},
          {id: 's4', text: r`So $y \cdot \mathbf{1} = 0$ for every $y$ with $My = 0$. Hence $\mathbf{1}$ is in the column space of $M$, and some $S$ switches every light off.`},
          {id: 'x2', text: r`Pressing every vertex once switches every light an odd number of times.`},
          {id: 's2', text: r`$M$ is symmetric, so its column space is exactly the set of vectors orthogonal to every $y$ with $My = 0$.`}
        ],
        answers: [['s1', 's2', 's3', 's4'], ['s1', 's3', 's2', 's4']],
        why: {
          x1: 'M need not be invertible: on C6 several sets work, and on K2 a position with one light on cannot be switched off.',
          x2: 'On the path a, b, c, pressing every vertex switches the light at a twice (by a and b), so it stays on.'
        },
        orderMsg: 'All the right steps are there, but not in a valid order.',
        hints: ['First turn the game into a system of linear equations mod 2.', 'Which vectors $b$ make $Mx = b$ solvable? Use the null space.'],
        explain: r`For any matrix, the column space is the set of vectors orthogonal to the null space of the transpose; here $M^{T} = M$. The key computation is that $y^{T}My$ counts the entries of $y$ mod 2, because every diagonal entry of $M$ is 1 and the off-diagonal terms come in equal pairs.`},

      {id: 'flaw-any', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** On every graph, every starting position can be switched off.`,
        options: [
          r`Let $L$ be the set of vertices whose light is on, and press each vertex of $L$ once.`,
          r`The light at a vertex $u$ is switched once for each pressed vertex in $N[u]$.`,
          r`So each lit vertex is switched exactly once and goes off, and each dark vertex is not switched at all.`,
          r`Hence every light is off.`
        ],
        answer: 2,
        why: {
          0: 'Pressing a chosen set of vertices is allowed.',
          1: 'This is how the game works.',
          3: 'This would follow from the line before. Look earlier.'
        },
        hints: ['Try the claim on $K_2$ with one light on.', 'What happens to a dark vertex that is adjacent to a lit one?'],
        explain: r`A lit vertex is also switched by each lit neighbor, and a dark vertex is switched by each lit neighbor. On $K_2$ with one light on, pressing the lit vertex switches both lights, leaving the other one on; pressing either vertex always switches both, so one light stays on whatever you do.`}
    ]
  });
}

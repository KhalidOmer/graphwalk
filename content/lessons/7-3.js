/* Lesson 7.3 Excursion: Decision-Making (Chartrand & Zhang, Section 7.3). Optional.
   The content here is a reconstruction (majority voting and tournaments) to be checked against the book.
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  const sq = (ids) => [{id: ids[0], x: 0, y: 0}, {id: ids[1], x: 1, y: 0}, {id: ids[2], x: 1, y: 1}, {id: ids[3], x: 0, y: 1}];

  // Idea 1: Condorcet's paradox, a cyclic triangle.
  const CYC = {directed: true, square: true, ratio: 0.7, vertices: [{id: 'a', x: 0.5, y: 0}, {id: 'b', x: 1, y: 0.85}, {id: 'c', x: 0, y: 0.85}], edges: ['a>b', 'b>c', 'c>a']};

  // Exercise 1: three voters rank four candidates.
  const VOTERS = [['a', 'b', 'c', 'd'], ['b', 'c', 'd', 'a'], ['c', 'a', 'd', 'b']];
  const prefers = (x, y) => VOTERS.filter(v => v.indexOf(x) < v.indexOf(y)).length;
  const K4 = {square: true, ratio: 0.8, vertices: sq(['a', 'b', 'c', 'd']), edges: [['a', 'b'], ['a', 'c'], ['a', 'd'], ['b', 'c'], ['b', 'd'], ['c', 'd']]};
  const majority = K4.edges.map(([x, y]) => prefers(x, y) >= 2 ? x + '>' + y : y + '>' + x);
  const ranking = v => v.map(x => '$' + x + '$').join(' > ');
  // Exercise 2: the majority tournament, drawn.
  const MAJ = {directed: true, square: true, ratio: 0.8, vertices: sq(['a', 'b', 'c', 'd']), edges: majority};

  // Landau's condition for a nondecreasing sequence.
  const landau = s => { const t = s.slice().sort((x, y) => x - y); let sum = 0; for (let k = 1; k <= t.length; k++) { sum += t[k - 1]; if (sum < k * (k - 1) / 2) return false; } return sum === t.length * (t.length - 1) / 2; };
  GW.landau = landau;

  GW.addLesson({
    id: '7-3',
    sec: '7.3',
    title: 'Excursion: Decision-Making',

    ideas: [
      {title: 'Majority rule',
        body: r`
          A committee must choose among several candidates, and each member ranks them. Compare the candidates two at a time: draw an arc from $x$ to $y$ when a majority of the members prefer $x$ to $y$. With an odd number of members and no ties, this gives a tournament (7.2), the **majority tournament**.

          A candidate who beats every other one, a vertex of out-degree $n - 1$, is a **Condorcet winner**. There need not be one. In **Condorcet's paradox** (1785), three members rank three candidates as $a > b > c$, $b > c > a$ and $c > a > b$. Then $a$ beats $b$, $b$ beats $c$ and $c$ beats $a$, each by 2 votes to 1: majority preference goes round in a cycle.`,
        figures: [{graph: CYC, caption: 'The majority tournament of Condorcet\'s paradox', alt: 'A directed triangle: a to b, b to c, c to a'}]},

      {title: 'Every tournament can happen',
        body: r`
          How bad can it get? **McGarvey's theorem (1953).** Every tournament is the majority tournament of some group of voters.

          So any pattern of cycles can arise from honest rankings. Ranking the candidates by a Hamiltonian path (every tournament has one, Theorem 7.8) does not settle the matter either: the path is unique exactly when the tournament is transitive, that is, when there is no cycle at all.`},

      {title: 'Score sequences',
        body: r`
          The **score** of a vertex is its out-degree: the number of opponents it beats. A tournament of order $n$ has $\binom{n}{2}$ arcs, so its scores add up to $\binom{n}{2}$.

          **Landau's theorem (1953).** A sequence of integers $s_1 \le s_2 \le \dots \le s_n$ is the score sequence of a tournament if and only if
          $$s_1 + s_2 + \dots + s_k \ge \binom{k}{2} \quad\text{for each } k, \text{ with equality for } k = n.$$

          For instance, $1, 1, 1, 3$ is a score sequence (a player who beats everyone, and a cycle of three), but $0, 0, 3, 3$ is not: two players with score 0 must have played each other, and one of them won.`}
    ],

    exercises: [
      {id: 'majority', name: 'The majority tournament', type: 'orient',
        prompt: `Three voters rank the candidates as follows. Orient each edge from the candidate preferred by a majority.\n\n- Voter 1: ${ranking(VOTERS[0])}\n- Voter 2: ${ranking(VOTERS[1])}\n- Voter 3: ${ranking(VOTERS[2])}`,
        graph: K4, alt: 'The complete graph on a, b, c, d: tap an edge to give it a direction',
        answer: majority,
        check(D) {
          const wrong = D.A.find(a => !majority.includes(a));
          if (wrong) { const [x, y] = wrong.split('>'); return `You have $${x}$ beating $${y}$, but only ${prefers(x, y)} of the 3 voters rank $${x}$ above $${y}$.`; }
          return true;
        },
        hints: ['Take one pair at a time and count how many of the three rankings put the first candidate higher.'],
        explain: r`$a$ beats $b$ and $d$; $b$ beats $c$ and $d$; $c$ beats $a$ and $d$ (all three voters put $c$ above $d$). So $a \to b \to c \to a$ is a cycle, and $d$ loses to everyone.`},

      {id: 'condorcet', name: 'A Condorcet winner?', type: 'choice',
        prompt: 'Here is the majority tournament from the previous exercise. Is there a Condorcet winner?',
        figures: [{graph: MAJ, alt: 'The majority tournament: a to b, b to c, c to a, and a, b, c each to d'}],
        options: [
          r`No: $a$ beats $b$, $b$ beats $c$ and $c$ beats $a$, so each of $a, b, c$ loses once, and $d$ loses to everyone.`,
          r`Yes, $c$: all three voters prefer $c$ to $d$.`,
          r`Yes, $a$: it is first in Voter 1's ranking.`,
          r`No, because $d$ loses to everyone.`
        ],
        answer: 0,
        why: {
          1: r`Beating one candidate is not enough: $c$ loses to $b$.`,
          2: 'A Condorcet winner must beat each other candidate by a majority, and a loses to c.',
          3: r`That $d$ loses to everyone makes $d$ a "Condorcet loser". It says nothing about whether someone beats everyone.`
        },
        explain: r`A Condorcet winner needs score 3. Here $a$, $b$ and $c$ have score 2 and $d$ has score 0, so there is none.`},

      {id: 'scores', name: 'Score sequences', type: 'multi',
        prompt: 'Which of these are score sequences of tournaments?',
        options: [r`$0, 1, 2, 3$`, r`$1, 1, 1, 3$`, r`$0, 0, 3, 3$`, r`$2, 2, 2, 2, 2$`, r`$0, 1, 1, 4, 4$`, r`$1, 1, 2, 3, 3$`],
        answer: [0, 1, 3, 5],
        why: {
          2: r`$0 + 0 < \binom{2}{2} = 1$: the two players with score 0 played each other, and one of them won.`,
          4: r`$0 + 1 + 1 < \binom{3}{2} = 3$: the three weakest players play 3 games among themselves, so they win at least 3.`
        },
        missing: 'Another sequence in the list is a score sequence as well. Check each partial sum.',
        hints: [r`Check the total first: it must be $\binom{n}{2}$. Then check each partial sum.`],
        explain: r`The sums of the $k$ smallest scores must be at least $0, 1, 3, 6, 10$ for $k = 1, \dots, 5$, with equality at the end. $0, 1, 2, 3$ is the transitive tournament, and $2, 2, 2, 2, 2$ is a tournament of order 5 in which everyone wins twice.`},

      {id: 'sum7', name: 'Adding up the scores', type: 'number',
        prompt: r`What do the scores of a tournament of order 7 add up to?`,
        answer: 21,
        wrong: {42: 'Each game produces one win, not two.', 49: 'A player does not play against itself.', 6: 'That is the largest possible single score.'},
        hints: ['Every pair of players meets exactly once, and each game gives one win.'],
        explain: r`There are $\binom{7}{2} = 21$ games, and each gives exactly one win.`},

      {id: 'landau-proof', name: 'Order the proof', type: 'order', distractors: true,
        prompt: "Put the steps in order to prove the easy half of Landau's theorem. Two steps do not belong.",
        claim: r`**Theorem.** If $s_1 \le \dots \le s_n$ is the score sequence of a tournament, then $s_1 + \dots + s_k \ge \binom{k}{2}$ for each $k$, with equality for $k = n$.`,
        steps: [
          {id: 's3', text: r`So the players of $X$ have at least $\binom{k}{2}$ wins between them: $s_1 + \dots + s_k \ge \binom{k}{2}$.`},
          {id: 'x1', text: r`Each player of $X$ beats every player outside $X$.`},
          {id: 's1', text: r`Fix $k$ and let $X$ be the $k$ players with scores $s_1, \dots, s_k$.`},
          {id: 's4', text: r`For $k = n$, every win comes from one of the $\binom{n}{2}$ games, so the sum is exactly $\binom{n}{2}$.`},
          {id: 'x2', text: r`So the players of $X$ win exactly $\binom{k}{2}$ games in total.`},
          {id: 's2', text: r`The players of $X$ play $\binom{k}{2}$ games among themselves, and each of these games is won by a player of $X$.`}
        ],
        answers: [['s1', 's2', 's3', 's4']],
        why: {
          x1: 'Nothing says so; players of X may lose to players outside X.',
          x2: r`They may also win games against players outside $X$, so $\binom{k}{2}$ is only a lower bound.`
        },
        orderMsg: 'All the right steps are there, but not in a valid order.',
        hints: ['How many games do k players play among themselves?'],
        explain: r`Any $k$ players play $\binom{k}{2}$ games among themselves, and each of those wins counts toward their scores. Landau proved that these conditions are also sufficient.`},

      {id: 'flaw-winner', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** In every tournament, a player with the most wins beat every other player.`,
        options: [
          r`Let $x$ be a player with the largest score.`,
          r`Suppose $x$ lost to some player $y$.`,
          r`Then $y$ has more wins than $x$.`,
          r`This contradicts the choice of $x$, so $x$ beat everyone.`
        ],
        answer: 2,
        why: {
          0: 'Every tournament has such a player.',
          1: 'This sets up a proof by contradiction.',
          3: 'This would follow from the line before. Look earlier.'
        },
        hints: ['Look back at the majority tournament of the first exercise.'],
        explain: r`Beating $x$ is only one win for $y$; $y$ can lose its other games. In the first exercise $a$, $b$ and $c$ all have the largest score, 2, and none beats everyone. What is true is Theorem 7.7: a player with the largest score beats every other player directly or through one intermediate player.`}
    ]
  });
}

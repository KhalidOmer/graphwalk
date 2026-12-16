/* Lesson 11.4 Excursion: Erdős Numbers (Chartrand & Zhang, Section 11.4). Optional.
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  // A small, made-up collaboration graph. E is Erdős.
  const COLLAB = {ratio: 0.7, colors: {E: 2}, vertices: [
      {id: 'E', x: 0.03, y: 0.5}, {id: 'a', x: 0.22, y: 0.1}, {id: 'b', x: 0.22, y: 0.5}, {id: 'c', x: 0.22, y: 0.9},
      {id: 'd', x: 0.47, y: 0.3}, {id: 'e', x: 0.47, y: 0.9}, {id: 'f', x: 0.72, y: 0.3}, {id: 'g', x: 0.72, y: 0.9},
      {id: 'h', x: 0.97, y: 0.3}, {id: 'i', x: 0.97, y: 0.62}, {id: 'j', x: 0.97, y: 0.94}],
    edges: ['Ea', 'Eb', 'Ec', 'ab', 'ad', 'bd', 'ce', 'df', 'ef', 'eg', 'fh', 'ij']};
  const alt = 'A collaboration graph: E (Erdős, yellow) is joined to a, b and c; a to b and d; b to d; c to e; d to f; e to f and g; f to h; and separately i to j';
  const g = {V: COLLAB.vertices.map(v => v.id), E: COLLAB.edges.map(GW.edgeKey)};
  const dist = GW.G.dists(g, 'E');
  const two = g.V.filter(v => dist[v] === 2);

  GW.addLesson({
    id: '11-4',
    sec: '11.4',
    title: 'Excursion: Erdős Numbers',

    ideas: [
      {title: 'The collaboration graph',
        body: r`
          Paul Erdős (1913–1996), whose bound on Ramsey numbers you met in 11.1, wrote about 1,500 papers, more than any other mathematician, with more than 500 different co-authors. He had no fixed home and travelled from colleague to colleague, working on problems together.

          Make a graph whose vertices are mathematicians, with two adjacent when they have written a paper together: the **collaboration graph**. A mathematician's **Erdős number** is the distance from Erdős in this graph. Erdős himself has Erdős number 0, his co-authors have 1, their other co-authors have 2, and so on. Someone with no path to Erdős has Erdős number $\infty$.

          The Erdős Number Project, started by Jerrold Grossman and Patrick Ion and hosted at Oakland University, keeps the data. Even Ramanujan, who died in 1920 when Erdős was seven, has Erdős number 3: he wrote papers with Hardy, whose Erdős number is 2.`},

      {title: 'Erdős numbers are distances',
        body: r`
          Because an Erdős number is a distance, everything from Chapter 12 applies. In particular, **co-authors have Erdős numbers that differ by at most 1**: the same argument as for the eccentricities of adjacent vertices in 12.1.

          So if you write a paper with someone of Erdős number 3, your own Erdős number becomes at most 4; it could be smaller, if you already had a shorter path to Erdős.

          The figure is a small, made-up collaboration graph, with Erdős as the yellow vertex $E$.`,
        figures: [{graph: COLLAB, dist: 'plain', caption: r`Tap $E$ to see everyone's Erdős number`, alt}]}
    ],

    exercises: [
      {id: 'two', name: 'Erdős number 2', type: 'pick', pick: 'vertices',
        prompt: r`Tap everyone with Erdős number **2**.`,
        graph: COLLAB, alt,
        answer: two,
        check(sel) {
          const x = sel.find(v => dist[v] !== 2);
          if (x) return x === 'E' ? 'Erdős has Erdős number 0.' : dist[x] == null ? `$${x}$ has no path to Erdős, so the Erdős number of $${x}$ is $\\infty$.` : `$${x}$ is ${dist[x]} step${dist[x] === 1 ? '' : 's'} from Erdős, so the Erdős number of $${x}$ is ${dist[x]}.`;
          if (sel.length < two.length) return 'There is another person with Erdős number 2.';
          return true;
        },
        hints: ['First find the Erdős number 1 people: the neighbors of $E$.', 'Erdős number 2 means a co-author of a co-author of Erdős, but not a co-author of Erdős.'],
        explain: r`$a$, $b$ and $c$ have Erdős number 1. Their other co-authors, $d$ and $e$, have Erdős number 2. ($a$ and $b$ wrote a paper together, but they both still have Erdős number 1.)`},

      {id: 'h', follows: true, name: 'How far from Erdős?', type: 'number',
        prompt: r`In the same graph, what is the Erdős number of $h$?`,
        figures: [{graph: COLLAB, alt}],
        answer: dist.h,
        wrong: {3: r`$h$ wrote only with $f$, and $f$ has Erdős number 3.`, 5: 'Look for a shorter path from E to h.'},
        hints: ['Find the Erdős number of $f$ first.'],
        explain: r`A shortest path is $E, a, d, f, h$, so $h$ has Erdős number 4.`},

      {id: 'why-one', name: 'Choose the reason', type: 'choice',
        prompt: 'Why do two co-authors always have Erdős numbers that differ by at most 1?',
        options: [
          r`If $A$ has Erdős number $k$, a shortest path from Erdős to $A$ followed by the edge $AB$ is a walk of length $k + 1$ to $B$, so $B$ has Erdős number at most $k + 1$; and in the same way $A$'s is at most $B$'s plus 1.`,
          r`Co-authors always work in the same area as each other.`,
          r`Every shortest path to Erdős passes through both co-authors.`,
          r`Co-authors have the same number of co-authors.`
        ],
        answer: 0,
        why: {1: 'The area of research has nothing to do with it; this is a fact about distances.', 2: 'False: in the figure, the shortest path from E to e does not pass through d.', 3: 'False, and degrees are not what matters here.'},
        explain: r`This is the triangle inequality, $d(E, B) \le d(E, A) + d(A, B) = d(E, A) + 1$, applied both ways round. It is the same argument as for eccentricities of adjacent vertices in 12.1.`},

      {id: 'facts', name: 'True or false?', type: 'multi',
        prompt: 'Which of these statements are true?',
        options: [
          'Erdős had Erdős number 0.',
          r`In the figure, $i$ and $j$ have Erdős number $\infty$.`,
          'If you write a paper with someone of Erdős number 3, your Erdős number becomes exactly 4.',
          'Two co-authors can have the same Erdős number.',
          'Every mathematician has a finite Erdős number.'
        ],
        answer: [0, 1, 3],
        why: {
          2: 'It becomes at most 4. If you already had Erdős number 2, it stays 2.',
          4: 'Someone in a different component of the collaboration graph, such as a mathematician who never wrote a joint paper, has Erdős number ∞.'
        },
        missing: 'Another statement is true as well.',
        explain: r`Erdős numbers are distances from Erdős: 0 for Erdős, $\infty$ outside his component, and co-authors differ by at most 1 (as $a$ and $b$ show, they can be equal).`}
    ]
  });
}

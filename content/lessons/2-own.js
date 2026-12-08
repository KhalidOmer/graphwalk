/* End of Unit 2: Try it on your own. A proof the student writes, then compares with a model proof. */
{
  const r = String.raw;
  GW.addLesson({
    id: '2-own',
    sec: '',
    title: 'Try it on your own',
    selfStudy: true,
    blurb: 'One proof to write yourself, then compare with a model proof.',
    doneTitle: 'Unit 2 complete',
    ideas: [],
    exercises: [
      {id: 'same-degree', name: 'Two vertices of the same degree', type: 'own', checkLabel: 'Save',
        prompt: r`
          **Prove:** every graph of order $n \ge 2$ has two vertices with the same degree.

          Write a complete proof in your own words. When you have finished, compare it with the model proof and the checklist.`,
        hints: [r`In a graph of order $n$, which values can the degree of a vertex take? How many values is that?`, r`Can a graph have a vertex of degree $0$ and a vertex of degree $n - 1$ at the same time?`],
        model: r`
          **Proof.** Let $G$ be a graph of order $n \ge 2$. Each vertex is adjacent to at most the other $n - 1$ vertices, so every degree lies in $\{0, 1, \dots, n - 1\}$, a set of $n$ values.

          Suppose, for a contradiction, that the $n$ vertices of $G$ have $n$ different degrees. Then each of the values $0, 1, \dots, n - 1$ is the degree of exactly one vertex. So $G$ has a vertex $u$ with $\deg u = 0$ and a vertex $w$ with $\deg w = n - 1$, and $u \ne w$ because $0 \ne n - 1$ when $n \ge 2$.

          Since $\deg w = n - 1$, the vertex $w$ is adjacent to every other vertex, including $u$. But $\deg u = 0$, so $u$ is adjacent to no vertex. This is a contradiction. Hence two vertices of $G$ have the same degree. $\blacksquare$`,
        checklist: [
          r`You said which values a degree can take: $0, 1, \dots, n - 1$, which is $n$ values.`,
          r`You explained why $n$ different degrees would have to use every one of those values.`,
          r`You showed that degrees $0$ and $n - 1$ cannot both occur in the same graph.`,
          r`You used $n \ge 2$ somewhere (in the model proof, it makes $u \ne w$).`,
          r`Your argument works for every graph of order $n$, not for one example.`
        ],
        feedback: {
          full: {title: 'Well done', msg: 'If your proof covers every point in the checklist, it is complete. Different wording is fine: an argument with the pigeonhole principle is the same idea.'},
          part: {title: 'Good start', msg: r`Compare your proof with the model line by line, find the step you are missing, and rewrite that part. The most common gap is the clash between degree $0$ and degree $n - 1$.`},
          none: {title: 'That is fine', msg: 'Read the model proof carefully, then close it and try to write the proof again later from memory. It has been added to your review list.'}
        }}
    ]
  });
}

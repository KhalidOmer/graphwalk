/* End of Unit 13: Try it on your own. A proof the student writes, then compares with a model proof. */
{
  const r = String.raw;
  GW.addLesson({
    id: '13-own',
    sec: '',
    title: 'Try it on your own',
    selfStudy: true,
    blurb: 'One proof to write yourself, then compare with a model proof.',
    doneTitle: 'Unit 13 complete',
    ideas: [],
    exercises: [
      {id: 'jaeger-payan', name: 'A graph and its complement', type: 'own', checkLabel: 'Save',
        placeholder: 'Let v be a vertex of G. In G, ...',
        prompt: r`
          **Prove:** For every graph $G$ of order $n$, $\gamma(G) + \gamma(\overline{G}) \le n + 1$.

          Write a complete proof in your own words. When you have finished, compare it with the model proof and the checklist.`,
        hints: [r`Fix one vertex $v$ and find a dominating set of $G$ and a dominating set of $\overline{G}$ whose sizes depend on $\deg v$.`, r`In $\overline{G}$, the vertex $v$ is adjacent to exactly the vertices that are not adjacent to it in $G$.`],
        model: r`
          **Proof.** Let $v$ be any vertex of $G$, and let $N$ be the set of its neighbors in $G$, so $|N| = \deg v$. Let $M = V(G) - N - \{v\}$ be the set of its non-neighbors, so $|M| = n - 1 - \deg v$.

          *A dominating set of $G$.* The set $\{v\} \cup M$ dominates $G$: $v$ dominates itself and every vertex of $N$, and the vertices of $M$ dominate themselves. So $\gamma(G) \le 1 + |M| = n - \deg v$.

          *A dominating set of $\overline{G}$.* In $\overline{G}$, the vertex $v$ is adjacent to every vertex of $M$. So the set $\{v\} \cup N$ dominates $\overline{G}$: $v$ dominates itself and $M$, and the vertices of $N$ dominate themselves. So $\gamma(\overline{G}) \le 1 + \deg v$.

          Adding, $\gamma(G) + \gamma(\overline{G}) \le (n - \deg v) + (1 + \deg v) = n + 1$. $\blacksquare$`,
        checklist: [
          r`You fixed a vertex $v$ and split the other vertices into its neighbors and non-neighbors in $G$.`,
          r`You showed that $v$ together with its non-neighbors dominates $G$, giving $\gamma(G) \le n - \deg v$.`,
          r`You used the complement: in $\overline{G}$, $v$ is adjacent to its former non-neighbors.`,
          r`You showed that $v$ together with its neighbors in $G$ dominates $\overline{G}$, giving $\gamma(\overline{G}) \le \deg v + 1$.`,
          r`You added the two bounds so that $\deg v$ cancels.`
        ],
        feedback: {
          full: {title: 'Well done', msg: r`If your proof covers every point in the checklist, it is complete. This is a theorem of Jaeger and Payan (1972), and it is exact: $K_n$ has $\gamma(K_n) + \gamma(\overline{K_n}) = 1 + n$. With this, you have reached the end of the course.`},
          part: {title: 'Good start', msg: r`Compare your proof with the model line by line, find the step you are missing, and rewrite that part. The key step is that the same vertex $v$ gives one dominating set in $G$ and another in $\overline{G}$, with sizes that add to $n + 1$.`},
          none: {title: 'That is fine', msg: 'Read the model proof carefully, then close it and try to write the proof again later from memory. It has been added to your review list.'}
        }}
    ]
  });
}

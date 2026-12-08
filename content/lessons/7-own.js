/* End of Unit 7: Try it on your own. A proof the student writes, then compares with a model proof. */
{
  const r = String.raw;
  GW.addLesson({
    id: '7-own',
    sec: '',
    title: 'Try it on your own',
    selfStudy: true,
    blurb: 'One proof to write yourself, then compare with a model proof.',
    doneTitle: 'Unit 7 complete',
    ideas: [],
    exercises: [
      {id: 'squares', name: 'Squares of scores', type: 'own', checkLabel: 'Save',
        placeholder: 'Let T be a tournament with vertices v1, ..., vn. ...',
        prompt: r`
          **Prove:** in every tournament $T$ with vertices $v_1, \dots, v_n$,
          $$\sum_{i=1}^{n} (\operatorname{od} v_i)^2 = \sum_{i=1}^{n} (\operatorname{id} v_i)^2.$$

          Write a complete proof in your own words. When you have finished, compare it with the model proof and the checklist.`,
        hints: [r`In a tournament, what is $\operatorname{od} v + \operatorname{id} v$ for every vertex $v$?`, r`Write $\operatorname{id} v_i = (n - 1) - \operatorname{od} v_i$, square it, and add up. You will need $\sum \operatorname{od} v_i$ (Theorem 7.1).`],
        model: r`
          **Proof.** Write $a_i = \operatorname{od} v_i$ and $b_i = \operatorname{id} v_i$. Every vertex is joined by exactly one arc to each of the other $n - 1$ vertices, so $a_i + b_i = n - 1$, that is, $b_i = (n - 1) - a_i$.

          A tournament of order $n$ has $\binom{n}{2} = \frac{n(n-1)}{2}$ arcs, so by Theorem 7.1, $\sum a_i = \frac{n(n-1)}{2}$. Therefore
          $$\begin{aligned} \sum b_i^2 &= \sum \big((n-1) - a_i\big)^2 \\ &= n(n-1)^2 - 2(n-1)\sum a_i + \sum a_i^2 \\ &= n(n-1)^2 - 2(n-1) \cdot \tfrac{n(n-1)}{2} + \sum a_i^2 \\ &= \sum a_i^2. \end{aligned}$$
          $\blacksquare$`,
        checklist: [
          r`You used that $\operatorname{od} v + \operatorname{id} v = n - 1$ for every vertex of a tournament, and said why.`,
          r`You used that the out-degrees add up to the number of arcs, $\binom{n}{2}$.`,
          r`You expanded the square correctly, including the middle term $-2(n-1)\sum \operatorname{od} v_i$.`,
          r`You checked that the extra terms cancel: $n(n-1)^2 - (n-1) \cdot n(n-1) = 0$.`,
          'Your argument works for every tournament, not for one example.'
        ],
        feedback: {
          full: {title: 'Well done', msg: r`If your proof covers every point in the checklist, it is complete. Another route: $\sum (a_i^2 - b_i^2) = \sum (a_i - b_i)(a_i + b_i) = (n - 1)\sum (a_i - b_i) = 0$.`},
          part: {title: 'Good start', msg: 'Compare your proof with the model line by line, find the step you are missing, and rewrite that part. The most common gap is forgetting why $\\operatorname{od} v + \\operatorname{id} v = n - 1$.'},
          none: {title: 'That is fine', msg: 'Read the model proof carefully, then close it and try to write the proof again later from memory. It has been added to your review list.'}
        }}
    ]
  });
}

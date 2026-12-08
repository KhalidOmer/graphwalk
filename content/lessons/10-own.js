/* End of Unit 10: Try it on your own. A proof the student writes, then compares with a model proof. */
{
  const r = String.raw;
  GW.addLesson({
    id: '10-own',
    sec: '',
    title: 'Try it on your own',
    selfStudy: true,
    blurb: 'One proof to write yourself, then compare with a model proof.',
    doneTitle: 'Unit 10 complete',
    ideas: [],
    exercises: [
      {id: 'chromatic-edges', name: 'Colors need edges', type: 'own', checkLabel: 'Save',
        placeholder: 'Let G have chromatic number k, and take a coloring of G with k colors. ...',
        prompt: r`
          **Prove:** if $\chi(G) = k$, then $G$ has at least $\dfrac{k(k-1)}{2}$ edges.

          Write a complete proof in your own words. When you have finished, compare it with the model proof and the checklist.`,
        hints: [r`Take a coloring with exactly $k$ colors and look at two of its color classes.`, r`If no edge joined two color classes, what could you do with their colors?`],
        model: r`
          **Proof.** Let $\chi(G) = k$, and take a coloring of $G$ with the $k$ colors $1, 2, \dots, k$, with color classes $V_1, V_2, \dots, V_k$. Each class is nonempty, since otherwise fewer than $k$ colors would do.

          Let $i \ne j$. Suppose no edge of $G$ joins a vertex of $V_i$ to a vertex of $V_j$. Then $V_i \cup V_j$ is an independent set, so we could recolor every vertex of $V_j$ with color $i$ and still have a coloring, now with $k - 1$ colors. That contradicts $\chi(G) = k$.

          So for each of the $\binom{k}{2}$ pairs $\{i, j\}$ there is an edge joining $V_i$ and $V_j$. These edges are all different, since an edge joins only one pair of classes. Hence $G$ has at least $\binom{k}{2} = \frac{k(k-1)}{2}$ edges. $\blacksquare$`,
        checklist: [
          r`You started from a coloring with exactly $k = \chi(G)$ colors.`,
          r`For two colors $i \ne j$, you showed that some edge joins the two color classes.`,
          r`You justified it: otherwise the two classes could share one color, giving a coloring with $k - 1$ colors.`,
          r`You noted that different pairs of classes give different edges.`,
          r`You counted the pairs: $\binom{k}{2} = k(k-1)/2$.`
        ],
        feedback: {
          full: {title: 'Well done', msg: r`If your proof covers every point in the checklist, it is complete. Equality holds for $K_k$ together with any number of isolated vertices. A related exercise: show that $\chi(G) \le \frac{1}{2} + \sqrt{2m + \frac14}$ for a graph of size $m$; it follows from this result by solving the quadratic.`},
          part: {title: 'Good start', msg: r`Compare your proof with the model line by line, find the step you are missing, and rewrite that part. The most common gap is not explaining why two color classes must be joined by an edge.`},
          none: {title: 'That is fine', msg: 'Read the model proof carefully, then close it and try to write the proof again later from memory. It has been added to your review list.'}
        }}
    ]
  });
}

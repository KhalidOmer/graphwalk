/* End of Unit 12: Try it on your own. A proof the student writes, then compares with a model proof. */
{
  const r = String.raw;
  GW.addLesson({
    id: '12-own',
    sec: '',
    title: 'Try it on your own',
    selfStudy: true,
    blurb: 'One proof to write yourself, then compare with a model proof.',
    doneTitle: 'Unit 12 complete',
    ideas: [],
    exercises: [
      {id: 'diam-complement', name: 'The diameter of the complement', type: 'own', checkLabel: 'Save',
        placeholder: 'Since diam(G) ≥ 3, there are vertices u and v with d(u, v) ≥ 3. ...',
        prompt: r`
          **Prove:** If $G$ is a connected graph with $\operatorname{diam}(G) \ge 3$, then $\operatorname{diam}(\overline{G}) \le 3$.

          (Part of the claim is that $\overline{G}$ is connected.) Write a complete proof in your own words. When you have finished, compare it with the model proof and the checklist.`,
        hints: [r`Take $u$ and $v$ with $d_G(u, v) \ge 3$. What can you say about the neighbors of $u$ and $v$ in $G$?`, r`Show that in $\overline{G}$, $u$ and $v$ are adjacent and every other vertex is adjacent to $u$ or to $v$.`],
        model: r`
          **Proof.** Since $\operatorname{diam}(G) \ge 3$, there are vertices $u$ and $v$ with $d_G(u, v) \ge 3$. Then $u$ and $v$ are not adjacent in $G$, and they have no common neighbor in $G$ (otherwise $d_G(u, v) \le 2$).

          So in $\overline{G}$, the vertices $u$ and $v$ are adjacent. Moreover, every other vertex $x$ is not adjacent in $G$ to at least one of $u$ and $v$, so $x$ is adjacent in $\overline{G}$ to $u$ or to $v$.

          Now let $x$ and $y$ be any two vertices. Choose $a \in \{u, v\}$ equal or adjacent to $x$ in $\overline{G}$, and $b \in \{u, v\}$ equal or adjacent to $y$. Either $a = b$, or $ab = uv$ is an edge of $\overline{G}$. So $x, a, b, y$, with any repeated vertex dropped, is an $x$–$y$ walk in $\overline{G}$ of length at most 3, and it contains an $x$–$y$ path of length at most 3.

          Hence $\overline{G}$ is connected and $d_{\overline{G}}(x, y) \le 3$ for all $x, y$, that is, $\operatorname{diam}(\overline{G}) \le 3$. $\blacksquare$`,
        checklist: [
          r`You chose two vertices $u$ and $v$ with $d_G(u, v) \ge 3$, which exist because $\operatorname{diam}(G) \ge 3$.`,
          r`You noted that $u$ and $v$ are not adjacent in $G$ and have no common neighbor in $G$, and why.`,
          r`You concluded that $uv$ is an edge of $\overline{G}$ and every other vertex is adjacent in $\overline{G}$ to $u$ or to $v$.`,
          r`You joined any two vertices $x$ and $y$ by a walk of length at most 3 through $u$ and $v$, covering the case where $x$ and $y$ attach to different ones.`,
          r`You concluded both that $\overline{G}$ is connected and that its diameter is at most 3.`
        ],
        feedback: {
          full: {title: 'Well done', msg: r`If your proof covers every point in the checklist, it is complete. The bound 3 cannot be improved: $P_4$ has diameter 3 and its complement is again $P_4$. Pushing the same argument further shows that if $\operatorname{diam}(G) \ge 4$, then $\operatorname{diam}(\overline{G}) \le 2$.`},
          part: {title: 'Good start', msg: r`Compare your proof with the model line by line, find the step you are missing, and rewrite that part. The most common gap is forgetting that $u$ and $v$ have no common neighbor in $G$, which is what makes every vertex adjacent to $u$ or $v$ in $\overline{G}$.`},
          none: {title: 'That is fine', msg: 'Read the model proof carefully, then close it and try to write the proof again later from memory. It has been added to your review list.'}
        }}
    ]
  });
}

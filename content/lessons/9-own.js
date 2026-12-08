/* End of Unit 9: Try it on your own. A proof the student writes, then compares with a model proof. */
{
  const r = String.raw;
  GW.addLesson({
    id: '9-own',
    sec: '',
    title: 'Try it on your own',
    selfStudy: true,
    blurb: 'One proof to write yourself, then compare with a model proof.',
    doneTitle: 'Unit 9 complete',
    ideas: [],
    exercises: [
      {id: 'complement-planar', name: 'A graph and its complement', type: 'own', checkLabel: 'Save',
        placeholder: 'Suppose G has order n ≥ 11 and both G and its complement are planar. ...',
        prompt: r`
          **Prove:** if $G$ is a graph of order $n \ge 11$, then $G$ or its complement $\overline{G}$ is not planar.

          Write a complete proof in your own words. When you have finished, compare it with the model proof and the checklist.`,
        hints: [r`The sizes of $G$ and $\overline{G}$ add up to $\binom{n}{2} = n(n-1)/2$.`, r`Apply $m \le 3n - 6$ to both graphs and add.`],
        model: r`
          **Proof.** Let $G$ have order $n \ge 11$, and suppose, to the contrary, that both $G$ and $\overline{G}$ are planar. Let $m$ and $\overline{m}$ be their sizes. Every pair of vertices is joined in exactly one of $G$ and $\overline{G}$, so
          $$m + \overline{m} = \frac{n(n-1)}{2}.$$

          Since $n \ge 3$ and both graphs are planar, $m \le 3n - 6$ and $\overline{m} \le 3n - 6$. Adding,
          $$\frac{n(n-1)}{2} \le 6n - 12, \quad\text{that is,}\quad n^2 - 13n + 24 \le 0.$$

          But for $n \ge 11$, $n^2 - 13n + 24 = n(n - 13) + 24$. If $n \ge 13$ this is at least 24; for $n = 11$ it is $2$ and for $n = 12$ it is $12$. In every case it is positive, a contradiction. So $G$ or $\overline{G}$ is not planar. $\blacksquare$`,
        checklist: [
          r`You assumed that both $G$ and $\overline{G}$ are planar and aimed for a contradiction.`,
          r`You used $m + \overline{m} = n(n-1)/2$, and said why it holds.`,
          r`You applied $m \le 3n - 6$ to **both** graphs, which needs $n \ge 3$.`,
          r`You reached $n^2 - 13n + 24 \le 0$ (or an equivalent inequality).`,
          r`You showed that this fails for **every** $n \ge 11$, not just for $n = 11$.`
        ],
        feedback: {
          full: {title: 'Well done', msg: r`If your proof covers every point in the checklist, it is complete. The roots of $n^2 - 13n + 24$ are about 2.2 and 10.8, which is where 11 comes from. The true threshold is lower: every graph of order 9 or 10 also has $G$ or $\overline{G}$ nonplanar, but that needs a much harder argument, and there are graphs of order 8 that are planar together with their complements.`},
          part: {title: 'Good start', msg: r`Compare your proof with the model line by line, find the step you are missing, and rewrite that part. The most common gap is checking the final inequality only at $n = 11$.`},
          none: {title: 'That is fine', msg: 'Read the model proof carefully, then close it and try to write the proof again later from memory. It has been added to your review list.'}
        }}
    ]
  });
}

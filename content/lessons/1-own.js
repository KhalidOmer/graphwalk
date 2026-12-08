/* End of Unit 1: Try it on your own. */
{
  const r = String.raw;
  GW.addLesson({
    id: '1-own',
    sec: '',
    title: 'Try it on your own',
    selfStudy: true,
    blurb: 'One proof to write yourself, then compare with a model proof.',
    doneTitle: 'Unit 1 complete',
    ideas: [],
    exercises: [
      {id: 'complement-connected', name: 'The complement of a disconnected graph', type: 'own', checkLabel: 'Save',
        prompt: r`
          **Prove:** if $G$ is a disconnected graph, then its complement $\overline{G}$ is connected.

          Write a complete proof in your own words. When you have finished, compare it with the model proof and the checklist.`,
        hints: [r`Take any two vertices $u$ and $v$. Are they in the same component of $G$, or in different components?`, r`If $u$ and $v$ are in the same component of $G$, use a vertex from a different component.`],
        model: r`
          **Proof.** Let $G$ be a disconnected graph, and let $u$ and $v$ be any two vertices of $G$. We show that $\overline{G}$ contains a $u$–$v$ path.

          If $u$ and $v$ lie in different components of $G$, then they are not adjacent in $G$, so $uv$ is an edge of $\overline{G}$.

          If $u$ and $v$ lie in the same component of $G$, then, because $G$ is disconnected, there is a vertex $w$ in a different component. In $G$, the vertex $w$ is adjacent to neither $u$ nor $v$, so $uw$ and $wv$ are edges of $\overline{G}$, and $u, w, v$ is a $u$–$v$ path in $\overline{G}$.

          In both cases $u$ and $v$ are connected in $\overline{G}$. Since $u$ and $v$ were arbitrary, $\overline{G}$ is connected. $\blacksquare$`,
        checklist: [
          r`You started with two arbitrary vertices $u$ and $v$, not a particular example.`,
          'You split the argument into two cases: $u$ and $v$ in different components of $G$, or in the same component.',
          r`In the first case, you explained why $u$ and $v$ are adjacent in $\overline{G}$.`,
          r`In the second case, you used that $G$ is disconnected to find a vertex $w$ in another component.`,
          r`You ended with a $u$–$v$ path in $\overline{G}$ in both cases.`
        ],
        feedback: {
          full: {title: 'Well done', msg: 'If your proof covers every point in the checklist, it is complete, even if your wording is different.'},
          part: {title: 'Good start', msg: r`Compare your proof with the model and find the missing step. The most common gap is the case where $u$ and $v$ are in the *same* component of $G$.`},
          none: {title: 'That is fine', msg: 'Read the model proof carefully, then close it and try to write the proof again later from memory. It has been added to your review list.'}
        }}
    ]
  });
}

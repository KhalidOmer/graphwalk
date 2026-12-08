/* End of Unit 5: Try it on your own. A proof the student writes, then compares with a model proof. */
{
  const r = String.raw;
  GW.addLesson({
    id: '5-own',
    sec: '',
    title: 'Try it on your own',
    selfStudy: true,
    blurb: 'One proof to write yourself, then compare with a model proof.',
    doneTitle: 'Unit 5 complete',
    ideas: [],
    exercises: [
      {id: 'cut-complement', name: 'Cut-vertices and complements', type: 'own', checkLabel: 'Save',
        placeholder: 'Let v be a cut-vertex of a connected graph G. ...',
        prompt: r`
          **Prove:** if $v$ is a cut-vertex of a connected graph $G$, then $v$ is not a cut-vertex of $\overline{G}$.

          Write a complete proof in your own words. When you have finished, compare it with the model proof and the checklist.`,
        hints: [r`What do you know about $G - v$? Recall the end-of-unit proof from Unit 1 about complements of disconnected graphs.`, r`How are $\overline{G - v}$ and $\overline{G} - v$ related?`],
        model: r`
          **Proof.** Let $v$ be a cut-vertex of the connected graph $G$. Then $G - v$ has more components than $G$, so $G - v$ is disconnected.

          The graphs $\overline{G - v}$ and $\overline{G} - v$ are equal: both have vertex set $V(G) - \{v\}$, and two of these vertices are adjacent in either graph exactly when they are not adjacent in $G$.

          By the result of Unit 1, the complement of a disconnected graph is connected. So $\overline{G - v} = \overline{G} - v$ is connected, that is, it has exactly one component.

          A cut-vertex of $\overline{G}$ would have to leave more components than $\overline{G}$ has, which is at least one. Since $\overline{G} - v$ has only one component, $v$ is not a cut-vertex of $\overline{G}$. $\blacksquare$`,
        checklist: [
          r`You used that $G - v$ is disconnected, because $G$ is connected and $v$ is a cut-vertex.`,
          r`You explained why $\overline{G - v}$ and $\overline{G} - v$ are the same graph.`,
          r`You used (or proved again) that the complement of a disconnected graph is connected.`,
          r`You compared numbers of components correctly: $\overline{G}$ itself may be disconnected (if $v$ is adjacent to every vertex of $G$, then $v$ is isolated in $\overline{G}$), but $\overline{G} - v$ still does not have **more** components than $\overline{G}$.`,
          'Your argument works for every connected graph, not for one example.'
        ],
        feedback: {
          full: {title: 'Well done', msg: 'If your proof covers every point in the checklist, it is complete. Reusing the Unit 1 result is exactly the point: proofs build on proofs.'},
          part: {title: 'Good start', msg: r`Compare your proof with the model line by line, find the step you are missing, and rewrite that part. The most common gap is assuming without comment that $\overline{G - v}$ is the same graph as $\overline{G} - v$.`},
          none: {title: 'That is fine', msg: 'Read the model proof carefully, then close it and try to write the proof again later from memory. It has been added to your review list.'}
        }}
    ]
  });
}

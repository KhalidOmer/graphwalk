/* End of Unit 8: Try it on your own. A proof the student writes, then compares with a model proof. */
{
  const r = String.raw;
  GW.addLesson({
    id: '8-own',
    sec: '',
    title: 'Try it on your own',
    selfStudy: true,
    blurb: 'One proof to write yourself, then compare with a model proof.',
    doneTitle: 'Unit 8 complete',
    ideas: [],
    exercises: [
      {id: 'tree-matching', name: 'Perfect matchings in trees', type: 'own', checkLabel: 'Save',
        placeholder: 'Let T be a tree, and suppose M and M′ are two different perfect matchings of T. ...',
        prompt: r`
          **Prove:** a tree has at most one perfect matching.

          Write a complete proof in your own words. When you have finished, compare it with the model proof and the checklist.`,
        hints: [r`Suppose $M$ and $M'$ are two different perfect matchings. Look at the edges that lie in exactly one of them.`, r`At each vertex $v$ there is exactly one edge of $M$ and exactly one edge of $M'$. How many of the edges in exactly one of $M$, $M'$ can meet $v$?`],
        model: r`
          **Proof.** Let $T$ be a tree, and suppose, to the contrary, that $M$ and $M'$ are two different perfect matchings of $T$. Let $H$ be the spanning subgraph of $T$ whose edges are those that lie in exactly one of $M$ and $M'$.

          Let $v$ be any vertex. Since both matchings are perfect, exactly one edge $e$ of $M$ and exactly one edge $e'$ of $M'$ meet $v$. If $e = e'$, this edge lies in both matchings, so no edge of $H$ meets $v$. If $e \ne e'$, then $e$ and $e'$ are both edges of $H$ and they are the only ones at $v$. So every vertex has degree 0 or 2 in $H$.

          Since $M \ne M'$, the graph $H$ has at least one edge. The component of $H$ containing that edge is connected, nontrivial, and 2-regular, so it is a cycle. But this cycle lies in the tree $T$, which has no cycles. This contradiction shows that $T$ has at most one perfect matching. $\blacksquare$`,
        checklist: [
          r`You assumed two **different** perfect matchings $M$ and $M'$ and aimed for a contradiction.`,
          r`You looked at the edges in exactly one of $M$ and $M'$ (the symmetric difference).`,
          r`You explained why every vertex meets 0 or 2 of these edges, using that both matchings are perfect.`,
          r`You used $M \ne M'$ to get at least one such edge.`,
          r`You concluded that these edges contain a cycle (a nontrivial component with all degrees 2 is a cycle), which a tree cannot have.`
        ],
        feedback: {
          full: {title: 'Well done', msg: r`If your proof covers every point in the checklist, it is complete. Another route is induction: a leaf $u$ can only be matched to its neighbor $w$, so every perfect matching contains $uw$; delete $u$ and $w$ and apply the induction hypothesis to each component of what is left.`},
          part: {title: 'Good start', msg: r`Compare your proof with the model line by line, find the step you are missing, and rewrite that part. The most common gap is not saying why a vertex cannot meet just one edge of $H$.`},
          none: {title: 'That is fine', msg: 'Read the model proof carefully, then close it and try to write the proof again later from memory. It has been added to your review list.'}
        }}
    ]
  });
}

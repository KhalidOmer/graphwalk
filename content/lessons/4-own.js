/* End of Unit 4: Try it on your own. A proof the student writes, then compares with a model proof. */
{
  const r = String.raw;
  GW.addLesson({
    id: '4-own',
    sec: '',
    title: 'Try it on your own',
    selfStudy: true,
    blurb: 'One proof to write yourself, then compare with a model proof.',
    doneTitle: 'Unit 4 complete',
    ideas: [],
    exercises: [
      {id: 'k-leaves', name: 'A vertex of degree k forces k leaves', type: 'own', checkLabel: 'Save',
        placeholder: 'Let T be a tree with a vertex v of degree k. ...',
        prompt: r`
          **Prove:** if a tree $T$ has a vertex of degree $k \ge 1$, then $T$ has at least $k$ leaves.

          Write a complete proof in your own words. When you have finished, compare it with the model proof and the checklist.`,
        hints: [r`Let $T$ have order $n$ and $\ell$ leaves. What is the sum of the degrees of $T$? (Use Theorem 4.4.)`, r`Bound the degree sum from below: $v$ contributes $k$, each leaf contributes 1, and every other vertex contributes at least 2.`],
        model: r`
          **Proof.** Let $T$ be a tree of order $n$ with a vertex $v$ of degree $k \ge 1$, and let $\ell$ be the number of leaves of $T$.

          If $k = 1$, then $v$ itself is a leaf, so $\ell \ge 1 = k$. Suppose now that $k \ge 2$. Then $v$ is not a leaf, and the other $n - 1 - \ell$ vertices that are not leaves have degree at least 2.

          By Theorem 4.4, $T$ has $n - 1$ edges, so its degrees add up to $2(n - 1)$. Therefore
          $$\begin{aligned} 2(n - 1) &= \textstyle\sum_{u \in V(T)} \deg u \\ &\ge k + \ell + 2(n - 1 - \ell) \\ &= k - \ell + 2(n - 1). \end{aligned}$$
          Subtracting $2(n - 1)$ from both sides gives $0 \ge k - \ell$, that is, $\ell \ge k$. $\blacksquare$

          **Another proof.** Let $w_1, \dots, w_k$ be the neighbors of $v$. In $T - v$, follow a path from each $w_i$ away from $v$ for as long as possible; it ends at a leaf $x_i$ of $T$ (or $x_i = w_i$, if $w_i$ is a leaf). The leaves $x_1, \dots, x_k$ are distinct, because the $w_i$ lie in different components of $T - v$: two of them in one component would give two different paths between them in $T$, contradicting Theorem 4.2.`,
        checklist: [
          r`You used that a tree of order $n$ has $n - 1$ edges, so the degrees add up to $2(n - 1)$ (or you used paths from $v$ through each neighbor, as in the second proof).`,
          r`You bounded every degree: $k$ for $v$, 1 for each leaf, at least 2 for every other vertex.`,
          r`You made sure $v$ is not counted among the leaves, which needs $k \ge 2$, and you dealt with $k = 1$ separately.`,
          r`You solved the inequality correctly to reach $\ell \ge k$.`,
          'Your argument works for every tree, not for one example.'
        ],
        feedback: {
          full: {title: 'Well done', msg: 'If your proof covers every point in the checklist, it is complete. A proof by induction on the order, or with paths as in the second proof, is just as good.'},
          part: {title: 'Good start', msg: r`Compare your proof with the model line by line, find the step you are missing, and rewrite that part. The most common gap is counting $v$ twice: as the vertex of degree $k$ and as a leaf.`},
          none: {title: 'That is fine', msg: 'Read the model proof carefully, then close it and try to write the proof again later from memory. It has been added to your review list.'}
        }}
    ]
  });
}

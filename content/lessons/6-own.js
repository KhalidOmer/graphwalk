/* End of Unit 6: Try it on your own. A proof the student writes, then compares with a model proof. */
{
  const r = String.raw;
  GW.addLesson({
    id: '6-own',
    sec: '',
    title: 'Try it on your own',
    selfStudy: true,
    blurb: 'One proof to write yourself, then compare with a model proof.',
    doneTitle: 'Unit 6 complete',
    ideas: [],
    exercises: [
      {id: 'k-trails', name: 'Splitting into trails', type: 'own', checkLabel: 'Save',
        placeholder: 'Let G be a connected graph with exactly 2k vertices of odd degree. ...',
        prompt: r`
          **Prove:** if a connected graph $G$ has exactly $2k$ vertices of odd degree, where $k \ge 1$, then the edges of $G$ can be split into $k$ trails (every edge lies in exactly one of the trails).

          Write a complete proof in your own words. When you have finished, compare it with the model proof and the checklist.`,
        hints: [r`Add one new vertex $w$ to $G$ and join it to every vertex of odd degree. What are the degrees now?`, r`Use Theorem 6.1 on the new graph, then delete $w$ again. How many times does the circuit pass through $w$?`],
        model: r`
          **Proof.** Let $v_1, \dots, v_{2k}$ be the vertices of odd degree in $G$. Form a new graph $H$ by adding a vertex $w$ and joining it to $v_1, \dots, v_{2k}$.

          In $H$, each $v_i$ has degree one more than in $G$, which is even; every other vertex of $G$ keeps its even degree; and $\deg w = 2k$ is even. $H$ is connected, since $G$ is connected and $w$ is joined to $G$. So by Theorem 6.1, $H$ has an Eulerian circuit $C$, which we start and end at $w$.

          Since $\deg w = 2k$ and each visit of $C$ to $w$ uses two edges at $w$, the circuit leaves $w$ exactly $k$ times. Deleting $w$ and its $2k$ edges cuts $C$ into $k$ trails $T_1, \dots, T_k$ in $G$. Each $T_j$ runs from some $v_i$ to some $v_{i'}$ with $i \ne i'$, because the edge $wv_i$ is used only once; so each $T_j$ has at least one edge.

          Every edge of $G$ lies on $C$ exactly once, so every edge of $G$ lies in exactly one of $T_1, \dots, T_k$. $\blacksquare$`,
        checklist: [
          r`You added a new vertex (or $k$ new edges) to make every degree even, and checked that the new graph is connected.`,
          r`You applied Theorem 6.1 to get an Eulerian circuit of the new graph.`,
          r`You explained why removing the new vertex (or edges) leaves exactly $k$ trails, for example because the circuit passes through $w$ exactly $k$ times.`,
          r`You made sure each piece is a genuine trail with at least one edge, and that every edge of $G$ lies in exactly one piece.`,
          r`Your argument works for every connected graph with $2k$ odd vertices, not for one example.`
        ],
        feedback: {
          full: {title: 'Well done', msg: r`If your proof covers every point in the checklist, it is complete. Adding $k$ new edges that pair up the odd vertices also works, but take care: those new edges may create parallel edges, so you then need Theorem 6.1 for multigraphs.`},
          part: {title: 'Good start', msg: r`Compare your proof with the model line by line, find the step you are missing, and rewrite that part. The most common gap is counting the pieces: why exactly $k$, and why is none of them empty?`},
          none: {title: 'That is fine', msg: 'Read the model proof carefully, then close it and try to write the proof again later from memory. It has been added to your review list.'}
        }}
    ]
  });
}

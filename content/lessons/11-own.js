/* End of Unit 11: Try it on your own. A proof the student writes, then compares with a model proof. */
{
  const r = String.raw;
  GW.addLesson({
    id: '11-own',
    sec: '',
    title: 'Try it on your own',
    selfStudy: true,
    blurb: 'One proof to write yourself, then compare with a model proof.',
    doneTitle: 'Unit 11 complete',
    ideas: [],
    exercises: [
      {id: 'r34', name: 'A bound for r(3, 4)', type: 'own', checkLabel: 'Save',
        placeholder: 'Take any red–blue coloring of K9 and a vertex v. ...',
        prompt: r`
          **Prove:** $r(K_3, K_4) \le 9$. That is, every red–blue coloring of $K_9$ contains a red triangle or a blue $K_4$.

          Write a complete proof in your own words. When you have finished, compare it with the model proof and the checklist.`,
        hints: [r`Look at a vertex $v$. What happens if $v$ has at least 4 red edges? At least 6 blue edges?`, r`If neither happens at any vertex, count the red edges at each vertex. What does the sum of the red degrees have to be?`],
        model: r`
          **Proof.** Take a red–blue coloring of $K_9$, and suppose it has no red triangle. We show that it has a blue $K_4$.

          Let $v$ be a vertex. Suppose $v$ has red edges to 4 vertices. If two of these 4 were joined by a red edge, they would form a red triangle with $v$; so all six edges among them are blue, and they form a blue $K_4$.

          Suppose $v$ has blue edges to 6 vertices. Since $r(K_3, K_3) = 6$, the coloring of the $K_6$ on these vertices has a red triangle or a blue triangle. There is no red triangle, so there is a blue triangle, and with $v$ it forms a blue $K_4$.

          If neither case happens at any vertex, then every vertex has at most 3 red and at most 5 blue edges. Each vertex has 8 edges, so each has exactly 3 red edges and 5 blue ones. Then the red edges form a 3-regular graph of order 9, and the sum of its degrees, $9 \cdot 3 = 27$, is odd. That is impossible, since the sum of the degrees of a graph is twice its size. So one of the first two cases happens, and there is a blue $K_4$. $\blacksquare$`,
        checklist: [
          r`You looked at the edges at a single vertex $v$ and split into cases by the number of red and blue edges.`,
          r`Four red edges at $v$: a red edge among the four ends gives a red triangle; otherwise they form a blue $K_4$.`,
          r`Six blue edges at $v$: you used $r(K_3, K_3) = 6$ on the six ends to get a red triangle or a blue triangle, and added $v$ to the blue triangle.`,
          r`Otherwise every vertex has exactly 3 red edges, since $3 + 5 = 8$.`,
          r`You ruled that out by parity: no graph of odd order is 3-regular (the First Theorem of Graph Theory).`
        ],
        feedback: {
          full: {title: 'Well done', msg: r`If your proof covers every point in the checklist, it is complete. Without the parity step, the recursive bound only gives $r(3, 4) \le r(2, 4) + r(3, 3) = 4 + 6 = 10$. The coloring of $K_8$ from 11.1 shows that 9 is exact.`},
          part: {title: 'Good start', msg: r`Compare your proof with the model line by line, find the step you are missing, and rewrite that part. The most common gap is stopping at "at most 3 red edges" without the parity argument.`},
          none: {title: 'That is fine', msg: 'Read the model proof carefully, then close it and try to write the proof again later from memory. It has been added to your review list.'}
        }}
    ]
  });
}

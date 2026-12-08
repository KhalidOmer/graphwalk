/* End of Unit 3: Try it on your own. A proof the student writes, then compares with a model proof. */
{
  const r = String.raw;
  GW.addLesson({
    id: '3-own',
    sec: '',
    title: 'Try it on your own',
    selfStudy: true,
    blurb: 'One proof to write yourself, then compare with a model proof.',
    doneTitle: 'Unit 3 complete',
    ideas: [],
    exercises: [
      {id: 'sc-order', name: 'Orders of self-complementary graphs', type: 'own', checkLabel: 'Save',
        placeholder: 'Let G be a self-complementary graph of order n. ...',
        prompt: r`
          **Prove:** if $G$ is a self-complementary graph of order $n$, then $n \equiv 0 \pmod 4$ or $n \equiv 1 \pmod 4$.

          Write a complete proof in your own words. When you have finished, compare it with the model proof and the checklist.`,
        hints: [r`What is the size of a self-complementary graph of order $n$? You found it for $n = 8$ in Section 3.2.`, r`$n$ and $n - 1$ are consecutive integers, so one of them is odd. Where must the factor 4 in $n(n-1)$ go?`],
        model: r`
          **Proof.** Let $G$ be a self-complementary graph of order $n$, and let $m$ be its size.

          Every pair of distinct vertices of $G$ is an edge of exactly one of $G$ and $\overline{G}$, so the sizes of $G$ and $\overline{G}$ add up to $\binom{n}{2} = \frac{n(n-1)}{2}$. Since $G \cong \overline{G}$, the two graphs have the same size. Hence $2m = \frac{n(n-1)}{2}$, that is,
          $$n(n-1) = 4m.$$
          So $4$ divides $n(n-1)$.

          Of the consecutive integers $n$ and $n - 1$, one is odd. An odd number has no factor 2, so the factor $4 = 2^2$ must divide the other one, the even one. If $4 \mid n$, then $n \equiv 0 \pmod 4$; if $4 \mid n - 1$, then $n \equiv 1 \pmod 4$. $\blacksquare$

          **Remark.** The converse is also true: for every $n \equiv 0$ or $1 \pmod 4$ there is a self-complementary graph of order $n$. If you want a challenge: given a self-complementary graph $G$, add a path $a, b, c, d$ and join $b$ and $c$ to every vertex of $G$. Show that the result is self-complementary, and use it to build examples of every allowed order from $K_1$ and $P_4$.`,
        checklist: [
          r`You explained why $G$ and $\overline{G}$ have the same size (they are isomorphic, and size is an invariant).`,
          r`You explained why the two sizes add up to $\binom{n}{2}$.`,
          r`You concluded that $4$ divides $n(n - 1)$, or equivalently that $\frac{n(n-1)}{4}$ is a whole number.`,
          r`You explained why $4$ divides $n$ or $n - 1$ itself, not just their product. (For example, $4 \mid 2 \cdot 6$, but $4$ divides neither $2$ nor $6$; the argument needs that one of $n$, $n - 1$ is odd.)`,
          r`Your conclusion covers every self-complementary graph, not one example.`
        ],
        feedback: {
          full: {title: 'Well done', msg: r`If your proof covers every point in the checklist, it is complete. Checking the four cases $n \equiv 0, 1, 2, 3 \pmod 4$ one by one is also a valid way to finish.`},
          part: {title: 'Good start', msg: r`Compare your proof with the model line by line, find the step you are missing, and rewrite that part. The most common gap is going from "$4$ divides $n(n-1)$" to "$4$ divides $n$ or $n - 1$" without a reason.`},
          none: {title: 'That is fine', msg: 'Read the model proof carefully, then close it and try to write the proof again later from memory. It has been added to your review list.'}
        }}
    ]
  });
}

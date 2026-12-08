/* Lesson 9.2 Embedding Graphs on Surfaces (Chartrand & Zhang, Section 9.2).
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;

  // K_7 on the torus: vertex i at i(1, 3)/7 (mod 1), shifted off the sides. Each vertex is joined to i + 1, i + 2, i + 3
  // along three fixed short vectors; spec.wrap records the edges that cross a side of the rectangle.
  const K7T = (() => {
    const s = 1 / 14, p = i => [(i % 7) / 7 + s, ((3 * i) % 7) / 7 + s];
    const steps = [[1 / 7, 3 / 7], [2 / 7, -1 / 7], [3 / 7, 2 / 7]];
    const V = [0, 1, 2, 3, 4, 5, 6].map(i => ({id: String(i), x: p(i)[0], y: p(i)[1]}));
    const E = [], wrap = {};
    for (let i = 0; i < 7; i++) steps.forEach((st, d) => {
      const j = (i + d + 1) % 7, [x, y] = p(i), [xj, yj] = p(j);
      E.push([String(i), String(j)]);
      const w = [Math.round(x + st[0] - xj), Math.round(y + st[1] - yj)];
      if (w[0] || w[1]) wrap[i + '-' + j] = w;
    });
    return {torus: true, square: true, ratio: 1, vertices: V, edges: E, wrap};
  })();

  const genus = n => Math.ceil((n - 3) * (n - 4) / 12);

  GW.addLesson({
    id: '9-2',
    sec: '9.2',
    title: 'Embedding Graphs on Surfaces',

    ideas: [
      {title: 'Surfaces and genus',
        body: r`
          A graph that cannot be drawn in the plane without crossings may still be drawn without crossings on another surface. Drawing on the plane is the same as drawing on a sphere, $S_0$. Adding $k$ handles to the sphere gives the surface $S_k$; $S_1$ is the **torus**.

          A graph is **embedded** on a surface when it is drawn there with no crossings. Every graph can be embedded on some $S_k$ (one handle per crossing is enough). The **genus** $\gamma(G)$ is the smallest $k$ for which $G$ can be embedded on $S_k$. So $G$ is planar exactly when $\gamma(G) = 0$.

          The torus can be drawn as a rectangle whose opposite sides are glued: an edge that leaves through one side comes back through the opposite side, at the matching point. The figure shows $K_7$ embedded on the torus. Since $K_5$ and $K_{3,3}$ are subgraphs of $K_7$, they have genus 1 too.`,
        figures: [{graph: K7T, caption: r`$K_7$ on the torus (glue the sides marked alike)`, alt: 'A square with opposite sides glued, containing seven vertices 0 to 6; every pair is joined by an edge, some edges leaving through a side and returning through the opposite side, and no edges cross'}]},

      {title: 'The Euler Identity on surfaces',
        body: r`
          An embedding is a **2-cell embedding** if every region is like an open disk (it can be shrunk to a point). For a 2-cell embedding of a connected graph of order $n$ and size $m$ on $S_k$ with $r$ regions,
          $$n - m + r = 2 - 2k.$$

          An embedding of a connected graph $G$ on $S_{\gamma(G)}$, a surface of smallest possible genus, is always a 2-cell embedding.

          **Corollary.** If $G$ is connected of order $n \ge 3$ and size $m$, then
          $$\gamma(G) \ge \frac{m}{6} - \frac{n}{2} + 1.$$
          If $G$ has no triangles, then $\gamma(G) \ge \frac{m}{4} - \frac{n}{2} + 1$.`},

      {title: 'Complete graphs',
        body: r`
          For $K_n$, with $m = n(n-1)/2$, the Corollary gives $\gamma(K_n) \ge \frac{(n-3)(n-4)}{12}$. The hard part, finished in 1968, was to show that this bound is always attained.

          **Theorem (Ringel and Youngs).** For every $n \ge 3$,
          $$\gamma(K_n) = \left\lceil \frac{(n-3)(n-4)}{12} \right\rceil.$$

          **Theorem (Ringel).** For all $s, t \ge 2$, $\gamma(K_{s,t}) = \left\lceil \frac{(s-2)(t-2)}{4} \right\rceil$.

          For example, $K_5$, $K_6$ and $K_7$ have genus 1, $K_8$ has genus 2, and $K_{4,4}$ has genus 1. The Petersen graph also has genus 1.`}
    ],

    exercises: [
      {id: 'k7-regions', name: 'Regions on the torus', type: 'number',
        prompt: r`$K_7$ is embedded on the torus, as in the first idea, and the embedding is a 2-cell embedding. How many regions are there?`,
        answer: 14,
        wrong: {
          16: r`That is $2 - n + m$, the count for the plane. On the torus, $n - m + r = 0$.`,
          0: r`$n - m + r = 0$ is the identity; solve it for $r$.`,
          7: 'Count again: $K_7$ has 21 edges.'
        },
        hints: [r`On the torus, $k = 1$, so $n - m + r = 2 - 2 = 0$.`, r`$K_7$ has $n = 7$ and $m = 21$.`],
        explain: r`$n - m + r = 0$ with $n = 7$ and $m = 21$ gives $r = 14$. Every region is a triangle: $3 \cdot 14 = 42 = 2 \cdot 21$.`},

      {id: 'genus-k8', name: 'The genus of K8', type: 'number',
        prompt: r`What is the genus of $K_8$?`,
        answer: 2,
        wrong: {
          1: r`On the torus, the Corollary allows at most $3n = 24$ edges for a graph of order 8, and $K_8$ has 28.`,
          3: r`Use the formula of Ringel and Youngs: $\lceil (8-3)(8-4)/12 \rceil = \lceil 20/12 \rceil$.`
        },
        hints: [r`$\gamma(K_n) = \lceil (n-3)(n-4)/12 \rceil$.`],
        explain: r`$\lceil (8-3)(8-4)/12 \rceil = \lceil 20/12 \rceil = 2$. So $K_8$ cannot be embedded on the torus, but it can be embedded on the double torus $S_2$.`},

      {id: 'genus-table', name: 'A table of genera', type: 'tiles', ordered: true, reuse: true,
        prompt: r`Give the genus of $K_3, K_4, K_5, K_6, K_7, K_8$, in this order.`,
        tiles: ['0', '1', '2', '3'], open: '(', close: ')', sep: ', ',
        lead: r`$\big(\gamma(K_3), \dots, \gamma(K_8)\big) =$`,
        answer: [3, 4, 5, 6, 7, 8].map(n => String(genus(n))),
        check(a) {
          for (let i = 0; i < Math.min(a.length, 6); i++) {
            const n = i + 3;
            if (+a[i] !== genus(n)) return `Entry ${i + 1}, $\\gamma(K_${n})$: $(${n}-3)(${n}-4)/12 = ${(n - 3) * (n - 4)}/12$, and rounding up gives ${genus(n)}.`;
          }
          if (a.length !== 6) return `There are 6 graphs, $K_3$ to $K_8$, so 6 entries. You have ${a.length}.`;
          return true;
        },
        hints: [r`$K_3$ and $K_4$ are planar.`, r`Use $\lceil (n-3)(n-4)/12 \rceil$ for each $n$.`],
        explain: r`$(0, 0, 1, 1, 1, 2)$: the products $(n-3)(n-4)$ are $0, 0, 2, 6, 12, 20$, divided by 12 and rounded up. $K_3$ and $K_4$ are planar, $K_5$ to $K_7$ live on the torus, and $K_8$ needs a second handle.`},

      {id: 'genus-bound', name: 'Order the proof', type: 'order', distractors: true,
        prompt: 'Put the steps in order to prove the Corollary. Two steps do not belong.',
        claim: r`**Corollary.** If $G$ is connected of order $n \ge 3$ and size $m$, then $\gamma(G) \ge \frac{m}{6} - \frac{n}{2} + 1$.`,
        steps: [
          {id: 's3', text: r`Each region has at least 3 edges on its boundary, and each edge lies on the boundary of at most two regions, so $3r \le 2m$.`},
          {id: 'x1', text: r`Each region has exactly 3 edges on its boundary, so $3r = 2m$.`},
          {id: 's1', text: r`Embed $G$ on $S_k$ with $k = \gamma(G)$. This embedding is a 2-cell embedding; let it have $r$ regions.`},
          {id: 's4', text: r`So $2 - 2\gamma(G) = n - m + r \le n - m + \frac{2m}{3}$, which rearranges to $\gamma(G) \ge \frac{m}{6} - \frac{n}{2} + 1$.`},
          {id: 'x2', text: r`Since $G$ is drawn without crossings, $n - m + r = 2$.`},
          {id: 's2', text: r`By the Euler Identity for $S_k$, $n - m + r = 2 - 2\gamma(G)$.`}
        ],
        answers: [['s1', 's2', 's3', 's4'], ['s1', 's3', 's2', 's4']],
        why: {
          x1: 'We only know each region has at least 3 boundary edges. The proof needs the inequality, not an equation.',
          x2: r`$n - m + r = 2$ is the identity for the plane. On $S_k$ it is $2 - 2k$.`
        },
        orderMsg: 'All the right steps are there, but not in a valid order. Embed $G$ first; then the Euler Identity and the edge count, in either order; then combine them.',
        hints: ['This is the proof of $m \\le 3n - 6$ again, on $S_k$ instead of the plane.'],
        explain: r`The same two facts as in the plane: the Euler Identity, now with $2 - 2k$, and $3r \le 2m$. Eliminating $r$ gives the bound. For $K_n$ it gives exactly $(n-3)(n-4)/12$.`},

      {id: 'genus-one', name: 'Genus 1', type: 'multi',
        prompt: 'Which of these graphs have genus 1?',
        options: [r`$K_5$`, r`$K_{3,3}$`, r`$K_7$`, r`$K_8$`, r`$K_{4,4}$`, r`$Q_3$`, 'The Petersen graph'],
        answer: [0, 1, 2, 4, 6],
        why: {
          3: r`$\gamma(K_8) = \lceil 20/12 \rceil = 2$.`,
          5: r`$Q_3$ is planar, so its genus is 0.`
        },
        missing: 'Another graph in the list has genus 1 as well.',
        hints: [r`For $K_{s,t}$ use $\lceil (s-2)(t-2)/4 \rceil$.`, 'A graph has genus 1 when it is not planar but embeds on the torus.'],
        explain: r`$K_5$, $K_{3,3}$ and $K_7$ embed on the torus (the figure in the first idea) and are not planar. $K_{4,4}$: $\lceil 2 \cdot 2/4 \rceil = 1$. The Petersen graph is not planar but embeds on the torus. $K_8$ needs genus 2, and $Q_3$ is planar.`},

      {id: 'flaw-k8', name: 'Find the flaw', type: 'choice', numbered: true,
        prompt: r`The claim below is **false**. Tap the first line of the argument that is wrong.`,
        claim: r`**Claim.** $K_8$ can be embedded on the torus.`,
        options: [
          r`$K_8$ has $n = 8$ and $m = 28$.`,
          r`A 2-cell embedding of $K_8$ on the torus would have $n - m + r = 0$, so $r = 20$ regions.`,
          r`Each region has at least 3 edges on its boundary, and each edge lies on at most two boundaries, so $2m \le 3r$.`,
          r`Here $2m = 56 \le 60 = 3r$, so the count raises no objection.`,
          r`Therefore $K_8$ can be embedded on the torus.`
        ],
        answer: 2,
        why: {
          0: r`True: $8 \cdot 7/2 = 28$.`,
          1: r`True: $8 - 28 + r = 0$ gives $r = 20$.`,
          3: 'This follows from line 3; the error is earlier.',
          4: 'This is wrong too, but it is not the first wrong line.'
        },
        hints: [r`Count pairs (region, edge on its boundary) in two ways. Which side is at least $3r$?`],
        explain: r`Counting pairs (region, boundary edge) gives at least $3r$ pairs and at most $2m$, so $3r \le 2m$, not $2m \le 3r$. With the right inequality, $60 \le 56$ fails, which proves that $K_8$ does **not** embed on the torus. Line 5 is a second error: a count that raises no objection would still not produce an embedding.`}
    ]
  });
}

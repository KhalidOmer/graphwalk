/* Lesson 6.4 Excursion: Early Books of Graph Theory (Chartrand & Zhang, Section 6.4). Optional reading.
   Text is Markdown with $maths$. Write maths inside r`...` so backslashes need no doubling. */
{
  const r = String.raw;
  GW.addLesson({
    id: '6-4',
    sec: '6.4',
    title: 'Excursion: Early Books of Graph Theory',
    blurb: 'A short reading on the first books about graphs, with three questions.',

    ideas: [
      {title: 'From Euler to the first books',
        body: r`
          Graph theory is usually dated from **Euler's 1736 paper** on the bridges of Königsberg (6.1), written in Latin. For almost two centuries afterwards, results about graphs appeared in scattered papers and in books of puzzles, but no book was devoted to graphs.

          - In **1926** André Sainte-Laguë published *Les réseaux (ou graphes)*, a French monograph of about 65 pages on trees, cycles, regular and Hamiltonian graphs, and chessboard problems. It has been called the "zeroth book" of graph theory.
          - In **1936** Dénes König published *Theorie der endlichen und unendlichen Graphen* (Theory of Finite and Infinite Graphs), usually counted as the first textbook of graph theory. König was Hungarian but wrote in German, so that far more mathematicians could read it.

          Forty years later Norman Biggs, Keith Lloyd and Robin Wilson collected the early papers, from Euler's to König's book, in *Graph Theory 1736–1936* (1976).`},

      {title: 'The books that followed',
        body: r`
          After König's book, the next major texts came more than twenty years later, and then quickly:

          - **Claude Berge**, *Théorie des graphes et ses applications* (1958), in French, the second book on graph theory.
          - **Øystein Ore**, *Theory of Graphs* (1962), published by the American Mathematical Society. You met Ore's work on Hamiltonian graphs in 6.2.
          - **Frank Harary**, *Graph Theory* (1969), which shaped much of the terminology still in use.

          By the 1970s textbooks and conference volumes on graphs appeared every year, and graph theory had become a field of its own.`}
    ],

    exercises: [
      {id: 'books-order', name: 'In order of publication', type: 'order',
        prompt: 'Put these books in the order in which they were published, earliest first.',
        steps: [
          {id: 'b3', text: r`Berge, *Théorie des graphes et ses applications*`},
          {id: 'b5', text: r`Harary, *Graph Theory*`},
          {id: 'b1', text: r`Sainte-Laguë, *Les réseaux (ou graphes)*`},
          {id: 'b4', text: r`Ore, *Theory of Graphs*`},
          {id: 'b2', text: r`König, *Theorie der endlichen und unendlichen Graphen*`}
        ],
        answers: [['b1', 'b2', 'b3', 'b4', 'b5']],
        orderMsg: 'Not quite in order yet. The dates are 1926, 1936, 1958, 1962 and 1969.',
        hints: ['Two of these books appeared before the Second World War.'],
        explain: r`Sainte-Laguë (1926), König (1936), Berge (1958), Ore (1962), Harary (1969).`},

      {id: 'books-facts', name: 'True or false?', type: 'multi',
        prompt: 'Which of these statements are true?',
        options: [
          r`Euler's 1736 paper on the bridges of Königsberg was written in Latin.`,
          r`König's 1936 book is usually counted as the first textbook of graph theory.`,
          r`Berge's book first appeared in English.`,
          r`*Graph Theory 1736–1936* collects early papers on graphs, from Euler to König.`,
          r`Harary's *Graph Theory* appeared in 1949.`
        ],
        answer: [0, 1, 3],
        why: {
          2: 'Berge wrote in French: Théorie des graphes et ses applications (1958).',
          4: 'It appeared in 1969.'
        },
        missing: 'Another statement in the list is true as well.',
        explain: r`Euler wrote in Latin, König in German and Berge in French; Harary's book is from 1969. Biggs, Lloyd and Wilson's *Graph Theory 1736–1936* reprints the early papers in English translation.`},

      {id: 'books-german', name: 'Why German?', type: 'choice',
        prompt: 'König was Hungarian. Why did he write his 1936 book in German?',
        options: [
          'So that far more mathematicians could read it than if it were in Hungarian.',
          'Because Hungarian has no words for graphs.',
          'Because Euler had written in German.',
          'Because the book was a translation of an earlier German book.'
        ],
        answer: 0,
        why: {
          1: 'Hungarian has had graph terms for a long time; the reason was the size of the readership.',
          2: "Euler's paper on the Königsberg bridges was in Latin.",
          3: "König's book was the first textbook of its kind, not a translation."
        },
        explain: r`German was then a leading language of mathematics, so a book in German could reach far more readers than one in Hungarian.`}
    ]
  });
}

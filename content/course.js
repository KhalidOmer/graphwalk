/* Graphwalk course outline. Section numbers follow Chartrand & Zhang, A First Course in Graph Theory (Dover, 2012).
   To add a lesson: list it in its unit below, then add its file in content/lessons/. The page loads it from this list. */
window.GW = window.GW || {};
GW.course = {
  book: 'Chartrand & Zhang, *A First Course in Graph Theory* (Dover, 2012)',
  units: [
    {n: 1, title: 'Introduction', about: 'What a graph is, how graphs model real situations, and the families of graphs you will meet again and again.',
      lessons: [
        {id: '1-1', sec: '1.1', title: 'Graphs and Graph Models'},
        {id: '1-2', sec: '1.2', title: 'Connected Graphs'},
        {id: '1-3', sec: '1.3', title: 'Common Classes of Graphs'},
        {id: '1-4', sec: '1.4', title: 'Multigraphs and Digraphs'},
        {id: '1-own', sec: '', title: 'Try it on your own'}
      ]},
    {n: 2, title: 'Degrees', about: 'Counting the edges at each vertex, and what the list of degrees of a graph can and cannot be.',
      lessons: [
        {id: '2-1', sec: '2.1', title: 'The Degree of a Vertex'},
        {id: '2-2', sec: '2.2', title: 'Regular Graphs'},
        {id: '2-3', sec: '2.3', title: 'Degree Sequences'},
        {id: '2-4', sec: '2.4', title: 'Excursion: Graphs and Matrices'},
        {id: '2-own', sec: '', title: 'Try it on your own'}
      ]},
    {n: 3, title: 'Isomorphic Graphs', about: 'When two drawings that look different show the same structure.',
      lessons: [
        {id: '3-1', sec: '3.1', title: 'The Definition of Isomorphism'},
        {id: '3-2', sec: '3.2', title: 'Isomorphism as a Relation'},
        {id: '3-3', sec: '3.3', title: 'Excursion: Graphs and Groups'},
        {id: '3-4', sec: '3.4', title: 'Excursion: Reconstruction and Solvability', optional: true},
        {id: '3-own', sec: '', title: 'Try it on your own'}
      ]},
    {n: 4, title: 'Trees', about: 'Connected graphs with no cycles, the simplest networks there are.',
      lessons: [
        {id: '4-1', sec: '4.1', title: 'Bridges'},
        {id: '4-2', sec: '4.2', title: 'Trees'},
        {id: '4-2b', sec: '4.2', title: 'Counting Edges in Trees and Forests'},
        {id: '4-3', sec: '4.3', title: 'The Minimum Spanning Tree Problem'},
        {id: '4-4', sec: '4.4', title: 'Excursion: The Number of Spanning Trees'},
        {id: '4-own', sec: '', title: 'Try it on your own'}
      ]},
    {n: 5, title: 'Connectivity', about: 'How many vertices or edges must be removed before a graph falls apart.',
      lessons: [
        {id: '5-1', sec: '5.1', title: 'Cut-Vertices'},
        {id: '5-2', sec: '5.2', title: 'Blocks'},
        {id: '5-3', sec: '5.3', title: 'Connectivity'},
        {id: '5-4', sec: '5.4', title: "Menger's Theorem"},
        {id: '5-own', sec: '', title: 'Try it on your own'}
      ]},
    {n: 6, title: 'Traversability', about: 'Euler and Hamilton: traveling along every edge, or visiting every vertex, exactly once.',
      lessons: [
        {id: '6-1', sec: '6.1', title: 'Eulerian Graphs'},
        {id: '6-2', sec: '6.2', title: 'Hamiltonian Graphs'},
        {id: '6-4', sec: '6.4', title: 'Excursion: Early Books of Graph Theory', optional: true},
        {id: '6-own', sec: '', title: 'Try it on your own'}
      ]},
    {n: 7, title: 'Digraphs', about: 'Graphs whose edges have a direction.',
      lessons: [
        {id: '7-1', sec: '7.1', title: 'Strong Digraphs'},
        {id: '7-2', sec: '7.2', title: 'Tournaments'},
        {id: '7-3', sec: '7.3', title: 'Excursion: Decision-Making', optional: true},
        {id: '7-own', sec: '', title: 'Try it on your own'}
      ]},
    {n: 8, title: 'Matchings and Factorization', about: 'Pairing vertices along edges, and splitting a graph into simpler spanning pieces.',
      lessons: [
        {id: '8-1', sec: '8.1', title: 'Matchings'},
        {id: '8-2', sec: '8.2', title: 'Factorization'},
        {id: '8-3', sec: '8.3', title: 'Decompositions and Graceful Labelings'},
        {id: '8-4', sec: '8.4', title: 'Excursion: Instant Insanity', optional: true},
        {id: '8-5', sec: '8.5', title: 'Excursion: The Petersen Graph', optional: true},
        {id: '8-own', sec: '', title: 'Try it on your own'}
      ]},
    {n: 9, title: 'Planarity', about: 'Which graphs can be drawn in the plane with no crossings.',
      lessons: [
        {id: '9-1', sec: '9.1', title: 'Planar Graphs and the Euler Identity'},
        {id: '9-1b', sec: '9.1', title: "Kuratowski's Theorem"},
        {id: '9-2', sec: '9.2', title: 'Embedding Graphs on Surfaces'},
        {id: '9-3', sec: '9.3', title: 'Graph Minors'},
        {id: '9-own', sec: '', title: 'Try it on your own'}
      ]},
    {n: 10, title: 'Coloring Graphs', about: 'Coloring vertices so that neighbors differ, and how few colors are needed.',
      lessons: [
        {id: '10-1', sec: '10.1', title: 'The Four Color Problem'},
        {id: '10-2', sec: '10.2', title: 'Vertex Coloring'},
        {id: '10-3', sec: '10.3', title: 'Edge Coloring'},
        {id: '10-4', sec: '10.4', title: 'The Heawood Map Coloring Theorem'},
        {id: '10-own', sec: '', title: 'Try it on your own'}
      ]},
    {n: 11, title: 'Ramsey Numbers', about: 'Why every large enough graph must contain some order.',
      lessons: [
        {id: '11-1', sec: '11.1', title: 'The Ramsey Number of Graphs'},
        {id: '11-2', sec: '11.2', title: "Turán's Theorem"},
        {id: '11-4', sec: '11.4', title: 'Excursion: Erdős Numbers', optional: true},
        {id: '11-own', sec: '', title: 'Try it on your own'}
      ]},
    {n: 12, title: 'Distance', about: 'Measuring how far apart vertices are, and finding the center of a graph.',
      lessons: [
        {id: '12-1', sec: '12.1', title: 'The Center of a Graph'},
        {id: '12-2', sec: '12.2', title: 'Distant Vertices'},
        {id: '12-3', sec: '12.3', title: 'Excursion: Locating Numbers'},
        {id: '12-4', sec: '12.4', title: 'Excursion: Detour and Directed Distance'},
        {id: '12-own', sec: '', title: 'Try it on your own'}
      ]},
    {n: 13, title: 'Domination', about: 'Choosing a few vertices that watch over all the others.',
      lessons: [
        {id: '13-1', sec: '13.1', title: 'The Domination Number of a Graph'},
        {id: '13-1b', sec: '13.1', title: 'Bounds and Independent Domination'},
        {id: '13-3', sec: '13.3', title: 'Exploration: Lights Out', optional: true},
        {id: '13-own', sec: '', title: 'Try it on your own'}
      ]}
  ]
};
// Four people who know each other (lesson 1.1). They come back in the openings of later units.
GW.friends = {ratio: 0.5, vertices: [
  {id: 'u', x: 0.12, y: 0.1, label: '', who: 'Uma', side: 'left'}, {id: 'v', x: 0.12, y: 0.9, label: '', who: 'Vera', side: 'left'},
  {id: 'w', x: 0.55, y: 0.5, label: '', who: 'Walid'}, {id: 'x', x: 0.92, y: 0.5, label: '', who: 'Xia'}
], edges: ['uv', 'uw', 'vw', 'wx']};
GW.lessons = {};
GW.addLesson = l => { GW.lessons[l.id] = l; };
// Load every lesson listed above. Written while the page is still loading, so they all run, in order, before app.js.
GW.course.units.forEach(u => u.lessons.forEach(l => document.write(`<script src="content/lessons/${l.id}.js"><\/script>`)));

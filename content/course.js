/* Graphwalk course outline. Section numbers follow Chartrand & Zhang, A First Course in Graph Theory (Dover, 2012).
   can: what you can do after the unit, in everyday words; shown next to its lessons on the home page.
   To add a lesson: list it in its unit below, then add its file in content/lessons/. The page loads it from this list. */
window.GW = window.GW || {};
GW.course = {
  book: 'Chartrand & Zhang, *A First Course in Graph Theory* (Dover, 2012)',
  units: [
    {n: 1, title: 'Introduction',
      can: [
        'Turn a real situation, like who knows whom, into a graph',
        'Trace a route through a graph, and see if it is all in one piece',
        'Recognize the families of graphs that come back in every unit',
        'Work with one-way links and with double links'],
      lessons: [
        {id: '1-1', sec: '1.1', title: 'Graphs and Graph Models'},
        {id: '1-2', sec: '1.2', title: 'Connected Graphs'},
        {id: '1-3', sec: '1.3', title: 'Common Classes of Graphs'},
        {id: '1-4', sec: '1.4', title: 'Multigraphs and Digraphs'},
        {id: '1-own', sec: '', title: 'Try it on your own'}
      ]},
    {n: 2, title: 'Degrees',
      can: [
        'Count the links at each point, and get the total from those counts',
        'Explain why the number of points with an odd count is always even',
        'Tell if a list of counts can belong to a real graph',
        'Write a graph as a table of 0s and 1s'],
      lessons: [
        {id: '2-1', sec: '2.1', title: 'The Degree of a Vertex'},
        {id: '2-2', sec: '2.2', title: 'Regular Graphs'},
        {id: '2-3', sec: '2.3', title: 'Degree Sequences'},
        {id: '2-4', sec: '2.4', title: 'Excursion: Graphs and Matrices'},
        {id: '2-own', sec: '', title: 'Try it on your own'}
      ]},
    {n: 3, title: 'Isomorphic Graphs',
      can: [
        'Tell when two drawings that look different are the same graph',
        'Prove that two graphs are really different',
        'Find the symmetries of a graph'],
      lessons: [
        {id: '3-1', sec: '3.1', title: 'The Definition of Isomorphism'},
        {id: '3-2', sec: '3.2', title: 'Isomorphism as a Relation'},
        {id: '3-3', sec: '3.3', title: 'Excursion: Graphs and Groups'},
        {id: '3-4', sec: '3.4', title: 'Excursion: Reconstruction and Solvability', optional: true},
        {id: '3-own', sec: '', title: 'Try it on your own'}
      ]},
    {n: 4, title: 'Trees',
      can: [
        'Spot the one link that would split a network if it broke',
        'Recognize a tree, and know how many links it has without counting',
        'Find the cheapest way to connect every place',
        'Count how many different trees can connect the same points'],
      lessons: [
        {id: '4-1', sec: '4.1', title: 'Bridges'},
        {id: '4-2', sec: '4.2', title: 'Trees'},
        {id: '4-2b', sec: '4.2', title: 'Counting Edges in Trees and Forests'},
        {id: '4-3', sec: '4.3', title: 'The Minimum Spanning Tree Problem'},
        {id: '4-4', sec: '4.4', title: 'Excursion: The Number of Spanning Trees'},
        {id: '4-own', sec: '', title: 'Try it on your own'}
      ]},
    {n: 5, title: 'Connectivity',
      can: [
        'Find the one person or place that holds a network together',
        'Split a network into parts that have no weak point',
        'Measure how hard a network is to break',
        'Count the separate routes between two points'],
      lessons: [
        {id: '5-1', sec: '5.1', title: 'Cut-Vertices'},
        {id: '5-2', sec: '5.2', title: 'Blocks'},
        {id: '5-3', sec: '5.3', title: 'Connectivity'},
        {id: '5-4', sec: '5.4', title: "Menger's Theorem"},
        {id: '5-own', sec: '', title: 'Try it on your own'}
      ]},
    {n: 6, title: 'Traversability',
      can: [
        'Tell if a walk can use every street once and end where it began',
        'Draw a figure in one stroke, or explain why nobody can',
        'Look for a round trip that visits every place exactly once'],
      lessons: [
        {id: '6-1', sec: '6.1', title: 'Eulerian Graphs'},
        {id: '6-2', sec: '6.2', title: 'Hamiltonian Graphs'},
        {id: '6-4', sec: '6.4', title: 'Excursion: Early Books of Graph Theory', optional: true},
        {id: '6-own', sec: '', title: 'Try it on your own'}
      ]},
    {n: 7, title: 'Digraphs',
      can: [
        'Tell if one-way streets let you get from anywhere to anywhere',
        'Choose the directions of the streets so that nobody gets stuck',
        'Line up the players of a tournament so that each one beat the next'],
      lessons: [
        {id: '7-1', sec: '7.1', title: 'Strong Digraphs'},
        {id: '7-2', sec: '7.2', title: 'Tournaments'},
        {id: '7-3', sec: '7.3', title: 'Excursion: Decision-Making', optional: true},
        {id: '7-own', sec: '', title: 'Try it on your own'}
      ]},
    {n: 8, title: 'Matchings and Factorization',
      can: [
        'Pair up as many people as possible',
        'Explain why a perfect pairing is sometimes impossible',
        'Plan rounds in which everyone has a new partner',
        'Number the points so that every link gets a different difference'],
      lessons: [
        {id: '8-1', sec: '8.1', title: 'Matchings'},
        {id: '8-2', sec: '8.2', title: 'Factorization'},
        {id: '8-3', sec: '8.3', title: 'Decompositions and Graceful Labelings'},
        {id: '8-4', sec: '8.4', title: 'Excursion: Instant Insanity', optional: true},
        {id: '8-5', sec: '8.5', title: 'Excursion: The Petersen Graph', optional: true},
        {id: '8-own', sec: '', title: 'Try it on your own'}
      ]},
    {n: 9, title: 'Planarity',
      can: [
        'Untangle a drawing until no lines cross',
        'Prove that some graphs can never be untangled',
        'Find the two small graphs that cause every such tangle',
        'Draw on a doughnut what does not fit on paper'],
      lessons: [
        {id: '9-1', sec: '9.1', title: 'Planar Graphs and the Euler Identity'},
        {id: '9-1b', sec: '9.1', title: "Kuratowski's Theorem"},
        {id: '9-2', sec: '9.2', title: 'Embedding Graphs on Surfaces'},
        {id: '9-3', sec: '9.3', title: 'Graph Minors'},
        {id: '9-own', sec: '', title: 'Try it on your own'}
      ]},
    {n: 10, title: 'Coloring Graphs',
      can: [
        'Color a map so that neighbors always differ',
        'Work out how few colors are enough',
        'Plan exams so that nobody has two at the same time',
        'See why a map on a doughnut can need more colors'],
      lessons: [
        {id: '10-1', sec: '10.1', title: 'The Four Color Problem'},
        {id: '10-2', sec: '10.2', title: 'Vertex Coloring'},
        {id: '10-3', sec: '10.3', title: 'Edge Coloring'},
        {id: '10-4', sec: '10.4', title: 'The Heawood Map Coloring Theorem'},
        {id: '10-own', sec: '', title: 'Try it on your own'}
      ]},
    {n: 11, title: 'Ramsey Numbers',
      can: [
        'Explain why, among any six people, three all know each other or three are all strangers',
        'Work out how large a group must be before a pattern has to appear',
        'Find the most links a graph can have without a triangle'],
      lessons: [
        {id: '11-1', sec: '11.1', title: 'The Ramsey Number of Graphs'},
        {id: '11-2', sec: '11.2', title: "Turán's Theorem"},
        {id: '11-4', sec: '11.4', title: 'Excursion: Erdős Numbers', optional: true},
        {id: '11-own', sec: '', title: 'Try it on your own'}
      ]},
    {n: 12, title: 'Distance',
      can: [
        'Find the best place to meet, so that nobody has to go far',
        'Find the points that are farthest apart',
        'Work out where you are from your distance to a few landmarks',
        'Compare the shortest route with the longest one'],
      lessons: [
        {id: '12-1', sec: '12.1', title: 'The Center of a Graph'},
        {id: '12-2', sec: '12.2', title: 'Distant Vertices'},
        {id: '12-3', sec: '12.3', title: 'Excursion: Locating Numbers'},
        {id: '12-4', sec: '12.4', title: 'Excursion: Detour and Directed Distance'},
        {id: '12-own', sec: '', title: 'Try it on your own'}
      ]},
    {n: 13, title: 'Domination',
      can: [
        'Light a whole park with as few lamps as possible',
        'Prove that fewer would not be enough',
        'Choose the lamps so that no two are next to each other'],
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

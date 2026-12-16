# Graphwalk

Interactive lessons in graph theory: read a few short ideas, then work directly on the graphs. Every answer is checked as you go.

**Live site:** https://khalidomer.github.io/graphwalk/

Created by Khalid Hassan. The lessons follow the sections of Gary Chartrand and Ping Zhang, *A First Course in Graph Theory* (Dover, 2012), and are meant to be used alongside it. Graphwalk is not affiliated with or endorsed by the authors or the publisher. Inspired by [learntoprove.org](https://learntoprove.org).

The lessons and software were written with Claude, an AI model made by Anthropic, under the author's direction. The mathematics is being reviewed by the author. Corrections are welcome: please [open an issue](https://github.com/KhalidOmer/graphwalk/issues).

## Licence

- Lessons (`content/`): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). You may share and adapt them for non-commercial use, with credit, under the same licence. See `LICENSE-lessons.md`.
- Code (`index.html`, `js/`, `css/`): MIT. See `LICENSE`.
- KaTeX (`vendor/katex/`): MIT, Khan Academy and other contributors. See `vendor/katex/LICENSE`.

## Running it

The site is plain HTML, CSS and JavaScript with no build step. Open `index.html` in a browser to try it, or publish the whole folder with GitHub Pages.

## Folders

- `content/course.js`: the list of units and lessons shown on the home page.
- `content/lessons/`: one file per lesson (for example `1-1.js` for Section 1.1).
- `content/words.js`: the word list, one line per word, each pointing at the idea card that introduces it.
- `js/`: the site itself (graph tool, exercise types, lesson player, saved progress).
- `css/app.css`: the look of the site.
- `vendor/katex/`: KaTeX, which typesets the maths.

## Editing a lesson

Lesson text is Markdown with LaTeX maths between `$...$`. Text written inside `` r`...` `` needs no doubled backslashes:

```js
explain: r`The size is at most $\binom{5}{2} = 10$.`
```

Each lesson has `ideas` (short explanation cards) and `exercises`. Exercise types:

- `choice`: one correct option (`options`, `answer` is the option's index from 0, optional `why` per wrong option; `numbered: true` and `claim` show the lines of an argument)
- `multi`: every option that applies (`options`, `answer` is a list of indices)
- `number`: a numeric answer (`answer`, optional `wrong` messages for common mistakes)
- `tiles`: build a set, or with `ordered: true` a sequence, by tapping tiles (`tiles`, `answer`; `reuse: true` lets a tile be used many times; optional `check(a)`)
- `pick`: tap vertices or edges on a graph (`pick: 'vertices'` or `'edges'`, `answer`; optional `check(selected, A, V)` when many answers are correct) With `pick: 'edges'` and `pickColor: 'red'`, the selected edges are drawn red and the rest blue (a red–blue coloring given by its red edges).
- `cut`: delete vertices (or, with `cut: 'edges'`, edges) and watch the components of what remains (`keep` lists vertices that cannot be deleted; `check(removed, A, G)`)
- `orient`: give every edge a direction (tap to direct, tap again to reverse); `check(D, GW.D)` gets the digraph `{V, A}`
- `paint`: paint every edge in one of `colors` colors (tap to cycle through them); `check(classes, g, A)` gets `{1: [edges], 2: [...], ...}`; `answer` is one list of edges per color. Each color also has its own dash pattern Add `palette: 'rb'` for a red–blue coloring (class 1 red and dashed, class 2 blue and solid).
- `label`: number the vertices (tap a vertex, then a number from 0 to `max`, by default the size); the edge labels |f(u) − f(v)| appear as the numbers go in, repeats in red. The default check asks for a graceful labeling; `check(nums, g)` can replace it; `answer` is `{vertex: number}`
- `drag`: drag the vertices (or move a focused vertex with the arrow keys) until no two edges cross; crossing edges turn red. Accepted when there are no crossings, no edge through a vertex and no touching vertices; `answer` is `{vertex: [x, y]}` for a plane drawing
- `contract`: take a minor by contracting edges or deleting vertices and edges (a two-way switch above the graph; undo and start again); `check(cur, A, steps)` gets the current graph `{V, E}`; `answer` is the list of edges to contract
- `locate`: tap vertices to form an ordered set W; the code r(v|W) of every vertex is listed under the graph, and vertices that share a code turn red. Any locating set with `size` vertices (default: the locating number, found by search) is accepted; `check(W, g, A)` can replace this; `answer` is one locating set
- `dominate`: tap vertices to form a set S; dominated vertices are shaded and the others keep a red ring. Any dominating set with at most `size` vertices (default: the domination number, found by search) is accepted; `check(S, g, A)` can replace this (used for minimal or independent dominating sets)
- `board`: place queens on an `n` × `n` chessboard (squares a1 to h8); attacked squares are shaded and uncovered ones outlined in red. Any covering with at most `queens` queens is accepted; `answer` is a list of squares
- `lights`: Lights Out. Tapping a vertex switches it and its neighbors; lit vertices are yellow and a counter shows the presses, with "Start again". `start` lists the vertices lit at the start (default: all). By default the answer is right when every light is off; `check(on, presses, g, A)` can replace this. `answer` is a list of vertices to press
- `factors`: paint some edges of a multigraph in `colors` colors (default 2; `names` renames them); edges may stay unpainted. `check(classes, A)` gets `{1: [edge indices], 2: [...]}`, an index being the edge's position in `graph.edges`; `answer` is one list of indices per color
- `paths`: draw several paths from `u` to `v`, each in its own color (`count`; `edgeDisjoint: true` for the edge version); they are checked for being internally disjoint
- `trace`: tap edges in the order Kruskal's or Prim's algorithm adds them (`algorithm: 'kruskal'` or `'prim'` with `start`; the graph needs `weights`); every order allowed by ties is accepted
- `build`: add edges or arcs to a graph; a `check(g, A)` function decides whether the student's graph is correct (`showComplement: true` draws the complement beside it as it grows)
- `walk`: tap a walk along the edges; `check(seq, g, A)` (`trail: true` counts used edges and warns when an edge is used twice; `note` replaces the instructions)
- `color`: color the vertices with `colors` colors (default 2; up to 7: blue, yellow, green, violet, teal, rose, brown). With more than 2 colors each colored vertex shows its color's number and conflicting edges turn red. `check(colors, g, A)` is optional; by default any proper coloring of every vertex is accepted
- `match`: pair the vertices of graphs `G` and `H` to give an isomorphism; every valid isomorphism is accepted
- `order`: put proof steps in order (`steps`, `answers` lists every valid order, `why` for distractor steps)
- `own`: a proof the student writes and compares with a model proof (end of each unit)

Edges can be written `'ab'`, `'a-b'`, `['a', 'b']`, and arcs of a digraph (`directed: true`) as `'a>b'`. Figures (`figures: [{graph, caption, alt}]`) can be added to ideas and exercises; mark every figure `small: true` to put up to four in a row (vertices with `label: ''` are then drawn as dots). Figures on idea cards draw themselves: vertices, then edges, then edge classes, colors and highlighted edges, each in the order they are listed, so list them in the order you would draw them (`draw: false` keeps a figure still). Such a figure can also have a walker: `walker: {at: 'u', path: ['w', 'x']}` walks by itself after the drawing (with `stuck: true` it shakes its head at the end), and `walker: {at: 'u'}` steps to the vertex the student taps when an edge leads there. Figures in exercises stay still. To write a name next to a vertex, give it `who: 'Uma'` (below it, or `side: 'left'`, `'right'` or `'above'`). The first lesson of each unit opens with an everyday example; `GW.friends` in `content/course.js` is the group of four people that several of them share. A graph can carry `highlight: [edges]`, `weights: {edge: number}`, `edgeClass: {edge: 1 to 6}` (colored edges, for example blocks, paths or factors; add `patterns: true` to give each color its own dash pattern), `numbers: {vertex: number}` (vertex labels with their edge differences), `colors: {vertex: 1 to 7}` (add `colorNums: true` to show the color numbers), and `dots: true` (unlabelled vertices drawn as dots in a full-size figure). A vertex label such as `'u_1'` is drawn with a subscript; write its edges as `'u_1-w_1'`. Add `dist: true` to a figure to make it a distance view: tapping a vertex shows its distance from every vertex, and a button shows every eccentricity with the central vertices in blue. Helpers for distance: `GW.G.dists(g, u)`, `ecc`, `center`, `periphery`, `codes(g, W)`, `clash(g, W)` (two vertices with the same code, or null) and `loc`; `GW.detour(g, u, v)` gives the length of a longest u–v path. A figure can also be a chessboard: `{board: {n, queens: [squares]}, caption}`. Domination helpers: `GW.G.undominated(g, S)`, `gamma`, `independent(g, S)`, `indDom`; `GW.queens` has `attacks` and `uncovered(n, Q)`. A figure can also be a cube drawn as a net, `{net: {top, left, front, right, back, bottom}, caption}`, with each face `'R'`, `'G'`, `'B'` or `'W'`. Add `dist: 'plain'` instead of `dist: true` for distances only, with ∞ for unreachable vertices and no eccentricities (for disconnected graphs). A multigraph (`multi: true`) can label each edge with `edgeLabels: [text per edge]`; `labelT` moves the labels of straight edges along the edge (0.5 is the middle). Deck helpers: `GW.G.deck(g)` lists the cards G − v, and `GW.G.sameDeck(d1, d2)` compares two decks up to isomorphism. A lesson entry in `content/course.js` with `optional: true` gets an "Optional" tag on the course map; "Continue" skips it and the lesson count leaves it out. A torus figure has `torus: true` and `wrap: {'a-b': [dx, dy]}` for edges that leave through one side of the rectangle (b is reached at b + (dx, dy)).

## Adding a lesson

1. List it in its unit in `content/course.js`.
2. Copy `content/lessons/1-1.js` to a new file named after the lesson's id in `content/course.js` and rewrite it. The page loads every lesson listed in `content/course.js`.
3. Add its new words to `content/words.js`.
4. If an exercise only makes sense right after the one before it ("On the same graph..."), give it `follows: true`: the daily review then leaves it out.

## Testing

Open `tests.html` in a browser. It gives each exercise's model solution to that exercise's checker and lists any that are rejected, and any lesson in `content/course.js` whose file did not load. It also checks that each word in `content/words.js` points at an idea card that mentions it. Run it after changing a lesson or anything in `js/`.

Progress is stored in each student's own browser; there are no accounts.

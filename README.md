# Backdrop wallpaper studio

A gallery of 86 procedurally drawn wallpapers in one HTML page. Pick a design, change its settings,
palette, seed, brightness and grain, save variations, and export a PNG at the size of your screen,
at common desktop and phone sizes, or at any size up to 8192 pixels a side. Everything is drawn on
your device, and the page works offline, straight from disk.
The palette menu lists 175 built-in palettes in eleven groups (nature, sky and weather, science, art and design,
scientific color maps, chart palettes, retro computers, editor themes, standards and transit, games, food), above your own saved ones.

The page is one file, `backdrop_maker.html`, built from the sources in this folder. This folder holds
everything it needs, so it can be copied or published on its own.  You can see an example of the page
this project generates [hosted here on GitHub](https://seligman.github.io/backdrop_maker/backdrop_maker.html)

## Building

```
python3 build.py
```

Python 3.8 or later, nothing else. It writes `backdrop_maker.html` into this folder. Open that file in
a browser, or serve it from anywhere: it needs no other file.

| | |
|---|---|
| `python3 build.py --out FILE` | write the page to FILE instead |
| `python3 build.py --check` | write nothing; exit 1 if the page is not what a build would write now |
| `python3 build.py --force` | overwrite the page even if it was edited by hand since it was built |

The built page's second line says where it was built from, and holds a digest of what was built. If
the page was changed by hand after that, the next build stops instead of overwriting the change:
move the change into `src/`, or pass `--force`. Edit the sources, not the built page.

Inside the Backdrop kit's project the page is written one folder up instead; see the end of this file.

## Running in Docker

```
docker compose up -d --build backdrop-maker
```

The image builds the page with `build.py`, then serves it with Caddy, compressed, as a non-root user on a
read-only filesystem. `compose.yaml` publishes it on port 8092. To update, pull and rebuild:

```
git pull --ff-only
docker compose build --pull backdrop-maker
docker compose up -d backdrop-maker
```

## What's where

| path | what it holds |
|---|---|
| `build.py` | the build: puts `src/page.html` and what it includes together into one page |
| `Dockerfile`, `Caddyfile`, `compose.yaml` | the container: build the page, serve it with Caddy on port 8092 |
| `src/page.html` | the page itself: head, markup, and include lines for everything else, in order |
| `src/style.css` | all the page's CSS |
| `src/fonts/` | DM Sans, regular and bold, as WOFF, and its licence (`OFL.txt`) |
| `src/engine/` | the drawing engine: palettes, the designs and their settings, `paint()` and `subdue()` |
| `src/engine/engine.js` | the engine's parts, in order, between its `// @engine-begin` and `// @engine-end` lines |
| `src/engine/catalogue.js` | palettes, the setting helpers (`range`, `toggle`, `choice`) and every design's entry |
| `src/engine/blurbs.js` | one sentence about each design, shown under its name |
| `src/engine/order.js` | the gallery's order, the New filter, and `defaultState()` |
| `src/engine/paint.js` | `paint()`: the helpers every design draws with, an include line per design, and the finish (grain, brightness, subdued) |
| `src/engine/draw/<id>.js` | how one design is drawn: its `function <id>(){...}` inside `paint()`. Files starting `_` hold helpers several designs share |
| `src/engine/subdue.js` | `subdue()`, the softening pass for the subdued finish |
| `src/app/` | the page's behaviour, in eight parts: `basics` (DOM helpers, icons, storage, theme), `render` (drawing workers, gallery tiles, the preview), `gallery` (drafts, saved variations, filters, shuffle), `editor` (settings, undo and redo, palettes), `export` (PNG sizes and export), `lightbox`, `page-mode` (Page background mode) and `route` (addresses) |
| `vendor/backdrop-kit.js` | the Backdrop kit, for Page background mode (see "The kit inside", below). Not edited here |

## How the page is put together

`build.py` reads `src/page.html` and replaces each include line with the file it names. An include
line holds nothing but one of these, whichever suits the place it is in:

```
<!-- @include PATH -->      /* @include PATH */      // @include PATH
```

PATH is relative to the file the line is in, and must stay inside this folder. Included files can
include others: `page.html` includes `engine/engine.js`, which includes `paint.js`, which includes
each `draw/<id>.js`. A file goes in exactly as it is, so the built page is easy to read against
the sources.

In an included `.css` file, `url(PATH)` naming a file in this folder becomes a `data:` URL, which is
how the fonts travel inside the page. Other `url()`s (`data:`, `https:`, `#id`) are left alone.

The build stops with a message if an include names no file or a file outside this folder, if a
line starts like an include but isn't one (a path with a space, or something after the path), if
files include each other in a loop, or if a `.js` file holds `</script` (or a `.css` file
`</style`): the browser would end the element there. In a string, write `<\/script>`.

Line endings and a byte-order mark in the sources make no difference: the page is the same from a
Windows checkout, and is always written with LF line endings.

## The code

The page has two scripts. The first is the kit (optional). The second is one script made of
`src/engine/` and then `src/app/`, in the order `page.html` lists them. They share one scope, so a
top-level name in one file is visible in the files after it.

The engine is everything that draws, and it holds no DOM code. Its interface:

- `palettes`: `{name: ['#rrggbb' x 5]}`, each going from shadow to highlight.
- `designs` and `byId`: every design as `{id, name, category, palette, seed, grain, controls}`, in gallery order.
- `blurbs`: `{id: sentence}`.
- `defaultState(design)`: a design's starting state, `{id, seed, colors, values, brightness, intensity, grain, subdued, darkText}`.
- `paint(canvas, state)`: draws that state on the canvas, a 16:9 picture at the canvas's size.
- `subdue(canvas, darkText)`: the subdued finish (`paint()` calls it when `state.subdued` is set).

The page draws in Web Workers when it can, and it makes a worker from the source text of `paint()`
and `subdue()` (their `toString()`). So those two functions take nothing from outside themselves:
everything a design uses must be inside `paint()`, which is why the `draw/` files are included
inside its body, not beside it. Use only `paint()`'s own helpers, the design's state and the
JavaScript built-ins there.

A design draws in a 1920 x 1080 coordinate space, whatever the canvas size. Inside its function it
has, from `paint.js`:

| name | what it is |
|---|---|
| `C`, `W`, `H`, `s` | the 2D context, 1920, 1080, and the scale from those units to the canvas |
| `p`, `v`, `seed`, `id` | the five colours (`p[0]` shadow to `p[4]` highlight), the design's settings by id, the seed, the design's id |
| `R()`, `pick(a, b)`, `sign()`, `random(stream)` | seeded random numbers: 0 to 1, between a and b, ±1, and a new generator for a separate stream (use one per part, so changing one part leaves the others alone) |
| `noise(x, y)`, `fbm(x, y, octaves, persistence)`, `field(fn)` | value noise, fractal noise, and a fill of the whole canvas pixel by pixel, at the canvas's own resolution |
| `shade(t)`, `blend(a, b, t)`, `alpha(col, a)`, `rgb(col)` | a colour along the palette (0 to 1), a mix of two colours, a colour with alpha, a colour's [r, g, b] |
| `rect`, `circle`, `halo`, `line`, `path`, `terrain`, `linear`, `vertical`, `radial`, `stops`, `rotate` | drawing shorthands |
| `offscreen(w, h)` | a scratch canvas of that size in pixels. Use it instead of `new OffscreenCanvas`, which some browsers lack |
| `star`, `starField`, `sun` | sky pieces |
| `sat`, `mix`, `smooth`, `P` (π), `T` (2π), `rad` (π/180), and from `Math` only `sin`, `cos`, `pow`, `sqrt`, `abs`, `exp`, `floor`, `min`, `max`, `round`, `hypot` | arithmetic. Write any other `Math` function in full (`Math.ceil`, `Math.atan2`, ...). `sign()` is the seeded ±1 above, not `Math.sign` |

`draw/_primitives.js` adds `fill`, `poly`, `oval`, `segment`, `regular`, `fogBank`, `pine` and
`birds`, and `draw/_leaf.js` adds `leaf`.

## Adding or changing a design

1. **Palette.** Use an existing one, or add `'Name':'rrggbb rrggbb rrggbb rrggbb rrggbb'` (shadow to
   highlight) to a palette block in `engine/catalogue.js`.
2. **Entry.** Add `design('id','Name','Category','Palette',seed,grain,[settings])` to one of the lists
   in `engine/catalogue.js`; those in `newestDesigns` show under the New filter. The categories are
   Abstract, Fractal, Geometric, Landscape, Nature, Pattern and Space. `seed` is the starting
   pattern and `grain` the starting grain (0 to 100).

   The id is lowercase letters and digits, starting with a letter: it appears in addresses, and
   it becomes the name of a function inside `paint()`. So it must not be a JavaScript reserved
   word, or a name `paint()` already has (those in the table above, and anything else declared in
   `paint.js`, `draw/_primitives.js` or `draw/_leaf.js`). The build doesn't catch that: a clash
   with a `const` stops the whole page with an error, and a clash with a function quietly replaces
   that helper in every design (an id `sun` changes Ridgelines, Dunes and Harbor). In the Backdrop
   kit's project it must also not be one of the kit's own design ids, such as `ridgelines`,
   `threads`, `starchart` or `halftone` (the kit's build refuses those).
3. **Settings.** `range(id, label, init, min, max, unit, step)`, `toggle(id, label, init)` and
   `choice(id, label, init, ['Option', ...])`, a menu whose value is the option's index. Write the
   arguments as plain literals: the Backdrop kit's build reads them (see the end of this file).
   When you add a setting to a design that exists, make its default draw what the design drew
   before: a saved variation without that setting gets the default.
4. **Blurb.** One sentence in `engine/blurbs.js`.
5. **Order.** Put the id in `sequence` in `engine/order.js`. A design missing from it is not shown.
6. **Drawing.** Write `engine/draw/<id>.js` holding `  function <id>(){ ... }`, indented two spaces
   like the others. Add `  // @include draw/<id>.js` to `engine/paint.js` with the others, and the
   id to the list in the `({...})[id]()` line near the end of `paint()`, which calls the design's function.
7. **Build** (`python3 build.py`), open the page, and look at the design at a few seeds and at every
   setting's extremes.

The same design must draw the same picture every time from the same state: use `R()` and the other
seeded helpers, never `Math.random()` or the time.

## Addresses

The page's addresses are hashes, so they work from disk too: `#gallery`, `#saved`, `#design/<id>`
(that design in the editor) and `#saved/<uid>`. `#design/<id>/<settings>` opens a design with
settings: URI-encoded JSON `{seed, colors, values, brightness, intensity, grain, subdued, darkText,
crop}`, each optional, `crop` being the frame's position `{x, y}`, each 0 to 1. Anything in it that
makes no sense keeps the design's default, a setting is held to its range and step, and each such
link is applied once per page load. While a design is open, the editor keeps the address in this
form, so the browser's Share or a bookmark carries the exact variation; the rewrite adds no step to
Back. Saved variations, unsaved edits to the gallery's designs and the page's preferences (theme,
finish, sizes, Page background settings) are kept in the browser's local storage, under keys
starting `backdrop.1.`, so they survive a reload; undo history lasts until the page is closed. In
the Saved view, **Export saved** writes them to `backdrop-saved.json` and **Import** adds such a
file's variations, skipping those already there.

## The kit inside

`vendor/backdrop-kit.js` is the Backdrop kit, which draws designs as a web page's background. The
page uses it for its Page background mode: the chosen design behind a sample page, fitted to the
page's colours, with the code a site would use. The page hands the kit its own engine, so every
design here, including one you add, shows in that mode's preview without the kit being rebuilt.

The code that **Copy page code** gives loads `backdrop.js`, which is `dist/backdrop.js` from the
Backdrop kit's project; this folder doesn't hold it. `vendor/backdrop-kit.js` is no stand-in: it
lacks the studio's engine, so on a site it draws only the kit's own eight designs. A design added
here reaches `dist/backdrop.js` only when the kit's project is rebuilt from these sources, and
until then the copied code draws Facets in its place.

The kit is built by the Backdrop kit's own project, which writes this file. Leave it as it is. To
build the studio without it, take its `<script id="backdrop-kit">` element, and the comment above
it, out of `src/page.html`: the page then hides Page background mode and is a wallpaper studio only.

## In the Backdrop kit's project

This folder started as part of the Backdrop kit, where the studio's engine is also the source of
most of the kit's designs. When the folder above holds the kit's `build.py` and `src/runtime.js`,
this `build.py` writes the page there, as `../backdrop_maker.html`, where the kit's own build and
its users expect it.

There, run the kit's own build after changing designs, in the folder above:
`python3 build.py --minify /path/to/esbuild`. It reads the engine from these sources, builds the
kit's files, writes the kit into `vendor/backdrop-kit.js`, and then builds the page. Without
`--minify` it writes an unminified kit (about 480 KB instead of 226 KB), so the page grows by
about 255 KB, and it deletes the kit's `.min.js` files. This folder's `build.py` alone rebuilds
only the page.

## Fonts and licence

The page embeds DM Sans, Copyright 2014 The DM Sans Project Authors, under the SIL Open Font
License 1.1. The licence is in `src/fonts/OFL.txt`, and the built page carries it too, at its end.

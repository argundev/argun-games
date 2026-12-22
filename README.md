<div align="center">

**English** · [Türkçe](README.tr.md)

</div>

<div align="center">

# Argun Games

**100 mini games you can play in your browser. No downloads, no sign-up, just play.**

[games.argun.dev](https://games.argun.dev) · [argun.dev](https://argun.dev)

</div>

---

## Games

| Category | Count | Examples |
|---|---:|---|
| Arcade | 35 | Snake, Bricks, Flap |
| Puzzle | 28 | Sudoku, Mines, Memory, Merge |
| Reflex | 21 | Aim, Whack, React, Hue |
| Board | 16 | Tic-Tac-Toe, Four, Five, Boxes |

## Highlights

- **Opens instantly:** Each game is one lightweight HTML page.
- **Works on phones:** Touch and keyboard controls.
- **Consistent look:** All games share one visual style.

## Project structure

```
index.html          Home page (built from the catalog)
<game>/index.html   Each game has its own folder
assets/             Shared styles, game helpers, catalog.js
```

To add a game, create its folder and add one line to `assets/catalog.js`.

## Run it locally

```bash
python3 -m http.server 8080
```

## Deployment

Served as a static site on `nginx`, using the included Dockerfile.

---

<div align="center">

Made by Argun · [argun.dev](https://argun.dev)

© Argun. All rights reserved.

</div>

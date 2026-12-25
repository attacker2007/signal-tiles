# Signal Tiles

Point to a picture, share a message. Signal Tiles is a customizable visual communication board for situations where speaking is difficult or inconvenient. It includes illustrated tiles, spoken phrases, English and Spanish presets, printable boards and local backups.

**Open the studio:** https://attacker2007.github.io/signal-tiles/

## Getting started

1. Choose a board in the sidebar and select a tile. Its message appears below the board and is spoken when voice is on.
2. Switch voice language between English and Spanish, turn speech off, or repeat the last message.
3. Use **Edit board** or **New board** to change labels, spoken phrases, pictures and colors. Add, remove or reorder tiles in the editor.
4. Select **Print** for a paper version of the active board. Use **Export JSON** to back up all boards and **Import JSON** to add boards from a backup.

Boards and preferences are saved in browser local storage. Clearing site data removes them. Speech depends on the voices available in your browser and operating system. Some voices may require a network connection. Custom Spanish phrases are optional and fall back to English when missing.

Signal Tiles is a general communication aid. It is not an emergency service or a replacement for an individually tailored communication system.

## Run locally

Open `index.html` in a browser. For a local server, run `python -m http.server 8000` in this folder and visit http://localhost:8000.

## Test

With Node.js installed, run `node --test tests/core.test.js`.

## Deployment

The site is static and has no build step. In GitHub repository settings, choose **Pages → Deploy from a branch → main / (root)**.

## License

MIT. See [LICENSE](LICENSE).

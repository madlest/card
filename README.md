# Madlest's profile site

A small personal site for Madlest, live at [card.madlest.my.id](https://card.madlest.my.id).

## Pages

| File | Purpose | Contents |
|---|---|---|
| `index.html` | Home | Links, contact, support, and the Susur lyrics app |
| `comms.html` | Commissions | Status, terms, and prices for vocal tuning and timing |
| `ref.html` | OC references | Character details and art gallery |

## Editing

- The pages are plain HTML, CSS, and JavaScript, with no build step. Open `index.html` in a browser to preview changes.
- `assets/css/site.css` styles every page. The main colors and fonts are in `:root` at the top.
- `assets/js/site.js` plays the Susur demo on the home page and runs the gallery viewer on the references page.
- To open or close commissions, change the `status` line near the top of `comms.html`.
- The images shown when a link is shared are `card.jpg`, `card_comms.jpg`, and `card_ref.jpg` in `assets/images`. They are screenshots, so replace them if the top of a page changes.

## Publishing

Push to `main`. The live site picks up the change within 5 minutes. A copy is also published at [madlest.github.io/card](https://madlest.github.io/card/).

## Credits

The artwork belongs to its artists. Names are shown with the art where known.

# Madlest's profile site

A small personal site for Madlest, live at [card.madlest.my.id](https://card.madlest.my.id).

## Pages

| File | Purpose | Contents |
|---|---|---|
| `index.html` | Home | Links, contact, support, and the Susur lyrics app |
| `comms.html` | Commissions | Status, terms, and prices for vocal tuning and timing |
| `ref.html` | OC references | Character details and art gallery |

## Editing

- The pages are plain HTML, CSS, and JavaScript, with no build step. Links between pages leave out `.html`, so preview changes with a server that supports that, such as `npx serve`.
- `assets/css/site.css` styles every page. The main colors and fonts are in `:root` at the top.
- `assets/js/site.js` runs the chibi, plays the Susur demo on the home page, and runs the gallery viewer on the references page.
- `comms.html` holds both languages: elements marked `lang="en"` and `lang="id"`. Change both when editing the text. Prices are only written once.
- The language follows the visitor's browser and time zone. Add `?lang=en` or `?lang=id` to the link to choose it yourself.
- What the chibi says when clicked is the `lines` list in `assets/js/site.js`. Its first line on each page is the `bubble` text in the HTML.
- To open or close commissions, run `./komisi buka` or `./komisi tutup`, or change the word in [`status.txt`](https://github.com/madlest/card/edit/main/status.txt) on GitHub. Typing "buka" or "tutup" on the commissions page also opens that file. The text for both states is in `comms.html` (`data-open` and `order`).
- The images shown when a link is shared are `card.jpg`, `card_comms.jpg`, and `card_ref.jpg` in `assets/images`. They are screenshots, so replace them if the top of a page changes.

## Publishing

Push to `main`. The live site picks up the change within 5 minutes. A copy is also published at [madlest.github.io/card](https://madlest.github.io/card/).

## Credits

The artwork belongs to its artists. Names are shown with the art where known.

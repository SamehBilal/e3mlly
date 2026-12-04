# e3mlly · اعملّي

A gift shop and gift-suggestion engine in one: people pick a moment (Couples, Kids, Family visit…), or describe the
person in one sentence and let the finder suggest; then they personalise the gift, write the card, and choose how it
travels — a surprise to the recipient (optionally anonymous), gift-wrapped to themselves, or pickup.

Static files only (no build step), English and Arabic (RTL). The look is Troko's (near-black, cream, lime, purple,
Archivo + JetBrains Mono, pill chips, sparkles) with the love-notes paper from `safe` (taped notes, the envelope,
handwritten cards).

## Run it

```powershell
node tools/serve.mjs 5180
```

Then open http://localhost:5180. It also runs as-is on GitHub Pages.

## Pages (hash routes)

| Route | What's on it |
| --- | --- |
| `#/` | Hero with an envelope reading out sample cards, the moments as taped notes, the one-sentence finder, how it works, trending gifts, the three delivery ways, FAQ |
| `#/shop?cat=kids&i=science&max=1000&sort=low` | All gifts, filtered by moment, interest and price; filters stay in the URL |
| `#/finder?q=…` | The gift finder: a sentence and/or chips (who, age, interests, budget, occasion, vibe) → ranked suggestions with a match % and the reasons |
| `#/p/<id>` | One gift in five steps: options & engraving, wrapping paper, the card (design, font, message, anonymous), delivery, extras — with a live preview and total. `?edit=<key>` edits a cart line |
| `#/cart` | Cart and checkout (cash/card on delivery or InstaPay after a call — no card numbers on the site) |
| `#/done/<order>` | Confirmation, progress, and for every surprise the link the recipient opens |
| `#/orders` | Orders placed from this device |
| `#/open/<card>` | What the recipient sees: a sealed envelope that opens to the card, signed by the sender or "a secret admirer" |

## Code

| File | What it is |
| --- | --- |
| `assets/js/data.js` | The catalogue: moments, interests, vibes, products (price, age range, interests, options, engravable text), add-ons, wraps, card designs, delivery ways, cities |
| `assets/js/engine.js` | The suggestion engine: `parse(sentence)` reads who/age/interests/budget from English or Arabic; `suggest(query)` scores every product and returns the reasons |
| `assets/js/core.js` | Language, money, the cart and orders (localStorage), the recipient link |
| `assets/js/ui.js` | The gift card, envelope, wrapped box, product tile and card |
| `assets/js/app.js` | Header, footer, router |
| `assets/js/pages/*.js` | One file per page |
| `assets/css/app.css` | All styles |

To add a gift, add an entry to `PRODUCTS` in `data.js`; the shop, the categories' counts and the finder pick it up.

## Not real yet

There is no backend: the cart and orders live in the browser, order progress moves on a timer, and nothing is
charged. To go live it needs an orders API (or a store platform), real product photos, and a payment provider.

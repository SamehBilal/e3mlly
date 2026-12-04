# e3mlly · اعملّي

A gift shop and gift-suggestion engine in one: people pick a moment (Couples, Kids, Family visit…), or describe the
person in one sentence and let the finder suggest; then they personalise the gift, write the card, and choose how it
travels — a surprise to the recipient (optionally anonymous), gift-wrapped to themselves, or pickup.

Static files only (no build step), English and Arabic (RTL). The look is its own: warm paper, ink, a ribbon red and
plum, Fraunces + Manrope (Readex Pro in Arabic), gift tags with punched holes, a scrolling ribbon band, wrapped boxes
whose paper and ribbon follow what you pick, and a night-sky reveal for the recipient. There are no emoji: every icon is drawn by hand in `icons.js` (ink lines with a slight wobble, motion strokes, an off-register colour spot).

The layout borrows the shape of a gift store: a utility bar, then search · logo · saved/cart, a category row with icons, a strip of perks, shop-by-who and shop-by-moment, and collection pages with a breadcrumb, an expandable intro, a filter bar and cards with a heart and a “Customise now” button.

The catalogue is 33 real, branded products (Fujifilm Instax, Kindle, Pandora, Stanley, JBL, BRIO, Godiva,
Siwa dates, a Khan el-Khalili fanous…) with approximate Egyptian prices. Photos are from Wikimedia Commons and each
product page credits its photographer and licence.

## Run it

```powershell
node tools/serve.mjs 5180
```

Then open http://localhost:5180. It also runs as-is on GitHub Pages.

## Pages (hash routes)

| Route | What's on it |
| --- | --- |
| `#/` | Hero that is the finder (one sentence + example chips) beside a photo collage, the ribbon band, the nine moments, a live finder demo, how it works, trending gifts, the three delivery ways, FAQ |
| `#/shop?for=him&cat=birthday&i=tech&max=2000&sort=low` | A collection: for him / her / kids / parents, or a moment, narrowed by interest and price; filters stay in the URL |
| `#/saved` | Gifts hearted on this device |
| `#/finder?q=…` | The gift finder: a sentence and/or chips (who, age, interests, budget, occasion, vibe) → ranked suggestions with a match % and the reasons |
| `#/p/<id>` | One gift in five steps: options & engraving, wrapping paper, the card (design, font, message, anonymous), delivery, extras — with a live preview and total. `?edit=<key>` edits a cart line |
| `#/cart` | Cart and checkout (cash/card on delivery or InstaPay after a call — no card numbers on the site) |
| `#/done/<order>` | Confirmation, progress, and for every surprise the link the recipient opens |
| `#/orders` | Orders placed from this device |
| `#/open/<card>` | What the recipient sees: a wrapped box; tap it, the lid flies off and the card rises out, signed by the sender or "a secret admirer" |

## Code

| File | What it is |
| --- | --- |
| `assets/js/data.js` | The catalogue: moments, interests, vibes, products (price, age range, interests, options, engravable text), add-ons, wraps, card designs, delivery ways, cities |
| `assets/js/engine.js` | The suggestion engine: `parse(sentence)` reads who/age/interests/budget from English or Arabic; `suggest(query)` scores every product and returns the reasons |
| `assets/js/core.js` | Language, money, the cart, saved gifts and orders (localStorage), the recipient link |
| `assets/js/icons.js` | The drawn icon set — `icon(name, cls, spot)` returns an inline SVG |
| `assets/js/ui.js` | The gift card, wrapped box, photo tile (with emoji fallback), price tag and product card |
| `assets/js/share.js` | WhatsApp orders (`WHATSAPP` = the shop number), share links, and the page's meta tags |
| `assets/js/app.js` | Header, footer, router, the floating WhatsApp button |
| `assets/js/pages/*.js` | One file per page |
| `assets/css/app.css` | All styles |
| `manifest.webmanifest`, `sw.js` | The installable app: icons, screenshots, shortcuts, and offline support |
| `p/`, `for/`, `moment/`, `shop/`, `finder/` | Share pages — generated, see below |

To add a gift, add an entry to `PRODUCTS` in `data.js`; the shop, the categories' counts and the finder pick it up. Give it a Wikimedia
Commons `photo` credit and fetch the image once:

```powershell
node tools/fetch-photos.mjs
```

It saves `assets/img/<id>.jpg` (800px wide) and skips photos already there. If a photo is missing the tile shows the
product's drawn icon instead.

## Sharing, WhatsApp and the app

- **WhatsApp orders.** "Order on WhatsApp" on every gift and in the cart sends the whole order — options, engraving, wrap, card, delivery, extras, total — as one message. Put the shop's number in `WHATSAPP` in `assets/js/share.js` (international form, no +, e.g. `201012345678`); while it's empty WhatsApp asks which chat to send it to.
- **Link previews.** WhatsApp, Messenger and Facebook don't run JavaScript and ignore everything after `#`, so each gift, collection and moment has a small static page (`p/<id>/`, `for/<id>/`, `moment/<id>/`) with its own title, description and photo that forwards to the store. Share links and WhatsApp messages use those. After changing the catalogue, rebuild them (and `sitemap.xml`):

  ```powershell
  node tools/build-share.mjs
  ```

- **App icons, share card and install screenshots** are drawn by `tools/brand.html` and shot with Edge headless (start the local server first):

  ```powershell
  node tools/make-images.mjs
  ```

- **Offline.** `sw.js` keeps the store's files; bump `VERSION` in it when you add a new script file.

## Not real yet

There is no backend: the cart and orders live in the browser, order progress moves on a timer, and nothing is
charged. To go live it needs an orders API (or a store platform), confirmed prices and stock, its own product photography, and a payment provider.

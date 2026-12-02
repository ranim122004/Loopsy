# Loopsy website — how it works

Plain HTML, CSS and JavaScript. No build step. It runs on GitHub Pages at **loopsy.shop**.

## Where things are

| What | File |
|---|---|
| **All products, prices, colours, photos** | `assets/js/products.js` |
| Categories, collection order, collection titles and badges | top of `assets/js/products.js` (`CATEGORIES`, `COLLECTIONS`) |
| Home page "New & loved" row | `FEATURED` in `assets/js/products.js` |
| Delivery fees, WhatsApp number, email, Formspree forms | `DELIVERY_FEES` and `SHOP` in `assets/js/products.js` |
| Colours, fonts, layout | `assets/css/style.css` (brand colours are at the top) |
| Header, footer, menu, search, cart, category pages | `assets/js/site.js` |
| Product page | `assets/js/product.js` |
| Checkout (sends orders to Formspree) | `assets/js/checkout.js` |
| Home page text (About, Contact) | `index.html` |
| Product photos (small WebP files) | `img/p/` |
| Logo, hero slides, category covers | `img/site/` |

## Add a new colour to an existing collection

1. Make the photo small and fast:
   ```
   python tools/optimize_images.py "Kai - Pink.jpeg"
   ```
   It prints the image line to use, for example `image: 'img/p/kai-pink',`.
2. In `assets/js/products.js`, copy one product of that collection (for example `"kai-brown": { … },`) and paste it right under it.
3. Change the copy's **key and id** to something new and unique (`"kai-pink"`), and update `name`, `swatchColor` and `image`.
   Keep `categoryLabel` the same, because that is what puts the new colour in the collection.
4. Save, commit and push. The colour now shows on the category page, the product page, in search and in the cart.

You can also skip step 1 and write a normal path, like `image: 'photos/kai-pink.jpg'`. That works too, but the photo loads slower.

## Add a whole new collection

1. Add its products to `products.js`, all with the same new `categoryLabel` (for example `'Luna Collection'`).
2. Add that label to the right category's `collections` list in `CATEGORIES`. Its position in the list is its position on the page.
3. Optional: give it a card title or a badge in `COLLECTIONS`:
   `'Luna Collection': { title: 'Luna', badge: 'New' },`

## Hide a product without deleting it

Add `hidden: true,` to the product.

## Price that changes with the size

See the Moon bags (`variantGroups` + `variantPricing`) or the sleeves (`sizeOptions` + `variantPricing`) in `products.js`, and copy that pattern.

## After you change CSS or JS

Browsers keep old copies for a while. In every `.html` file, change `?v=1` to `?v=2` (then 3, and so on) so visitors get the new version straight away.
Changes to products.js need the same bump.

## Old links still work

Old page addresses (`airpods.html`, `donut.html`, `wristle.html`, …) are now tiny pages that forward to the right place in the new shop.
Links already shared on Instagram or WhatsApp keep working. Product links (`product.html?id=…`) use the same ids as before.

## Loopsy Home: products customers customise

Home products use `options` instead of separate products per colour. See `"home-tray"` in `products.js`:

- `price` is the starting price, shown as "From $X".
- Each option has `choices`. A choice can have:
  - `price` to set the price (sizes)
  - `add` to add to it (for example +$1 for a wooden base)
  - `hint` for the small grey text (for example `"15 cm"`)
  - `image` to switch the photo (shapes)
  - `preview` for the shape of the colour preview: heart, circle, square, rectangle or desk
- `type: "colour"` shows the shared yarn colours from `YARN_COLOURS`, plus the "write your preference" box.
- `showIf: { style: "Two-tone" }` shows an option only after that choice is picked (see the Mini Desk Set rim colour).

**Yarn colours:** edit `YARN_COLOURS` once, and every Home product updates. Add `soldOut: true` to grey a colour out.

**Christmas items** are normal products with fixed colours (like the bags). Their `note` shows in the orange box on the product page, and the badge comes from `COLLECTIONS`.

**Ask on WhatsApp** links under the cards are turned on with `whatsappOnCards: true` on the Home category.

## Discount codes and the welcome popup

- **Codes** are in `DISCOUNT_CODES` in `products.js`, for example `LOOP15: 15` (15% off). They take the percentage off the **items only**; delivery is never discounted. Add a line for a new code, or delete one to switch it off.
- **Welcome popup** settings are in `WELCOME_POPUP`. Each visitor sees it once, on their first visit, never on the checkout page. Set `show: false` to turn it off, or change the code, texts or image (`img/site/promo-480.webp` / `-900.webp`).
- Orders that use a code show it in the email: `Discount (LOOP15, 15% off items): -$X`, plus `discount_code` and `discount` fields.

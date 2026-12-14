# ATHLETICA WEAR

Premium women's activewear store — **For The Woman You're Becoming.**
Built for **Cash on Delivery (COD)** across Morocco. No payment gateway: the
checkout collects the customer's details and routes the order to you (and
optionally straight to your WhatsApp).

**Stack:** Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · JavaScript.
No database — the cart lives in `localStorage` and orders are handed off to you
manually, exactly how COD shops operate.

---

## Run it

```bash
npm install      # first time only
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

---

## The 3 files you'll actually edit

### 1. `data/products.js` — your catalogue
Every product is an object. To add/edit a product, copy a block and change the
fields. Photos live in `public/products/`.

```js
{
  slug: "love-set-red-wine",     // the URL: /shop/love-set-red-wine
  name: "Love Set",
  family: "love",                 // products sharing a family show up as colour swatches
  color: "Red Wine",
  swatch: "#722f37",              // the little colour dot
  category: "Sets",               // also used by the shop filter
  price: 449,                      // MAD
  compareAt: 549,                  // optional — shows a crossed-out price + "Save X%"
  badge: "Bestseller",            // optional — "Bestseller" / "New"
  featured: true,                  // show on the homepage "Collection" row
  rating: 4.9, reviews: 128,
  images: ["/products/love-set-red-wine-1.jpg", "/products/love-set-red-wine-2.jpg"],
  description: "…",
  details: ["…", "…"],
}
```
Items with `comingSoon: true` and `images: []` render a tasteful **"Add picture
here"** placeholder and a *Coming soon* badge — that's the 4 leggings/bra/hoodie
products at the bottom of the shop. Add their photos + remove `comingSoon` to go
live, or delete the blocks if you don't want them.

### 2. `data/config.js` — your business details
```js
whatsapp: "212600000000",   // ⚠️ REPLACE with your real WhatsApp number
                            //    (international format, no +, no spaces)
email: "hello@athleticawear.ma",
instagram / tiktok: "…",
freeShippingThreshold: 600, // free delivery at/above this subtotal (MAD)
deliveryFee: 30,            // flat COD delivery fee below the threshold (MAD)
```
The WhatsApp number is used by the **product page "Order on WhatsApp"** link and
the **checkout "Confirm faster on WhatsApp"** button (it pre-fills the full order
as a message). Until you set it, those point to a placeholder number.

### 3. `public/` — your images
- `public/products/…` — product photos (already wired to the catalogue).
- `public/lifestyle/…` — homepage hero + storytelling photos.
  - **Hero:** swap `public/lifestyle/hero.jpg` to change the homepage banner.
- Your original full-resolution sources are untouched in `Products/` and
  `Pictures/` at the project root.

---

## Where things are

```
app/
  page.js              Homepage (Hero, About, Collection, Gallery, CTA)
  shop/page.js         Shop — filterable product grid
  shop/[slug]/page.js  Product detail (gallery, sizes, colours, add-to-cart)
  checkout/page.js     COD checkout form + order confirmation
components/
  home/…               Homepage sections
  cart/…               Cart state (CartProvider) + slide-out drawer
  shop/…               Shop grid, product gallery, add-to-cart
  ProductCard.js       Reusable product card (shop + homepage + "related")
  Navbar / Footer / …  Site chrome
data/                  products.js + config.js  ← edit these
lib/format.js          MAD price formatting
```

## How an order works (COD)
1. Customer adds a set (with size) → cart drawer → **Checkout**.
2. They fill **name, phone, city, address** (no online payment).
3. On confirm: an order reference is generated, the order is saved to the
   browser's `localStorage` (`athletica_orders`), and they get a **"Confirm on
   WhatsApp"** button that sends you the full order. You call to confirm and
   deliver — cash on arrival.

> For a real shop you'll eventually want orders to reach you automatically
> (email/Google Sheet/Telegram/WhatsApp API). That's the one piece that needs a
> tiny backend or a form service — easy to add later.

// Generates kiwi-admin/supabase/seed.sql from the live Athletica catalogue.
// Run:  node scripts/gen-seed.mjs > ../kiwi-admin/supabase/seed.sql
import { products } from "../data/products.js";

const DOMAIN = "https://athleticawear.com";
const SIZES = ["XS", "S", "M", "L", "XL"];

// Real stock per product+size (from the owner). Missing size = 0.
const STOCK = {
  "love-set-red-wine":   { S: 1, M: 2, L: 3, XL: 1 },
  "love-set-blush-pink": { S: 3, M: 3, L: 3, XL: 1 },
  "love-set-black":      { S: 2, M: 2, L: 3 },
  "sculpt-set-black":    { XS: 2, S: 3, M: 3, L: 1, XL: 2 },
  "sculpt-set-burgundy": { XS: 1, S: 2, L: 3, XL: 1 },
  "sculpt-set-grey":     { XS: 2, S: 3, M: 2, L: 2, XL: 1 },
  "elevate-set-purple":  { L: 2 },
  "elevate-set-blue":    { XS: 1, S: 1, M: 1, L: 3 },
};

const esc = (s) => (s == null ? "null" : `'${String(s).replace(/'/g, "''")}'`);
const arr = (a) =>
  a && a.length ? `array[${a.map(esc).join(",")}]::text[]` : `'{}'::text[]`;

const out = [];
out.push("-- ATHLETICA WEAR — product + stock seed (generated). Run after schema.sql.");
out.push("-- Safe to re-run: products skip if present, stock is upserted to these values.");
out.push("");
out.push(
  "update public.store_settings set " +
    "whatsapp='212660157003', email='hello@athleticawear.com', " +
    "instagram='https://instagram.com/athleticawear__', " +
    "free_shipping_threshold=600, delivery_fee=30 where id=1;"
);
out.push("");

products.forEach((p, i) => {
  const images = (p.images || []).map((u) => DOMAIN + u);
  out.push(
    `insert into public.products ` +
      `(slug,name,family,color,swatch,category,price,compare_at,badge,description,details,images,featured,active,rating,reviews,sort_order) values (` +
      `${esc(p.slug)},${esc(p.name)},${esc(p.family)},${esc(p.color)},${esc(p.swatch)},${esc(p.category)},` +
      `${p.price},${p.compareAt ?? "null"},${esc(p.badge)},${esc(p.description)},` +
      `${arr(p.details)},${arr(images)},${p.featured ? "true" : "false"},true,` +
      `${p.rating ?? "null"},${p.reviews ?? 0},${i}) ` +
      `on conflict (slug) do nothing;`
  );
});

out.push("");
out.push("-- Real stock per size (XS–XL); upserts so it also corrects a prior run");
products.forEach((p) => {
  const st = STOCK[p.slug] || {};
  SIZES.forEach((size) => {
    const qty = st[size] ?? 0;
    out.push(
      `insert into public.variants (product_id, size, stock) ` +
        `select id, '${size}', ${qty} from public.products where slug=${esc(p.slug)} ` +
        `on conflict (product_id, size) do update set stock = excluded.stock;`
    );
  });
});

console.log(out.join("\n"));

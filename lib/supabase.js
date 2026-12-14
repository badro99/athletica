import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// One browser client for the storefront. The anon key is public by design —
// every table is guarded by Row-Level Security (the public may read products
// and place an order; only the signed-in owner can read or manage them).
export const supabase = url && key ? createClient(url, key) : null;

// Record a placed order into the owner's dashboard database.
// Stock is deliberately NOT touched here: a new order stays "new" until the
// owner calls the customer and confirms it. Returns { ok, id } or { ok:false }.
export async function recordOrder(o) {
  if (!supabase) return { ok: false, skipped: true };

  // Map product slugs → their database ids (needed for stock + reporting).
  const slugs = [...new Set(o.items.map((i) => i.slug).filter(Boolean))];
  let idBySlug = {};
  if (slugs.length) {
    const { data: prods } = await supabase
      .from("products")
      .select("id, slug")
      .in("slug", slugs);
    idBySlug = Object.fromEntries((prods || []).map((p) => [p.slug, p.id]));
  }

  // Generate the order id on the client so we don't have to read the row back
  // (the public can place an order but, by design, cannot read the orders table).
  const orderId =
    typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`;

  const { error } = await supabase.from("orders").insert({
    id: orderId,
    ref: o.ref,
    status: "new",
    customer_name: o.customer.fullName,
    customer_phone: o.customer.phone,
    city: o.customer.city,
    address: o.customer.address,
    notes: o.customer.notes || null,
    subtotal: o.subtotal,
    delivery_fee: o.delivery,
    total: o.total,
  });
  if (error) return { ok: false, error };

  const rows = o.items.map((it) => ({
    order_id: orderId,
    product_id: idBySlug[it.slug] || null,
    product_name: it.name,
    color: it.color,
    size: it.size,
    qty: it.qty,
    unit_price: it.price,
  }));
  const { error: itErr } = await supabase.from("order_items").insert(rows);
  if (itErr) return { ok: false, error: itErr };

  return { ok: true, id: orderId };
}

// ---- live stock (read) ----
// The public may read products + their variants (Row-Level Security allows it),
// so the storefront can show availability that follows the owner's dashboard.

function shapeStock(variants) {
  const bySize = {};
  (variants || []).forEach((v) => {
    bySize[v.size] = v.stock;
  });
  const total = Object.values(bySize).reduce((a, n) => a + (n || 0), 0);
  return { bySize, total, soldOut: total <= 0 };
}

// Live stock for one product (by slug) → { bySize:{S:n,…}, total, soldOut } | null.
export async function getStockForSlug(slug) {
  if (!supabase || !slug) return null;
  const { data, error } = await supabase
    .from("products")
    .select("slug, variants(size, stock)")
    .eq("slug", slug)
    .maybeSingle();
  if (error || !data) return null;
  return shapeStock(data.variants);
}

// Live stock for every product → { [slug]: { bySize, total, soldOut } }.
export async function getStockMap() {
  if (!supabase) return {};
  const { data, error } = await supabase
    .from("products")
    .select("slug, variants(size, stock)");
  if (error || !data) return {};
  const map = {};
  data.forEach((p) => {
    map[p.slug] = shapeStock(p.variants);
  });
  return map;
}

// ---- live prices (read) ----
// Prices live in the dashboard database, not the build. The public may read
// them (same RLS as products), so a price the owner edits shows on the store
// without a rebuild → { [slug]: { price, compareAt } }.
export async function getPricingMap() {
  if (!supabase) return {};
  const { data, error } = await supabase
    .from("products")
    .select("slug, price, compare_at");
  if (error || !data) return {};
  const map = {};
  data.forEach((p) => {
    map[p.slug] = {
      price: p.price != null ? Number(p.price) : null,
      compareAt: p.compare_at != null ? Number(p.compare_at) : null,
    };
  });
  return map;
}

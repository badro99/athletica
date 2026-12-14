"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";
import { useCart } from "@/components/cart/CartProvider";
import { recordOrder } from "@/lib/supabase";
import { formatPrice } from "@/lib/format";
import { site, moroccanCities } from "@/data/config";
import {
  Check,
  WhatsApp,
  ArrowRight,
  Cash,
  Truck,
  Bag,
  ChevronDown,
} from "@/components/Icons";

function cleanPhone(p) {
  return p.replace(/\D/g, "");
}
function validPhone(p) {
  const d = cleanPhone(p);
  // Accept 0XXXXXXXXX (10) or 212XXXXXXXXX, starting with 5/6/7
  return /^(0|00212|212)?[5-7]\d{8}$/.test(d);
}

export default function CheckoutPage() {
  const { items, subtotal, count, clearCart } = useCart();
  const [order, setOrder] = useState(null);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    city: "",
    address: "",
    notes: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const delivery =
    subtotal >= site.freeShippingThreshold ? 0 : site.deliveryFee;
  const total = subtotal + delivery;

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  }

  function validate() {
    const e = {};
    if (!form.fullName.trim()) e.fullName = "Please enter your full name";
    if (!form.phone.trim()) e.phone = "Please enter your phone number";
    else if (!validPhone(form.phone)) e.phone = "Enter a valid Moroccan number";
    if (!form.city.trim()) e.city = "Please enter your city";
    if (!form.address.trim()) e.address = "Please enter your delivery address";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function buildWhatsApp(o) {
    const lines = [
      `*New order — ${o.ref}*`,
      "",
      ...o.items.map(
        (it) =>
          `• ${it.name} — ${it.color} (Size ${it.size}) ×${it.qty} — ${formatPrice(
            it.price * it.qty
          )}`
      ),
      "",
      `Subtotal: ${formatPrice(o.subtotal)}`,
      `Delivery: ${o.delivery === 0 ? "Free" : formatPrice(o.delivery)}`,
      `*Total (COD): ${formatPrice(o.total)}*`,
      "",
      `Name: ${o.customer.fullName}`,
      `Phone: ${o.customer.phone}`,
      `City: ${o.customer.city}`,
      `Address: ${o.customer.address}`,
      o.customer.notes ? `Notes: ${o.customer.notes}` : "",
    ].filter(Boolean);
    return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  }

  async function placeOrder(e) {
    e.preventDefault();
    if (submitting) return;
    if (!validate()) return;
    setSubmitting(true);
    const ref =
      "ATH-" +
      Date.now().toString().slice(-6) +
      Math.floor(Math.random() * 90 + 10);
    const o = {
      ref,
      items,
      subtotal,
      delivery,
      total,
      customer: { ...form },
      date: new Date().toISOString(),
    };
    o.whatsapp = buildWhatsApp(o);
    // Send the order to the owner's dashboard (the source of truth). Best-effort:
    // if the database can't be reached, the customer still completes checkout and
    // we keep the local copy + WhatsApp fallback below.
    try {
      await recordOrder(o);
    } catch (err) {
      console.error("Could not record order to dashboard:", err);
    }
    try {
      const prev = JSON.parse(
        localStorage.getItem("athletica_orders") || "[]"
      );
      localStorage.setItem(
        "athletica_orders",
        JSON.stringify([o, ...prev])
      );
    } catch {
      /* ignore */
    }
    setOrder(o);
    clearCart();
    setSubmitting(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------------- SUCCESS ---------------- */
  if (order) {
    return (
      <div className="py-16 sm:py-24">
        <Container size="narrow">
          <div className="text-center">
            <span className="inline-grid place-items-center w-16 h-16 rounded-full bg-burgundy text-cream mb-6">
              <Check width={28} height={28} />
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl">Order confirmed</h1>
            <p className="text-ink-soft mt-3 max-w-md mx-auto leading-relaxed">
              Thank you, {order.customer.fullName.split(" ")[0]}. Your order{" "}
              <span className="text-ink font-medium">{order.ref}</span>{" "}
              is in. We&apos;ll call you shortly to confirm delivery — pay cash
              when it arrives.
            </p>

            <a
              href={order.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-burgundy text-cream text-xs uppercase tracking-[0.16em] px-8 py-4 mt-8 hover:bg-burgundy-deep transition-colors"
            >
              <WhatsApp width={18} height={18} /> Confirm faster on WhatsApp
            </a>
          </div>

          <div className="mt-12 rounded-md border border-ink/10 bg-cream-deep/30 p-6 sm:p-8">
            <div className="flex justify-between items-center mb-5">
              <h2 className="font-serif text-xl">Order summary</h2>
              <span className="text-[0.72rem] text-ink-faint uppercase tracking-[0.14em]">
                {order.ref}
              </span>
            </div>
            <ul className="space-y-4">
              {order.items.map((it) => (
                <li key={it.id} className="flex gap-4 items-center">
                  <div className="relative w-14 h-[72px] shrink-0 rounded overflow-hidden bg-nude-tint">
                    {it.image && (
                      <Image
                        src={it.image}
                        alt={it.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{it.name}</p>
                    <p className="text-xs text-ink-faint">
                      {it.color} · Size {it.size} · Qty {it.qty}
                    </p>
                  </div>
                  <span className="text-sm">
                    {formatPrice(it.price * it.qty)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-5 border-t border-ink/10 space-y-2 text-sm">
              <Row label="Subtotal" value={formatPrice(order.subtotal)} />
              <Row
                label="Delivery"
                value={order.delivery === 0 ? "Free" : formatPrice(order.delivery)}
              />
              <div className="flex justify-between pt-2 text-base font-medium">
                <span>Total · Cash on delivery</span>
                <span>{formatPrice(order.total)}</span>
              </div>
            </div>
          </div>

          <div className="text-center mt-10">
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-[0.78rem] uppercase tracking-[0.14em] text-ink-soft hover:text-burgundy link-underline"
            >
              Continue shopping <ArrowRight width={15} height={15} />
            </Link>
          </div>
        </Container>
      </div>
    );
  }

  /* ---------------- EMPTY ---------------- */
  if (items.length === 0) {
    return (
      <div className="py-24 sm:py-32">
        <Container size="narrow">
          <div className="text-center">
            <span className="inline-grid place-items-center w-16 h-16 rounded-full bg-nude-tint text-burgundy mb-6">
              <Bag width={26} height={26} />
            </span>
            <h1 className="font-serif text-4xl">Your bag is empty</h1>
            <p className="text-ink-soft mt-3">
              Add a piece you love, then check out with cash on delivery.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-burgundy text-cream text-xs uppercase tracking-[0.14em] px-7 py-3.5 mt-7 hover:bg-burgundy-deep transition-colors"
            >
              Shop the collection <ArrowRight width={16} height={16} />
            </Link>
          </div>
        </Container>
      </div>
    );
  }

  /* ---------------- FORM ---------------- */
  return (
    <div className="pt-10 sm:pt-16 pb-32 lg:pb-20">
      <Container>
        <div className="mb-8">
          <p className="eyebrow">Checkout</p>
          <h1 className="section-title text-[clamp(2rem,5vw,3.2rem)]">
            Cash on delivery
          </h1>
          <p className="text-ink-soft mt-3 max-w-lg leading-relaxed">
            No payment online — just your details. We&apos;ll call to confirm,
            then you pay cash when your order arrives.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-8 lg:gap-16 items-start">
          {/* ---------- Mobile collapsible summary ---------- */}
          <div className="lg:hidden rounded-md border border-ink/10 bg-cream-deep/30 overflow-hidden">
            <button
              type="button"
              onClick={() => setSummaryOpen((o) => !o)}
              aria-expanded={summaryOpen}
              className="w-full flex items-center justify-between px-5 py-4"
            >
              <span className="flex items-center gap-2 text-sm font-medium">
                <Bag width={17} height={17} className="text-burgundy" />
                Order summary
                <span className="text-ink-faint">({count})</span>
              </span>
              <span className="flex items-center gap-2">
                <span className="font-serif text-lg">{formatPrice(total)}</span>
                <ChevronDown
                  width={16}
                  height={16}
                  className={`text-ink-soft transition-transform duration-300 ${
                    summaryOpen ? "rotate-180" : ""
                  }`}
                />
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                summaryOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-5 pb-5">
                  <ul className="space-y-4">
                    {items.map((it) => (
                      <li key={it.id} className="flex gap-3 items-center">
                        <div className="relative w-12 h-16 shrink-0 rounded overflow-hidden bg-nude-tint">
                          {it.image && (
                            <Image
                              src={it.image}
                              alt={it.name}
                              fill
                              sizes="48px"
                              className="object-cover"
                            />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">
                            {it.name}
                          </p>
                          <p className="text-xs text-ink-faint">
                            {it.color} · {it.size} · ×{it.qty}
                          </p>
                        </div>
                        <span className="text-sm">
                          {formatPrice(it.price * it.qty)}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 pt-4 border-t border-ink/10 space-y-2 text-sm">
                    <Row label="Subtotal" value={formatPrice(subtotal)} />
                    <Row
                      label="Delivery"
                      value={delivery === 0 ? "Free" : formatPrice(delivery)}
                      accent={delivery === 0}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ---------- Form ---------- */}
          <form onSubmit={placeOrder} noValidate>
            <div className="space-y-5">
              <Field
                label="Full name"
                value={form.fullName}
                onChange={(v) => update("fullName", v)}
                error={errors.fullName}
                placeholder="Salma Bennani"
                autoComplete="name"
              />
              <Field
                label="Phone number"
                value={form.phone}
                onChange={(v) => update("phone", v)}
                error={errors.phone}
                placeholder="06 12 34 56 78"
                type="tel"
                autoComplete="tel"
                hint="We'll call this number to confirm your order."
              />
              <div>
                <label className="block text-[0.78rem] uppercase tracking-[0.14em] text-ink-soft mb-2">
                  City
                </label>
                <input
                  list="moroccan-cities"
                  value={form.city}
                  onChange={(e) => update("city", e.target.value)}
                  placeholder="Casablanca"
                  autoComplete="address-level2"
                  className={`w-full rounded-md border bg-cream px-4 py-3.5 text-sm outline-none transition-colors ${
                    errors.city
                      ? "border-burgundy"
                      : "border-ink/15 focus:border-burgundy"
                  }`}
                />
                <datalist id="moroccan-cities">
                  {moroccanCities.map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
                {errors.city && (
                  <p className="text-burgundy text-xs mt-1.5">{errors.city}</p>
                )}
              </div>
              <Field
                label="Delivery address"
                value={form.address}
                onChange={(v) => update("address", v)}
                error={errors.address}
                placeholder="Street, building, apartment, landmark…"
                textarea
                autoComplete="street-address"
              />
              <Field
                label="Order notes (optional)"
                value={form.notes}
                onChange={(v) => update("notes", v)}
                placeholder="Preferred delivery time, size preference…"
                textarea
                optional
              />
            </div>

            {/* Desktop submit */}
            <button
              type="submit"
              disabled={submitting}
              className="hidden lg:inline-flex w-full mt-7 items-center justify-center gap-2 rounded-full bg-burgundy text-cream text-xs uppercase tracking-[0.16em] py-4 hover:bg-burgundy-deep transition-colors disabled:opacity-60"
            >
              {submitting
                ? "Placing your order…"
                : `Confirm order · ${formatPrice(total)}`}
            </button>
            <p className="hidden lg:flex text-center text-[0.72rem] text-ink-faint mt-3 items-center justify-center gap-1.5">
              <Cash width={15} height={15} /> You pay cash when your order is
              delivered.
            </p>

            {/* Sticky mobile confirm bar */}
            <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-cream/95 backdrop-blur-md border-t border-ink/10 px-4 pt-3 pb-safe shadow-[0_-8px_28px_-14px_rgba(26,26,26,0.3)]">
              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-burgundy text-cream text-xs uppercase tracking-[0.16em] py-4 active:scale-[0.98] transition-transform disabled:opacity-60"
              >
                {submitting
                  ? "Placing your order…"
                  : `Confirm order · ${formatPrice(total)}`}
              </button>
              <p className="text-center text-[0.66rem] text-ink-faint mt-1.5 flex items-center justify-center gap-1.5">
                <Cash width={13} height={13} /> You pay cash on delivery
              </p>
            </div>
          </form>

          {/* Desktop summary */}
          <aside className="hidden lg:block lg:sticky lg:top-24">
            <div className="rounded-md border border-ink/10 bg-cream-deep/30 p-6">
              <h2 className="font-serif text-xl mb-5">
                Your order{" "}
                <span className="text-ink-faint text-base">({count})</span>
              </h2>
              <ul className="space-y-4 max-h-[320px] overflow-y-auto pr-1">
                {items.map((it) => (
                  <li key={it.id} className="flex gap-3 items-center">
                    <div className="relative w-14 h-[72px] shrink-0 rounded overflow-hidden bg-nude-tint">
                      {it.image && (
                        <Image
                          src={it.image}
                          alt={it.name}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{it.name}</p>
                      <p className="text-xs text-ink-faint">
                        {it.color} · {it.size} · ×{it.qty}
                      </p>
                    </div>
                    <span className="text-sm">
                      {formatPrice(it.price * it.qty)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 pt-5 border-t border-ink/10 space-y-2 text-sm">
                <Row label="Subtotal" value={formatPrice(subtotal)} />
                <Row
                  label="Delivery"
                  value={delivery === 0 ? "Free" : formatPrice(delivery)}
                  accent={delivery === 0}
                />
                <div className="flex justify-between pt-2 text-lg font-medium">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
              {delivery > 0 && (
                <p className="mt-3 text-[0.72rem] text-ink-soft flex items-center gap-1.5">
                  <Truck width={15} height={15} />
                  Add {formatPrice(site.freeShippingThreshold - subtotal)} for
                  free delivery.
                </p>
              )}
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  placeholder,
  type = "text",
  textarea,
  hint,
  optional,
  ...rest
}) {
  return (
    <div>
      <label className="block text-[0.78rem] uppercase tracking-[0.14em] text-ink-soft mb-2">
        {label}
      </label>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={3}
          className={`w-full rounded-md border bg-cream px-4 py-3.5 text-sm outline-none transition-colors resize-none ${
            error ? "border-burgundy" : "border-ink/15 focus:border-burgundy"
          }`}
          {...rest}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full rounded-md border bg-cream px-4 py-3.5 text-sm outline-none transition-colors ${
            error ? "border-burgundy" : "border-ink/15 focus:border-burgundy"
          }`}
          {...rest}
        />
      )}
      {error ? (
        <p className="text-burgundy text-xs mt-1.5">{error}</p>
      ) : hint ? (
        <p className="text-ink-faint text-xs mt-1.5">{hint}</p>
      ) : null}
    </div>
  );
}

function Row({ label, value, accent }) {
  return (
    <div className="flex justify-between">
      <span className="text-ink-soft">{label}</span>
      <span className={accent ? "text-burgundy font-medium" : ""}>{value}</span>
    </div>
  );
}

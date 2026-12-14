"use client";

import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/cart/CartProvider";
import { useLivePrice } from "@/components/pricing/LivePricingProvider";
import { getStockForSlug } from "@/lib/supabase";
import { sizes as allSizes, site } from "@/data/config";
import { Bag, ArrowRight, WhatsApp, Minus, Plus } from "@/components/Icons";
import SizeGuide from "./SizeGuide";

export default function AddToCart({ product }) {
  const { addItem } = useCart();
  const router = useRouter();
  // Live price from the dashboard — what we display and what we charge.
  const { price: livePrice } = useLivePrice(product.slug, {
    price: product.price,
    compareAt: product.compareAt,
  });
  const [size, setSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [err, setErr] = useState(false);

  // Live stock — follows the owner's dashboard.
  const [stock, setStock] = useState(null);
  const [stockLoaded, setStockLoaded] = useState(false);

  const sizeRef = useRef(null);
  const buyBoxRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [pastBuyBox, setPastBuyBox] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (product.comingSoon) return;
    const box = buyBoxRef.current;
    const footer = document.getElementById("contact");
    const io1 = new IntersectionObserver(
      ([e]) => setPastBuyBox(!e.isIntersecting),
      { rootMargin: "-72px 0px 0px 0px" }
    );
    if (box) io1.observe(box);
    let io2;
    if (footer) {
      io2 = new IntersectionObserver(([e]) => setFooterVisible(e.isIntersecting));
      io2.observe(footer);
    }
    return () => {
      io1.disconnect();
      io2 && io2.disconnect();
    };
  }, [product.comingSoon]);

  // Fetch this product's live stock on mount.
  useEffect(() => {
    if (product.comingSoon) return;
    let alive = true;
    getStockForSlug(product.slug)
      .then((s) => {
        if (!alive) return;
        setStock(s);
        setStockLoaded(true);
      })
      .catch(() => {
        // On error stay optimistic — a hiccup should never block a sale.
        if (alive) setStockLoaded(true);
      });
    return () => {
      alive = false;
    };
  }, [product.slug, product.comingSoon]);

  // Availability — optimistic until we truly know (loading or failed fetch).
  const known = stockLoaded && !!stock;
  const sizeQty = (s) => (known ? stock.bySize[s] ?? 0 : null);
  const sizeAvail = (s) => (!known ? true : (stock.bySize[s] ?? 0) > 0);
  const soldOut = known ? stock.total <= 0 : false;
  const selQty = size ? sizeQty(size) : null;
  const maxQty = known && size ? Math.max(0, stock.bySize[size] ?? 0) : 99;

  // If the chosen size is gone once stock loads, clear it.
  useEffect(() => {
    if (known && size && (stock.bySize[size] ?? 0) <= 0) {
      setSize(null);
      setQty(1);
    }
  }, [known, size, stock]);

  // Never let quantity exceed what's actually in stock for the chosen size.
  useEffect(() => {
    if (known && size && maxQty > 0 && qty > maxQty) setQty(maxQty);
  }, [known, size, qty, maxQty]);

  if (product.comingSoon) {
    return (
      <div className="rounded-md border border-ink/15 bg-cream-deep/40 px-5 py-6 text-center">
        <p className="font-serif text-xl">Coming soon</p>
        <p className="text-ink-soft text-sm mt-1">
          This piece is on its way. In the meantime —
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 mt-3 text-burgundy text-sm uppercase tracking-[0.12em] link-underline"
        >
          Browse the collection <ArrowRight width={15} height={15} />
        </Link>
      </div>
    );
  }

  function ensureSize() {
    if (!size) {
      setErr(true);
      sizeRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return false;
    }
    return true;
  }
  function add() {
    if (soldOut) return;
    if (!ensureSize()) return;
    addItem(product, { size, qty, price: livePrice });
  }
  function buyNow() {
    if (soldOut) return;
    if (!ensureSize()) return;
    addItem(product, { size, qty, price: livePrice });
    router.push("/checkout");
  }

  const waText = encodeURIComponent(
    `Hi Athletica Wear! I'd like to order:\n• ${product.name} — ${product.color}${
      size ? ` (Size ${size})` : ""
    } ×${qty}\nIs it available?`
  );
  const waHref = `https://wa.me/${site.whatsapp}?text=${waText}`;

  const barVisible = pastBuyBox && !footerVisible;

  return (
    <div className="space-y-6">
      {/* Size */}
      <div ref={sizeRef} className="scroll-mt-28">
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-[0.78rem] uppercase tracking-[0.16em] text-ink-soft">
            Size{" "}
            {err && (
              <span className="text-burgundy normal-case tracking-normal">
                — please select a size
              </span>
            )}
          </span>
          <SizeGuide product={product} />
        </div>
        <div className="flex flex-wrap gap-2">
          {allSizes.map((s) => {
            const avail = sizeAvail(s);
            const selected = size === s;
            return (
              <button
                key={s}
                onClick={() => {
                  if (!avail) return;
                  setSize(s);
                  setErr(false);
                }}
                disabled={!avail}
                aria-label={avail ? `Size ${s}` : `Size ${s} — sold out`}
                title={avail ? undefined : "Sold out"}
                className={`min-w-13 px-5 py-3 rounded-full text-sm transition-all duration-200 ${
                  selected
                    ? "bg-ink text-cream"
                    : avail
                    ? "border border-ink/20 text-ink hover:border-ink active:scale-95"
                    : "border border-ink/10 text-ink/30 line-through cursor-not-allowed"
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
        {known && size && selQty > 0 && selQty <= 3 && (
          <p className="text-[0.72rem] text-burgundy mt-2.5">
            Only {selQty} left in size {size} — order soon.
          </p>
        )}
      </div>

      {soldOut ? (
        /* ---------- Sold out ---------- */
        <div className="rounded-md border border-ink/15 bg-cream-deep/40 px-5 py-6 text-center">
          <p className="font-serif text-xl">Sold out</p>
          <p className="text-ink-soft text-sm mt-1">
            This colour just sold out. Message us and we&apos;ll let you know the
            moment it&apos;s back.
          </p>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-burgundy text-cream text-xs uppercase tracking-[0.14em] px-7 py-3.5 mt-4 hover:bg-burgundy-deep transition-colors"
          >
            <WhatsApp width={16} height={16} /> Notify me on WhatsApp
          </a>
        </div>
      ) : (
        <>
          {/* Quantity + Add (inline) */}
          <div ref={buyBoxRef} className="space-y-4">
            <div className="flex items-stretch gap-3">
              <div className="flex items-center border border-ink/20 rounded-full px-1">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  disabled={qty <= 1}
                  className="p-3 text-ink hover:text-burgundy disabled:opacity-30 active:scale-90 transition-transform"
                >
                  <Minus width={15} height={15} />
                </button>
                <span className="w-8 text-center tabular-nums">{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  disabled={known && size ? qty >= maxQty : false}
                  className="p-3 text-ink hover:text-burgundy disabled:opacity-30 active:scale-90 transition-transform"
                >
                  <Plus width={15} height={15} />
                </button>
              </div>
              <button
                onClick={add}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-burgundy text-cream text-xs uppercase tracking-[0.16em] py-4 hover:bg-burgundy-deep active:scale-[0.98] transition-all"
              >
                <Bag width={17} height={17} /> Add to bag
              </button>
            </div>

            <button
              onClick={buyNow}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-ink text-ink text-xs uppercase tracking-[0.16em] py-4 hover:bg-ink hover:text-cream active:scale-[0.98] transition-all"
            >
              Buy now · Cash on delivery <ArrowRight width={16} height={16} />
            </button>
          </div>

          {/* WhatsApp order */}
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 text-[0.78rem] text-ink-soft hover:text-burgundy transition-colors"
          >
            <WhatsApp width={17} height={17} /> Or order on WhatsApp
          </a>
        </>
      )}

      {/* ---------- Sticky mobile buy bar (portaled to body) ---------- */}
      {mounted &&
        createPortal(
          <div
            className={`lg:hidden fixed bottom-0 inset-x-0 z-30 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              barVisible ? "translate-y-0" : "translate-y-full"
            }`}
          >
            <div className="bg-cream/95 backdrop-blur-md border-t border-ink/10 px-4 pt-3 pb-safe flex items-center gap-3 shadow-[0_-8px_28px_-14px_rgba(26,26,26,0.3)]">
              <div className="shrink-0 leading-tight">
                <p className="font-medium text-[0.95rem]">
                  {(livePrice ?? product.price).toLocaleString("fr-FR")}{" "}
                  <span className="text-xs">{site.currency}</span>
                </p>
                <p className="text-[0.66rem] text-ink-faint">
                  {soldOut ? "Sold out" : size ? `Size ${size}` : "Select your size"}
                </p>
              </div>
              <button
                onClick={add}
                disabled={soldOut}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-burgundy text-cream text-xs uppercase tracking-[0.16em] py-3.5 active:scale-[0.98] transition-transform disabled:opacity-50"
              >
                <Bag width={16} height={16} /> {soldOut ? "Sold out" : "Add to bag"}
              </button>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}

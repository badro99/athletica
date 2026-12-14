"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "./CartProvider";
import { formatPrice } from "@/lib/format";
import { site } from "@/data/config";
import { Close, Plus, Minus, Bag, ArrowRight, Check } from "@/components/Icons";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQty,
    subtotal,
    count,
  } = useCart();

  const threshold = site.freeShippingThreshold;
  const remaining = Math.max(0, threshold - subtotal);
  const progress = Math.min(100, (subtotal / threshold) * 100);

  return (
    <div
      className={`fixed inset-0 z-50 ${
        isOpen ? "pointer-events-auto" : "pointer-events-none"
      }`}
      aria-hidden={!isOpen}
    >
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className={`absolute inset-0 bg-ink/40 backdrop-blur-[2px] transition-opacity duration-500 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Panel */}
      <aside
        className={`absolute right-0 top-0 h-full w-full max-w-[420px] bg-cream shadow-2xl flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-label="Shopping bag"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 h-16 border-b border-ink/10">
          <h2 className="font-serif text-xl">
            Your Bag{" "}
            <span className="text-ink-faint text-base">({count})</span>
          </h2>
          <button
            onClick={closeCart}
            aria-label="Close cart"
            className="-mr-2 p-2 text-ink hover:text-burgundy transition-colors"
          >
            <Close />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-8 gap-5">
            <div className="grid place-items-center w-16 h-16 rounded-full bg-nude-tint text-burgundy">
              <Bag width={26} height={26} />
            </div>
            <div>
              <p className="font-serif text-2xl">Your bag is empty</p>
              <p className="text-ink-soft text-sm mt-1">
                Let&apos;s find the set you&apos;ll live in.
              </p>
            </div>
            <Link
              href="/shop"
              onClick={closeCart}
              className="inline-flex items-center gap-2 rounded-full bg-burgundy text-cream text-xs uppercase tracking-[0.14em] px-7 py-3.5 hover:bg-burgundy-deep transition-colors"
            >
              Shop the collection <ArrowRight width={16} height={16} />
            </Link>
          </div>
        ) : (
          <>
            {/* Free-delivery progress */}
            <div className="px-6 pt-4">
              <p className="text-[0.72rem] text-ink-soft">
                {remaining > 0 ? (
                  <>
                    Add{" "}
                    <span className="text-burgundy font-semibold">
                      {formatPrice(remaining)}
                    </span>{" "}
                    for free delivery
                  </>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-burgundy font-semibold">
                    <Check width={15} height={15} /> Free delivery unlocked
                  </span>
                )}
              </p>
              <div className="mt-2 h-1 rounded-full bg-nude overflow-hidden">
                <div
                  className="h-full bg-burgundy rounded-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Items */}
            <ul className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-5">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4">
                  <div className="relative h-[96px] w-[74px] shrink-0 overflow-hidden rounded bg-nude-tint">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={`${item.name} — ${item.color}`}
                        fill
                        sizes="74px"
                        className="object-cover"
                      />
                    ) : null}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-medium text-sm truncate">
                          {item.name}
                        </p>
                        <p className="text-ink-faint text-xs mt-0.5">
                          {item.color} · Size {item.size}
                        </p>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-ink-faint hover:text-burgundy text-[0.68rem] uppercase tracking-wider shrink-0"
                      >
                        Remove
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-ink/15 rounded-full">
                        <button
                          onClick={() => updateQty(item.id, item.qty - 1)}
                          aria-label="Decrease quantity"
                          className="p-2 text-ink hover:text-burgundy disabled:opacity-30"
                          disabled={item.qty <= 1}
                        >
                          <Minus width={14} height={14} />
                        </button>
                        <span className="w-7 text-center text-sm tabular-nums">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => updateQty(item.id, item.qty + 1)}
                          aria-label="Increase quantity"
                          className="p-2 text-ink hover:text-burgundy"
                        >
                          <Plus width={14} height={14} />
                        </button>
                      </div>
                      <p className="text-sm font-medium">
                        {formatPrice(item.price * item.qty)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Footer */}
            <div className="border-t border-ink/10 px-6 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] bg-cream-deep/40">
              <div className="flex justify-between items-baseline mb-1">
                <span className="text-sm text-ink-soft">Subtotal</span>
                <span className="font-serif text-2xl">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <p className="text-[0.72rem] text-ink-faint mb-4">
                Delivery &amp; cash-on-delivery calculated at checkout.
              </p>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-burgundy text-cream text-xs uppercase tracking-[0.16em] py-4 hover:bg-burgundy-deep transition-colors"
              >
                Checkout · Cash on delivery
              </Link>
              <button
                onClick={closeCart}
                className="w-full text-center text-[0.72rem] uppercase tracking-[0.16em] text-ink-soft hover:text-burgundy mt-3 transition-colors"
              >
                Continue shopping
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

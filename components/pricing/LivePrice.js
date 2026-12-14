"use client";

import { formatPrice, discountPercent } from "@/lib/format";
import { useLivePrice } from "./LivePricingProvider";

// Renders a product's price live from the dashboard.
//  · variant="detail" — product page: big price, strikethrough + "Save N%".
//  · variant="plain"  — just the formatted price (e.g. the home feature).
export default function LivePrice({ slug, price, compareAt = null, variant = "detail" }) {
  const live = useLivePrice(slug, { price, compareAt });
  const off = discountPercent(live.price, live.compareAt);

  if (variant === "plain") {
    return <>{formatPrice(live.price)}</>;
  }

  return (
    <div className="flex items-center gap-3">
      <span className="font-serif text-3xl">{formatPrice(live.price)}</span>
      {live.compareAt && (
        <>
          <span className="text-ink-faint text-lg line-through">
            {formatPrice(live.compareAt)}
          </span>
          <span className="text-[0.66rem] uppercase tracking-[0.12em] bg-burgundy text-cream px-2 py-1 rounded-full">
            Save {off}%
          </span>
        </>
      )}
    </div>
  );
}

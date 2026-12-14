"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { getPricingMap } from "@/lib/supabase";

// Live prices, fetched once from Supabase, shared across the whole app.
// The owner edits price + sale price in the dashboard; every price on the
// storefront (grid, product page, cart, buy-bar) reads from here, so a change
// goes live with no rebuild. Until the map loads (and if Supabase is
// unreachable) components fall back to the build-time price — a price is never
// missing, it just isn't live yet.
const LivePricingContext = createContext(null);

export function LivePricingProvider({ children }) {
  const [map, setMap] = useState(null);

  useEffect(() => {
    let alive = true;
    getPricingMap()
      .then((m) => {
        if (alive) setMap(m);
      })
      .catch(() => {
        /* stay on build-time prices — a hiccup must never blank a price */
      });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <LivePricingContext.Provider value={map}>
      {children}
    </LivePricingContext.Provider>
  );
}

// Live { price, compareAt } for a slug, falling back to the static values.
// Once the live price is known it is authoritative — including a null
// compareAt, which means the owner ended the sale (no strikethrough).
export function useLivePrice(slug, fallback = {}) {
  const map = useContext(LivePricingContext);
  const live = map && map[slug];
  if (live && live.price != null) {
    return { price: live.price, compareAt: live.compareAt ?? null };
  }
  return {
    price: fallback.price ?? null,
    compareAt: fallback.compareAt ?? null,
  };
}

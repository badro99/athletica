"use client";

import { useEffect, useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { getStockMap } from "@/lib/supabase";
import { ChevronDown } from "@/components/Icons";

const SORTS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

export default function ShopBrowser({ products }) {
  const [sort, setSort] = useState("featured");
  const [stockMap, setStockMap] = useState(null);

  useEffect(() => {
    let alive = true;
    getStockMap()
      .then((m) => {
        if (alive) setStockMap(m);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const sorted = useMemo(() => {
    const list = [...products];
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    // Featured (default): new-collection arrivals lead the grid. Array sort is
    // stable, so everything else keeps its catalogue order.
    else list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    return list;
  }, [sort, products]);

  return (
    <div>
      {/* Toolbar */}
      <div className="flex items-center justify-between gap-4 mb-10 pb-6 border-b border-ink/10">
        <span className="text-[0.72rem] uppercase tracking-[0.14em] text-ink-faint">
          {sorted.length} {sorted.length === 1 ? "style" : "styles"}
        </span>
        <div className="relative">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort products"
            className="appearance-none bg-transparent border border-ink/20 rounded-full pl-4 pr-9 py-2 text-[0.72rem] uppercase tracking-[0.1em] text-ink-soft hover:border-ink/40 focus:outline-none focus:border-burgundy cursor-pointer"
          >
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-ink-faint"
            width={14}
            height={14}
          />
        </div>
      </div>

      {/* Grid — 2 columns on mobile, 3 on desktop */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-3 gap-y-8 sm:gap-x-6 sm:gap-y-12 lg:gap-x-8">
        {sorted.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 90}>
            <ProductCard
              product={p}
              priority={i < 3}
              soldOut={!!stockMap?.[p.slug]?.soldOut}
            />
          </Reveal>
        ))}
      </div>
    </div>
  );
}

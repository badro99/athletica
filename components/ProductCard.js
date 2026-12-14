"use client";

import Image from "next/image";
import Link from "next/link";
import ImagePlaceholder from "./ImagePlaceholder";
import { Star, ArrowUpRight } from "./Icons";
import { formatPrice, discountPercent } from "@/lib/format";
import { getColorways } from "@/data/products";
import { useLivePrice } from "@/components/pricing/LivePricingProvider";

export default function ProductCard({ product, priority = false, soldOut = false }) {
  const {
    slug,
    name,
    color,
    badge,
    images = [],
    rating,
    comingSoon,
    imagePosition = "50% 30%",
  } = product;

  // Price follows the owner's dashboard (falls back to the build-time price).
  const { price, compareAt } = useLivePrice(slug, {
    price: product.price,
    compareAt: product.compareAt,
  });

  const href = comingSoon ? "/shop" : `/shop/${slug}`;
  const hasHover = images.length > 1;
  const off = discountPercent(price, compareAt);
  const colorways = getColorways(product);

  return (
    <article className="group flex flex-col">
      <Link
        href={href}
        className="relative block overflow-hidden rounded-[5px] bg-nude-tint aspect-[3/4]"
        aria-label={`${name} — ${color}`}
      >
        {comingSoon || images.length === 0 ? (
          <ImagePlaceholder className="absolute inset-0" />
        ) : (
          <>
            <Image
              src={images[0]}
              alt={`${name} in ${color}`}
              fill
              priority={priority}
              sizes="(max-width:640px) 88vw, (max-width:1024px) 45vw, 30vw"
              style={{ objectPosition: imagePosition }}
              className={`object-cover transition-all duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                hasHover
                  ? "[@media(hover:hover)]:group-hover:opacity-0"
                  : "[@media(hover:hover)]:group-hover:scale-[1.04]"
              }`}
            />
            {hasHover && (
              <Image
                src={images[1]}
                alt={`${name} in ${color} — alternate view`}
                fill
                sizes="(max-width:640px) 88vw, (max-width:1024px) 45vw, 30vw"
                style={{ objectPosition: imagePosition }}
                className="object-cover opacity-0 scale-[1.04] transition-all duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-hover:scale-100"
              />
            )}
          </>
        )}

        {/* Sold-out veil */}
        {soldOut && !comingSoon && (
          <div className="absolute inset-0 bg-cream/45" aria-hidden="true" />
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {comingSoon ? (
            <Tag className="bg-ink/85 text-cream">Coming soon</Tag>
          ) : soldOut ? (
            <Tag className="bg-ink/85 text-cream">Sold out</Tag>
          ) : (
            <>
              {badge && (
                <Tag className="bg-cream/95 text-ink">{badge}</Tag>
              )}
              {off > 0 && (
                <Tag className="bg-burgundy text-cream">−{off}%</Tag>
              )}
            </>
          )}
        </div>

        {/* Hover CTA (desktop) */}
        {!comingSoon && (
          <div className="absolute inset-x-3 bottom-3 translate-y-3 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 hidden [@media(hover:hover)]:sm:block">
            <span className="flex items-center justify-center gap-1.5 rounded-full bg-cream/95 backdrop-blur-sm text-ink text-[0.7rem] uppercase tracking-[0.16em] py-3 shadow-lg">
              View product <ArrowUpRight width={15} height={15} />
            </span>
          </div>
        )}
      </Link>

      {/* Meta */}
      <div className="mt-3 sm:mt-4 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-medium text-[0.82rem] sm:text-[0.95rem] leading-tight min-w-0">
            <Link href={href} className="hover:text-burgundy transition-colors">
              {name}
            </Link>
          </h3>
          {!comingSoon && rating && (
            <span className="flex items-center gap-0.5 text-ink-soft text-[0.7rem] shrink-0 pt-0.5">
              <Star className="text-burgundy" width={12} height={12} />
              {rating.toFixed(1)}
            </span>
          )}
        </div>
        <p className="text-ink-faint text-[0.74rem] sm:text-[0.8rem] mt-0.5">
          {color}
        </p>

        <div className="flex items-center justify-between gap-2 mt-2">
          <div className="flex items-baseline gap-1.5 min-w-0">
            <span className="font-medium text-[0.85rem] sm:text-[0.95rem]">
              {formatPrice(price)}
            </span>
            {compareAt && (
              <span className="text-ink-faint text-[0.72rem] sm:text-[0.8rem] line-through">
                {formatPrice(compareAt)}
              </span>
            )}
          </div>

          {/* Colorway swatches */}
          {colorways.length > 1 && (
            <div className="flex items-center gap-1 shrink-0">
              {colorways.map((c) => (
                <Link
                  key={c.slug}
                  href={`/shop/${c.slug}`}
                  aria-label={c.color}
                  title={c.color}
                  className={`w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full ring-1 ring-inset ring-ink/15 transition-transform hover:scale-125 ${
                    c.slug === slug ? "outline outline-1 outline-offset-2 outline-ink/40" : ""
                  }`}
                  style={{ backgroundColor: c.swatch }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function Tag({ children, className = "" }) {
  return (
    <span
      className={`text-[0.6rem] uppercase tracking-[0.16em] px-2.5 py-1 rounded-full font-medium ${className}`}
    >
      {children}
    </span>
  );
}

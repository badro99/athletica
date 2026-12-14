"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Close, WhatsApp } from "@/components/Icons";
import { site } from "@/data/config";
import { getSizeGuide, SIZE_GUIDE_NOTE, FIT_TIP } from "@/data/sizeGuides";

// Per-product size-guide trigger + modal. Renders the small "Size guide" link
// that sits next to the Size label; opening it shows that product's garment
// measurement tables (from data/sizeGuides.js). Bottom sheet on mobile,
// centred modal on desktop. Products without a specific guide still get a
// working control with generic fit guidance.
export default function SizeGuide({ product }) {
  const guide = getSizeGuide(product?.family);

  const [open, setOpen] = useState(false);
  const [render, setRender] = useState(false); // in the DOM (for exit anim)
  const [shown, setShown] = useState(false); // animated-in state
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Enter / exit animation lifecycle.
  useEffect(() => {
    if (open) {
      setRender(true);
      const id = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(id);
    }
    setShown(false);
    const t = setTimeout(() => setRender(false), 300);
    return () => clearTimeout(t);
  }, [open]);

  // Scroll-lock + Esc-to-close while the sheet is mounted.
  useEffect(() => {
    if (!render) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [render]);

  const waHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `Hi Athletica Wear! I need help choosing my size for the ${
      product?.name || "set"
    }.`
  )}`;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="text-[0.72rem] text-ink-faint underline underline-offset-2 hover:text-burgundy transition-colors"
      >
        Size guide
      </button>

      {mounted &&
        render &&
        createPortal(
          <div
            className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center"
            role="dialog"
            aria-modal="true"
            aria-label={`Size guide — ${product?.name || ""}`}
          >
            {/* Backdrop */}
            <div
              onClick={() => setOpen(false)}
              className={`absolute inset-0 bg-ink/50 backdrop-blur-[2px] transition-opacity duration-300 ${
                shown ? "opacity-100" : "opacity-0"
              }`}
            />

            {/* Panel */}
            <div
              className={`relative w-full sm:max-w-xl max-h-[88vh] bg-cream shadow-2xl rounded-t-2xl sm:rounded-2xl flex flex-col transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                shown
                  ? "translate-y-0 opacity-100 sm:scale-100"
                  : "translate-y-full opacity-0 sm:translate-y-0 sm:scale-95"
              }`}
            >
              {/* Mobile grabber */}
              <span className="sm:hidden mx-auto mt-3 h-1 w-10 rounded-full bg-ink/15" />

              {/* Header */}
              <div className="flex items-start justify-between gap-4 px-6 pt-4 sm:pt-6 pb-4 border-b border-ink/10">
                <div>
                  <p className="text-[0.62rem] uppercase tracking-[0.2em] text-ink-faint">
                    Size guide
                  </p>
                  <h2 className="font-serif text-2xl leading-tight mt-0.5">
                    {product?.name}
                  </h2>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close size guide"
                  className="-mr-2 -mt-1 p-2 text-ink hover:text-burgundy transition-colors shrink-0"
                >
                  <Close />
                </button>
              </div>

              {/* Body */}
              <div className="overflow-y-auto px-6 py-5 flex flex-col gap-7 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
                {guide ? (
                  guide.tables.map((table) => (
                    <div key={table.title}>
                      <h3 className="font-serif text-lg mb-2.5">
                        {table.title}
                      </h3>
                      <div className="overflow-x-auto rounded-xl border border-ink/10">
                        <table className="w-full border-collapse text-sm">
                          <thead>
                            <tr className="bg-cream-deep/60">
                              {table.columns.map((c, i) => (
                                <th
                                  key={c}
                                  className={`px-3 py-2.5 font-medium text-[0.6rem] uppercase tracking-[0.08em] text-ink-soft whitespace-nowrap ${
                                    i === 0 ? "text-left" : "text-center"
                                  }`}
                                >
                                  {c}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-ink/10">
                            {table.rows.map((row) => (
                              <tr key={row[0]}>
                                {row.map((cell, i) => (
                                  <td
                                    key={i}
                                    className={`px-3 py-2.5 whitespace-nowrap ${
                                      i === 0
                                        ? "text-left font-medium text-ink"
                                        : "text-center text-ink-soft tabular-nums"
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-ink-soft leading-relaxed">
                    Our sets run in a four-way-stretch, second-skin knit that
                    moves with you — true to size for most.
                  </p>
                )}

                {/* Fit tip */}
                <div className="rounded-xl bg-nude-tint/60 px-4 py-3.5">
                  <p className="text-[0.82rem] text-ink-soft leading-relaxed">
                    <span className="font-medium text-ink">Fit tip · </span>
                    {FIT_TIP}
                  </p>
                </div>

                {/* Note + WhatsApp help */}
                <div className="flex flex-col gap-3">
                  {guide && (
                    <p className="text-[0.72rem] text-ink-faint leading-relaxed">
                      {SIZE_GUIDE_NOTE}
                    </p>
                  )}
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-burgundy hover:text-burgundy-deep link-underline self-start"
                  >
                    <WhatsApp width={18} height={18} /> Ask us for help choosing
                  </a>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}

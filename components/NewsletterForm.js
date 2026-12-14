"use client";

import { useState } from "react";
import { ArrowRight, Check } from "./Icons";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function onSubmit(e) {
    e.preventDefault();
    if (!email) return;
    setDone(true);
  }

  if (done) {
    return (
      <p className="inline-flex items-center gap-2 text-sm text-pink-soft">
        <Check width={16} height={16} /> You&apos;re in. Watch your inbox for the
        next drop.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative max-w-sm">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email"
        aria-label="Email address"
        className="w-full bg-transparent border-b border-cream/30 focus:border-cream py-3 pr-12 text-sm text-cream placeholder:text-cream/40 outline-none transition-colors"
      />
      <button
        type="submit"
        aria-label="Subscribe"
        className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-cream/70 hover:text-cream transition-colors"
      >
        <ArrowRight />
      </button>
    </form>
  );
}

"use client";

import { useState } from "react";
import Icon from "./Icon";

export default function NewsletterForm() {
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <p className="flex items-center gap-2 rounded-full bg-emerald-500/10 px-5 py-4 text-sm font-semibold text-emerald-300 ring-1 ring-emerald-500/30">
        <Icon name="check" className="h-5 w-5" /> Thanks for subscribing! You&apos;ll hear about our next deals first.
      </p>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      className="flex rounded-full bg-white/5 p-1.5 ring-1 ring-white/15 focus-within:ring-accent-400"
    >
      <input
        type="email"
        required
        placeholder="Enter your email address"
        aria-label="Email address"
        className="min-w-0 flex-1 bg-transparent px-5 text-sm text-white placeholder:text-white/40 focus:outline-none"
      />
      <button className="rounded-full bg-accent-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-600">Subscribe</button>
    </form>
  );
}

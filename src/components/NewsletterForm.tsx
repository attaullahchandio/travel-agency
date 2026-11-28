"use client";

import { useState } from "react";
import Icon from "./Icon";
import { postJSON } from "./postJSON";

export default function NewsletterForm() {
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState("");

  if (state === "done") {
    return (
      <p className="flex items-center gap-2 rounded-full bg-emerald-500/10 px-5 py-4 text-sm font-semibold text-emerald-300 ring-1 ring-emerald-500/30">
        <Icon name="check" className="h-5 w-5" /> Thanks for subscribing! You&apos;ll hear about our next deals first.
      </p>
    );
  }

  return (
    <div>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setState("loading");
          setError("");
          const res = await postJSON("/api/subscribe", Object.fromEntries(new FormData(e.currentTarget)));
          if (res.ok) setState("done");
          else {
            setError(res.error);
            setState("idle");
          }
        }}
        className="flex rounded-full bg-white/5 p-1.5 ring-1 ring-white/15 focus-within:ring-accent-400"
      >
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <input
          type="email"
          name="email"
          required
          placeholder="Enter your email address"
          aria-label="Email address"
          className="min-w-0 flex-1 bg-transparent px-5 text-sm text-white placeholder:text-white/40 focus:outline-none"
        />
        <button
          disabled={state === "loading"}
          className="rounded-full bg-accent-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-600 disabled:opacity-60"
        >
          {state === "loading" ? "..." : "Subscribe"}
        </button>
      </form>
      {error && <p className="mt-2 px-5 text-sm text-rose-300">{error}</p>}
    </div>
  );
}

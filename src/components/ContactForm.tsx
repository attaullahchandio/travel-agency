"use client";

import { useState } from "react";
import Icon from "./Icon";
import { postJSON } from "./postJSON";

export default function ContactForm({ packageTitles }: { packageTitles: string[] }) {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (sent) {
    return (
      <div className="flex h-full flex-col items-center justify-center py-12 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-500 text-white"><Icon name="check" className="h-8 w-8" /></span>
        <h2 className="mt-4 font-display text-3xl font-semibold text-ink">Message sent!</h2>
        <p className="mt-2 text-slate-600">Thank you for contacting us. We&apos;ll get back to you shortly.</p>
        <button onClick={() => setSent(false)} className="mt-6 font-semibold text-brand-600 hover:underline">Send another message</button>
      </div>
    );
  }

  const input = "mt-1 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100";

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        const form = e.currentTarget;
        const res = await postJSON("/api/contact", Object.fromEntries(new FormData(form)));
        setLoading(false);
        if (!res.ok) return setError(res.error);
        form.reset();
        setSent(true);
      }}
      className="grid gap-5 sm:grid-cols-2"
    >
      <h2 className="font-display text-3xl font-semibold text-ink sm:col-span-2">Send us a message</h2>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <label className="text-sm font-medium text-slate-700">
        Full name
        <input required minLength={2} name="name" className={input} placeholder="Your name" />
      </label>
      <label className="text-sm font-medium text-slate-700">
        Email
        <input required type="email" name="email" className={input} placeholder="you@example.com" />
      </label>
      <label className="text-sm font-medium text-slate-700">
        Phone
        <input type="tel" name="phone" className={input} placeholder="03xx xxxxxxx" />
      </label>
      <label className="text-sm font-medium text-slate-700">
        Interested in
        <select name="interest" className={input} defaultValue="">
          <option value="">General inquiry</option>
          {packageTitles.map((t) => <option key={t}>{t}</option>)}
          <option>Custom tour</option>
          <option>Visa assistance</option>
        </select>
      </label>
      <label className="text-sm font-medium text-slate-700 sm:col-span-2">
        Message
        <textarea required minLength={5} name="message" rows={5} className={input} placeholder="Tell us about your travel plans..." />
      </label>
      {error && <p className="rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-600 sm:col-span-2">{error}</p>}
      <button
        disabled={loading}
        className="rounded-full bg-accent-500 py-3.5 font-semibold text-white transition hover:bg-accent-600 disabled:opacity-60 sm:col-span-2"
      >
        {loading ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}

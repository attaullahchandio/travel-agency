"use client";

import { useState } from "react";
import { packages } from "@/lib/data";
import Icon from "./Icon";

// Frontend-only for now. Connect to an email service or API route later.
export default function ContactForm() {
  const [sent, setSent] = useState(false);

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
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="grid gap-5 sm:grid-cols-2"
    >
      <h2 className="font-display text-3xl font-semibold text-ink sm:col-span-2">Send us a message</h2>
      <label className="text-sm font-medium text-slate-700">
        Full name
        <input required name="name" className={input} placeholder="Your name" />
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
          {packages.map((p) => <option key={p.slug}>{p.title}</option>)}
          <option>Custom tour</option>
          <option>Visa assistance</option>
        </select>
      </label>
      <label className="text-sm font-medium text-slate-700 sm:col-span-2">
        Message
        <textarea required name="message" rows={5} className={input} placeholder="Tell us about your travel plans..." />
      </label>
      <button className="rounded-full bg-accent-500 py-3.5 font-semibold text-white transition hover:bg-accent-600 sm:col-span-2">
        Send Message
      </button>
    </form>
  );
}

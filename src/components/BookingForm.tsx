"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import Icon from "./Icon";

// Frontend-only for now: on submit it shows a confirmation and offers to
// send the details over WhatsApp. Hook this up to an API/email later.
export default function BookingForm({ packageTitle }: { packageTitle: string }) {
  const [sent, setSent] = useState<null | { name: string; date: string; people: string }>(null);

  if (sent) {
    const msg = `Hi, I'm ${sent.name}. I'd like to book "${packageTitle}" for ${sent.people} person(s) on ${sent.date}.`;
    return (
      <div className="mt-6 rounded-xl bg-emerald-50 p-5 text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-emerald-500 text-white"><Icon name="check" className="h-6 w-6" /></span>
        <h3 className="mt-3 font-bold text-ink">Booking request received!</h3>
        <p className="mt-1 text-sm text-slate-600">Our team will contact you within 24 hours to confirm.</p>
        <a
          href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white"
        >
          Confirm faster on WhatsApp
        </a>
      </div>
    );
  }

  const input = "mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100";

  return (
    <form
      className="mt-6 space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        setSent({ name: String(f.get("name")), date: String(f.get("date")), people: String(f.get("people")) });
      }}
    >
      <h3 className="font-bold text-ink">Book this tour</h3>
      <label className="block text-sm font-medium text-slate-700">
        Full name
        <input name="name" required className={input} placeholder="Your name" />
      </label>
      <label className="block text-sm font-medium text-slate-700">
        Phone
        <input name="phone" type="tel" required className={input} placeholder="03xx xxxxxxx" />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className="block text-sm font-medium text-slate-700">
          Date
          <input name="date" type="date" required className={input} />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Travellers
          <select name="people" className={input} defaultValue="2">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => <option key={n}>{n}</option>)}
          </select>
        </label>
      </div>
      <button className="w-full rounded-full bg-accent-500 py-3 font-semibold text-white transition hover:bg-accent-600">Book Now</button>
      <p className="text-center text-xs text-slate-500">No payment needed now. We&apos;ll confirm availability first.</p>
    </form>
  );
}

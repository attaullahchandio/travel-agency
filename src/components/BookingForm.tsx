"use client";

import { useState } from "react";
import { formatPrice } from "@/lib/site";
import Icon from "./Icon";
import { postJSON } from "./postJSON";

export default function BookingForm({
  packageId,
  packageTitle,
  price,
  whatsapp,
}: {
  packageId: string;
  packageTitle: string;
  price: number;
  whatsapp: string;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [travellers, setTravellers] = useState(2);
  const [sent, setSent] = useState<null | { name: string; date: string; people: number; reference: string }>(null);

  const today = new Date().toISOString().slice(0, 10);

  if (sent) {
    const msg = `Hi, I'm ${sent.name}. I just requested "${packageTitle}" for ${sent.people} person(s) on ${sent.date}. Booking ref: ${sent.reference}.`;
    return (
      <div className="mt-6 rounded-2xl bg-emerald-50 p-5 text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-emerald-500 text-white"><Icon name="check" className="h-6 w-6" /></span>
        <h3 className="mt-3 font-bold text-ink">Booking request received!</h3>
        <p className="mt-1 text-sm text-slate-600">
          Your reference is <b className="text-ink">#{sent.reference}</b>. Our team will contact you within 24 hours to confirm.
        </p>
        {whatsapp && (
          <a
            href={`https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Confirm faster on WhatsApp
          </a>
        )}
      </div>
    );
  }

  const input =
    "mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100";

  return (
    <form
      className="mt-6 space-y-4"
      onSubmit={async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
        const res = await postJSON<{ reference: string }>("/api/bookings", { ...data, packageId });
        setLoading(false);
        if (!res.ok) return setError(res.error);
        setSent({ name: data.name, date: data.date, people: Number(data.travellers), reference: res.reference });
      }}
    >
      <h3 className="font-bold text-ink">Book this tour</h3>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <label className="block text-sm font-medium text-slate-700">
        Full name
        <input name="name" required minLength={2} className={input} placeholder="Your name" />
      </label>
      <label className="block text-sm font-medium text-slate-700">
        Phone / WhatsApp
        <input name="phone" type="tel" required minLength={7} className={input} placeholder="03xx xxxxxxx" />
      </label>
      <label className="block text-sm font-medium text-slate-700">
        Email <span className="font-normal text-slate-400">(optional)</span>
        <input name="email" type="email" className={input} placeholder="you@example.com" />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className="block text-sm font-medium text-slate-700">
          Date
          <input name="date" type="date" min={today} required className={input} />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Travellers
          <select name="travellers" className={input} value={travellers} onChange={(e) => setTravellers(Number(e.target.value))}>
            {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => <option key={n}>{n}</option>)}
          </select>
        </label>
      </div>
      <label className="block text-sm font-medium text-slate-700">
        Notes <span className="font-normal text-slate-400">(optional)</span>
        <textarea name="notes" rows={2} className={input} placeholder="Room preference, pickup city..." />
      </label>
      <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-sm">
        <span className="text-slate-500">Estimated total</span>
        <span className="font-bold text-ink">{formatPrice(price * travellers)}</span>
      </div>
      {error && <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-600">{error}</p>}
      <button
        disabled={loading}
        className="w-full rounded-full bg-accent-500 py-3 font-semibold text-white transition hover:bg-accent-600 disabled:opacity-60"
      >
        {loading ? "Sending..." : "Book Now"}
      </button>
      <p className="text-center text-xs text-slate-500">No payment needed now. We&apos;ll confirm availability first.</p>
    </form>
  );
}

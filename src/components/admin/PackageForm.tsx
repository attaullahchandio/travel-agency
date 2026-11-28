"use client";

import Link from "next/link";
import { useState } from "react";
import { savePackage } from "@/app/admin/actions";
import { CATEGORIES, type TourPackage } from "@/lib/types";
import ImageField from "./ImageField";
import { Field, FormMessage, SubmitButton, Toggle, inputCls, useFormAction } from "./ui";
import { Card } from "./parts";

type Row = { key: number; title: string; detail: string };

export default function PackageForm({ p, destinations }: { p?: TourPackage; destinations: { slug: string; name: string }[] }) {
  const { state, onSubmit, pending } = useFormAction(savePackage);
  const [rows, setRows] = useState<Row[]>(
    (p?.itinerary.length ? p.itinerary : [{ day: 1, title: "", detail: "" }]).map((r, i) => ({ key: i, title: r.title, detail: r.detail })),
  );
  const nextKey = () => Math.max(0, ...rows.map((r) => r.key)) + 1;
  const update = (key: number, patch: Partial<Row>) => setRows((rs) => rs.map((r) => (r.key === key ? { ...r, ...patch } : r)));
  const move = (i: number, dir: -1 | 1) =>
    setRows((rs) => {
      const j = i + dir;
      if (j < 0 || j >= rs.length) return rs;
      const copy = [...rs];
      [copy[i], copy[j]] = [copy[j], copy[i]];
      return copy;
    });

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {p && <input type="hidden" name="id" value={p.id} />}
      <input type="hidden" name="itinerary" value={JSON.stringify(rows.map(({ title, detail }) => ({ title, detail })))} />

      <Card className="space-y-5 p-6">
        <h2 className="font-semibold text-ink">Basic details</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Package title" className="md:col-span-2">
            <input name="title" required defaultValue={p?.title} className={inputCls} placeholder="e.g. Hunza & Naltar Valley Tour" />
          </Field>
          <Field label="URL slug" hint="Leave empty to create it from the title. Used in the page address.">
            <input name="slug" defaultValue={p?.slug} className={inputCls} placeholder="hunza-naltar-5-days" />
          </Field>
          <Field label="Category">
            <select name="category" defaultValue={p?.category ?? "Domestic"} className={inputCls}>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Location" hint="Shown on cards, e.g. “Gilgit-Baltistan, Pakistan”">
            <input name="location" required defaultValue={p?.location} className={inputCls} />
          </Field>
          <Field label="Destination" hint="Links this package to a destination card.">
            <select name="destination" defaultValue={p?.destination ?? ""} className={inputCls}>
              <option value="">None</option>
              {destinations.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
            </select>
          </Field>
        </div>
        <ImageField name="image" label="Cover image" defaultValue={p?.image} />
        <Field label="Overview">
          <textarea name="overview" rows={4} defaultValue={p?.overview} className={inputCls} placeholder="A short description of the trip..." />
        </Field>
      </Card>

      <Card className="space-y-5 p-6">
        <h2 className="font-semibold text-ink">Pricing & duration</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Field label="Price per person (PKR)">
            <input name="price" type="number" min={0} required defaultValue={p?.price} className={inputCls} />
          </Field>
          <Field label="Old price (optional)" hint="Shows a discount badge when higher than the price.">
            <input name="oldPrice" type="number" min={0} defaultValue={p?.oldPrice ?? ""} className={inputCls} />
          </Field>
          <Field label="Days">
            <input name="days" type="number" min={1} required defaultValue={p?.days ?? 5} className={inputCls} />
          </Field>
          <Field label="Nights">
            <input name="nights" type="number" min={0} required defaultValue={p?.nights ?? 4} className={inputCls} />
          </Field>
          <Field label="Group size">
            <input name="groupSize" defaultValue={p?.groupSize} className={inputCls} placeholder="Up to 20 people" />
          </Field>
          <Field label="Rating (0-5)">
            <input name="rating" type="number" step="0.1" min={0} max={5} defaultValue={p?.rating ?? 5} className={inputCls} />
          </Field>
          <Field label="Number of reviews">
            <input name="reviews" type="number" min={0} defaultValue={p?.reviews ?? 0} className={inputCls} />
          </Field>
        </div>
      </Card>

      <Card className="space-y-5 p-6">
        <h2 className="font-semibold text-ink">What&apos;s in the trip</h2>
        <p className="-mt-3 text-sm text-slate-500">One item per line.</p>
        <div className="grid gap-5 md:grid-cols-3">
          <Field label="Highlights">
            <textarea name="highlights" rows={6} defaultValue={p?.highlights.join("\n")} className={inputCls} />
          </Field>
          <Field label="Included">
            <textarea name="included" rows={6} defaultValue={p?.included.join("\n")} className={inputCls} />
          </Field>
          <Field label="Not included">
            <textarea name="excluded" rows={6} defaultValue={p?.excluded.join("\n")} className={inputCls} />
          </Field>
        </div>
      </Card>

      <Card className="space-y-4 p-6">
        <h2 className="font-semibold text-ink">Day-by-day itinerary</h2>
        {rows.map((r, i) => (
          <div key={r.key} className="flex gap-3 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-100">
            <span className="mt-2 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent-500 text-sm font-bold text-white">{i + 1}</span>
            <div className="grid flex-1 gap-2">
              <input value={r.title} onChange={(e) => update(r.key, { title: e.target.value })} placeholder="Title, e.g. Islamabad to Chilas" className={`${inputCls} !mt-0`} />
              <textarea value={r.detail} onChange={(e) => update(r.key, { detail: e.target.value })} rows={2} placeholder="What happens on this day" className={`${inputCls} !mt-0`} />
            </div>
            <div className="flex flex-col gap-1 text-slate-400">
              <button type="button" onClick={() => move(i, -1)} className="rounded p-1 hover:bg-white hover:text-ink" title="Move up">↑</button>
              <button type="button" onClick={() => move(i, 1)} className="rounded p-1 hover:bg-white hover:text-ink" title="Move down">↓</button>
              <button type="button" onClick={() => setRows((rs) => rs.filter((x) => x.key !== r.key))} className="rounded p-1 hover:bg-white hover:text-rose-600" title="Remove">✕</button>
            </div>
          </div>
        ))}
        <button
          type="button"
          onClick={() => setRows((rs) => [...rs, { key: nextKey(), title: "", detail: "" }])}
          className="rounded-xl border-2 border-dashed border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-500 hover:border-brand-300 hover:text-brand-700"
        >
          + Add day
        </button>
      </Card>

      <Card className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-6">
          <Toggle name="published" defaultChecked={p?.published ?? true} label="Published (visible on website)" />
          <Toggle name="featured" defaultChecked={p?.featured ?? true} label="Featured on home page" />
        </div>
        <div className="flex gap-3">
          <Link href="/admin/packages" className="rounded-xl px-5 py-2.5 text-sm font-semibold text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50">Cancel</Link>
          <SubmitButton pending={pending}>{p ? "Save changes" : "Create package"}</SubmitButton>
        </div>
      </Card>
      <FormMessage state={state} />
    </form>
  );
}

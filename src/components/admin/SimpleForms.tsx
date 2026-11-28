"use client";

import Link from "next/link";
import { changePassword, saveDestination, saveSettings, saveTestimonial } from "@/app/admin/actions";
import { REGIONS, type SiteSettings } from "@/lib/types";
import ImageField from "./ImageField";
import { Card } from "./parts";
import { Field, FormMessage, SubmitButton, Toggle, inputCls, useFormAction } from "./ui";

type Dest = { id: string; name: string; slug: string; country: string; region: string; image: string; order: number; published: boolean };

export function DestinationForm({ d }: { d?: Dest }) {
  const { state, onSubmit, pending } = useFormAction(saveDestination);
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {d && <input type="hidden" name="id" value={d.id} />}
      <Card className="space-y-5 p-6">
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Name">
            <input name="name" required defaultValue={d?.name} className={inputCls} placeholder="e.g. Hunza Valley" />
          </Field>
          <Field label="Country">
            <input name="country" required defaultValue={d?.country} className={inputCls} placeholder="Pakistan" />
          </Field>
          <Field label="Region" hint="Groups destinations on the Destinations page.">
            <select name="region" defaultValue={d?.region ?? "Pakistan"} className={inputCls}>
              {REGIONS.map((r) => <option key={r}>{r}</option>)}
            </select>
          </Field>
          <Field label="URL slug" hint="Leave empty to create it from the name.">
            <input name="slug" defaultValue={d?.slug} className={inputCls} placeholder="hunza" />
          </Field>
          <Field label="Display order" hint="Lower numbers show first. The first one is the big card on the home page.">
            <input name="order" type="number" defaultValue={d?.order ?? 0} className={inputCls} />
          </Field>
        </div>
        <ImageField name="image" defaultValue={d?.image} />
      </Card>
      <Card className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
        <Toggle name="published" defaultChecked={d?.published ?? true} label="Published (visible on website)" />
        <div className="flex gap-3">
          <Link href="/admin/destinations" className="rounded-xl px-5 py-2.5 text-sm font-semibold text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50">Cancel</Link>
          <SubmitButton pending={pending}>{d ? "Save changes" : "Create destination"}</SubmitButton>
        </div>
      </Card>
      <FormMessage state={state} />
    </form>
  );
}

type Testi = { id: string; name: string; city: string; image: string; rating: number; text: string; published: boolean };

export function TestimonialForm({ t }: { t?: Testi }) {
  const { state, onSubmit, pending } = useFormAction(saveTestimonial);
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {t && <input type="hidden" name="id" value={t.id} />}
      <Card className="space-y-5 p-6">
        <div className="grid gap-5 md:grid-cols-3">
          <Field label="Customer name">
            <input name="name" required defaultValue={t?.name} className={inputCls} />
          </Field>
          <Field label="City">
            <input name="city" defaultValue={t?.city} className={inputCls} placeholder="Lahore" />
          </Field>
          <Field label="Rating">
            <select name="rating" defaultValue={t?.rating ?? 5} className={inputCls}>
              {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{"★".repeat(n)} ({n})</option>)}
            </select>
          </Field>
        </div>
        <Field label="Review">
          <textarea name="text" required rows={4} defaultValue={t?.text} className={inputCls} />
        </Field>
        <ImageField name="image" label="Photo (optional)" defaultValue={t?.image} round />
      </Card>
      <Card className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
        <Toggle name="published" defaultChecked={t?.published ?? true} label="Show on website" />
        <div className="flex gap-3">
          <Link href="/admin/testimonials" className="rounded-xl px-5 py-2.5 text-sm font-semibold text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50">Cancel</Link>
          <SubmitButton pending={pending}>{t ? "Save changes" : "Add testimonial"}</SubmitButton>
        </div>
      </Card>
      <FormMessage state={state} />
    </form>
  );
}

export function SettingsForm({ s }: { s: SiteSettings }) {
  const { state, onSubmit, pending } = useFormAction(saveSettings);
  return (
    <form onSubmit={onSubmit}>
      <Card className="space-y-5 p-6">
        <h2 className="font-semibold text-ink">Agency details</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Agency name" hint="First word shows large in the logo, the rest small underneath.">
            <input name="name" required defaultValue={s.name} className={inputCls} />
          </Field>
          <Field label="Tagline">
            <input name="tagline" defaultValue={s.tagline} className={inputCls} />
          </Field>
          <Field label="Short description" className="md:col-span-2" hint="Used in the footer and for search engines.">
            <textarea name="description" rows={3} defaultValue={s.description} className={inputCls} />
          </Field>
          <Field label="Phone">
            <input name="phone" defaultValue={s.phone} className={inputCls} />
          </Field>
          <Field label="WhatsApp number" hint="International format, e.g. 923001234567">
            <input name="whatsapp" defaultValue={s.whatsapp} className={inputCls} />
          </Field>
          <Field label="Email">
            <input name="email" type="email" defaultValue={s.email} className={inputCls} />
          </Field>
          <Field label="Office hours">
            <input name="hours" defaultValue={s.hours} className={inputCls} />
          </Field>
          <Field label="Address">
            <input name="address" defaultValue={s.address} className={inputCls} />
          </Field>
          <Field label="Map search" hint="What Google Maps should show on the Contact page.">
            <input name="mapQuery" defaultValue={s.mapQuery} className={inputCls} />
          </Field>
        </div>
        <h2 className="pt-2 font-semibold text-ink">Social links</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {(["facebook", "instagram", "twitter", "youtube"] as const).map((k) => (
            <Field key={k} label={k[0].toUpperCase() + k.slice(1)}>
              <input name={k} defaultValue={s[k]} className={inputCls} placeholder="https://" />
            </Field>
          ))}
        </div>
        <FormMessage state={state} />
        <div className="flex justify-end">
          <SubmitButton pending={pending}>Save settings</SubmitButton>
        </div>
      </Card>
    </form>
  );
}

export function PasswordForm() {
  const { state, onSubmit, pending } = useFormAction(changePassword);
  return (
    <form onSubmit={onSubmit}>
      <Card className="space-y-5 p-6">
        <h2 className="font-semibold text-ink">Change password</h2>
        <div className="grid gap-5 md:grid-cols-3">
          <Field label="Current password">
            <input name="current" type="password" required autoComplete="current-password" className={inputCls} />
          </Field>
          <Field label="New password" hint="At least 8 characters.">
            <input name="next" type="password" required minLength={8} autoComplete="new-password" className={inputCls} />
          </Field>
          <Field label="Confirm new password">
            <input name="confirm" type="password" required minLength={8} autoComplete="new-password" className={inputCls} />
          </Field>
        </div>
        <FormMessage state={state} />
        <div className="flex justify-end">
          <SubmitButton pending={pending}>Update password</SubmitButton>
        </div>
      </Card>
    </form>
  );
}

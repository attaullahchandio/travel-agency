import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BookingForm from "@/components/BookingForm";
import Icon, { Stars } from "@/components/Icon";
import { PackageCard } from "@/components/ui";
import { getPackageBySlug, getPackages, getSettings } from "@/lib/queries";
import { formatPrice, img } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await getPackageBySlug(slug);
  return p ? { title: p.title, description: p.overview } : {};
}

export default async function PackageDetail({ params }: Props) {
  const { slug } = await params;
  const p = await getPackageBySlug(slug);
  if (!p) notFound();

  const [all, settings] = await Promise.all([getPackages(), getSettings()]);
  const others = all.filter((x) => x.slug !== p.slug);
  // Prefer packages in the same category, then fill with the rest.
  const related = [...others.filter((x) => x.category === p.category), ...others.filter((x) => x.category !== p.category)].slice(0, 3);

  return (
    <>
      <section className="relative isolate h-140 overflow-hidden bg-ink">
        <Image src={img(p.image, 1920)} alt={p.title} fill priority sizes="100vw" className="-z-10 animate-kenburns object-cover" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/40 to-ink/30" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-4 pb-14 text-white sm:px-6 lg:px-8">
          <nav className="flex animate-fade-up flex-wrap items-center gap-2 text-sm text-white/70">
            <Link href="/" className="hover:text-white">Home</Link> <span className="text-accent-400">/</span>
            <Link href="/packages" className="hover:text-white">Packages</Link> <span className="text-accent-400">/</span>
            <span className="text-white">{p.title}</span>
          </nav>
          <span className="mt-5 inline-block animate-fade-up rounded-full bg-accent-500 px-4 py-1 text-xs font-bold">{p.category}</span>
          <h1 className="mt-4 max-w-3xl animate-fade-up font-display text-4xl font-semibold leading-tight [animation-delay:100ms] sm:text-6xl">{p.title}</h1>
          <div className="mt-5 flex animate-fade-up flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/80 [animation-delay:200ms]">
            <span className="flex items-center gap-1.5"><Icon name="pin" className="h-4 w-4" />{p.location}</span>
            <span className="flex items-center gap-1.5"><Icon name="clock" className="h-4 w-4" />{p.days} Days / {p.nights} Nights</span>
            <span className="flex items-center gap-1.5"><Stars rating={p.rating} /> {p.rating} ({p.reviews} reviews)</span>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div className="space-y-10 lg:col-span-2">
          <div>
            <h2 className="font-display text-3xl font-semibold text-ink">Overview</h2>
            <p className="mt-3 leading-relaxed text-slate-600">{p.overview}</p>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { icon: "clock", label: "Duration", value: `${p.days}D / ${p.nights}N` },
                { icon: "users", label: "Group", value: p.groupSize },
                { icon: "globe", label: "Type", value: p.category },
                { icon: "award", label: "Rating", value: `${p.rating} / 5` },
              ].map((f) => (
                <div key={f.label} className="rounded-2xl bg-white p-5 shadow-[0_10px_40px_-15px_rgba(10,22,48,0.12)] ring-1 ring-slate-100">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-500/10 text-accent-500"><Icon name={f.icon} className="h-5 w-5" /></span>
                  <p className="mt-2 text-xs text-slate-500">{f.label}</p>
                  <p className="font-semibold text-slate-900">{f.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-3xl font-semibold text-ink">Tour Highlights</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {p.highlights.map((h) => (
                <li key={h} className="flex items-center gap-3 text-slate-700">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-600"><Icon name="check" className="h-4 w-4" /></span>
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-3xl font-semibold text-ink">Itinerary</h2>
            <ol className="mt-6 space-y-6 border-l-2 border-brand-200 pl-6">
              {p.itinerary.map((d) => (
                <li key={d.day} className="relative">
                  <span className="absolute -left-9.25 grid h-6 w-6 place-items-center rounded-full bg-accent-500 text-xs font-bold text-white">{d.day}</span>
                  <h3 className="font-semibold text-slate-900">Day {d.day}: {d.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{d.detail}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-3xl bg-white p-6 shadow-[0_10px_40px_-15px_rgba(10,22,48,0.12)] ring-1 ring-slate-100">
              <h3 className="font-display text-2xl font-semibold text-ink">What&apos;s Included</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {p.included.map((i) => <li key={i} className="flex gap-2"><Icon name="check" className="h-5 w-5 shrink-0 text-emerald-500" />{i}</li>)}
              </ul>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-[0_10px_40px_-15px_rgba(10,22,48,0.12)] ring-1 ring-slate-100">
              <h3 className="font-display text-2xl font-semibold text-ink">Not Included</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {p.excluded.map((i) => <li key={i} className="flex gap-2"><Icon name="x" className="h-5 w-5 shrink-0 text-rose-500" />{i}</li>)}
              </ul>
            </div>
          </div>
        </div>

        <aside className="relative z-10 lg:sticky lg:top-28 lg:-mt-40 lg:self-start">
          <div className="rounded-3xl bg-white p-7 shadow-[0_30px_80px_-20px_rgba(10,22,48,0.35)] ring-1 ring-slate-100"><p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Starting from</p>
            {!!p.oldPrice && <p className="text-sm text-slate-400 line-through">{formatPrice(p.oldPrice)}</p>}
            <p className="text-3xl font-extrabold text-brand-700">{formatPrice(p.price)}</p>
            <p className="text-sm text-slate-500">per person</p>
            <BookingForm packageId={p.id} packageTitle={p.title} price={p.price} whatsapp={settings.whatsapp} />
          </div>
        </aside>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold text-ink">You may also like</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => <PackageCard key={r.slug} p={r} />)}
          </div>
        </div>
      </section>
    </>
  );
}

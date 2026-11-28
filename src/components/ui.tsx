import Image from "next/image";
import Link from "next/link";
import type { Destination, TourPackage } from "@/lib/types";
import { formatPrice, img } from "@/lib/site";
import Icon, { Stars } from "./Icon";
import { Reveal } from "./motion";

export function SectionHeading({
  eyebrow,
  title,
  text,
  center = true,
  light = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className={`inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] ${light ? "text-accent-300" : "text-accent-500"}`}>
        <span className="h-px w-8 bg-current" />
        {eyebrow}
        {center && <span className="h-px w-8 bg-current" />}
      </p>
      <h2 className={`mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl ${light ? "text-white" : "text-ink"}`}>{title}</h2>
      {text && <p className={`mt-5 text-lg leading-relaxed ${light ? "text-white/70" : "text-slate-500"}`}>{text}</p>}
    </Reveal>
  );
}

export function PageHeader({ title, text, image, crumb }: { title: string; text: string; image: string; crumb?: string }) {
  return (
    <section className="relative isolate flex h-105 items-end overflow-hidden bg-ink pb-16 pt-32 sm:h-115">
      <Image src={img(image, 1920)} alt="" fill priority className="-z-10 animate-kenburns object-cover" sizes="100vw" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/60 to-ink/30" />
      <div className="mx-auto w-full max-w-7xl px-4 text-white sm:px-6 lg:px-8">
        <nav className="flex animate-fade-up items-center gap-2 text-sm text-white/70">
          <Link href="/" className="hover:text-white">Home</Link>
          <span className="text-accent-400">/</span>
          <span className="text-white">{crumb ?? title}</span>
        </nav>
        <h1 className="mt-4 animate-fade-up font-display text-5xl font-semibold [animation-delay:100ms] sm:text-6xl">{title}</h1>
        <p className="mt-4 max-w-xl animate-fade-up text-lg text-white/75 [animation-delay:200ms]">{text}</p>
      </div>
    </section>
  );
}

export function PackageCard({ p, delay = 0 }: { p: TourPackage; delay?: number }) {
  const save = p.oldPrice ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : 0;
  return (
    <Reveal delay={delay} as="article" className="h-full">
      <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_10px_40px_-15px_rgba(10,22,48,0.15)] ring-1 ring-slate-100 transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-20px_rgba(10,22,48,0.3)]">
        <div className="relative m-3 mb-0 h-60 overflow-hidden rounded-2xl bg-slate-200">
          <Image
            src={img(p.image, 800)}
            alt={p.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-linear-to-t from-ink/50 via-transparent to-transparent" />
          <div className="absolute left-3 top-3 flex gap-2">
            <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-brand-800 backdrop-blur">{p.category}</span>
            {save > 0 && <span className="rounded-full bg-accent-500 px-3 py-1 text-xs font-bold text-white">-{save}%</span>}
          </div>
          <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/20 text-white ring-1 ring-white/40 backdrop-blur transition hover:bg-white hover:text-rose-500">
            <Icon name="heart" className="h-4 w-4" />
          </span>
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-ink/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
            <Icon name="clock" className="h-3.5 w-3.5 text-accent-300" /> {p.days} Days / {p.nights} Nights
          </div>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-1.5 text-slate-500">
              <Icon name="pin" className="h-4 w-4 text-accent-500" /> {p.location.split(",")[0]}
            </span>
            <span className="flex items-center gap-1.5 font-semibold text-ink">
              <Stars rating={p.rating} className="h-3.5 w-3.5" /> {p.rating.toFixed(1)}
            </span>
          </div>
          <h3 className="mt-3 font-display text-2xl font-semibold leading-snug text-ink">
            <Link href={`/packages/${p.slug}`} className="transition after:absolute after:inset-0 hover:text-brand-700">
              {p.title}
            </Link>
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500">{p.overview}</p>
          <div className="mt-auto flex items-end justify-between border-t border-dashed border-slate-200 pt-5">
            <div>
              <p className="text-xs text-slate-400">Starting from</p>
              <p className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-ink">{formatPrice(p.price)}</span>
                {!!p.oldPrice && <span className="text-sm text-slate-400 line-through">{p.oldPrice.toLocaleString("en-PK")}</span>}
              </p>
            </div>
            <span className="grid h-12 w-12 place-items-center rounded-full bg-brand-950 text-white transition duration-300 group-hover:bg-accent-500 group-hover:-rotate-45">
              <Icon name="arrow" className="h-5 w-5" />
            </span>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function DestinationCard({ d, className = "h-96", delay = 0 }: { d: Destination; className?: string; delay?: number }) {
  return (
    <Reveal delay={delay} className="h-full">
      <Link
        href={`/packages?destination=${d.slug}`}
        className={`group relative block h-full overflow-hidden rounded-3xl bg-slate-300 ${className}`}
      >
        <Image
          src={img(d.image, 900)}
          alt={`${d.name}, ${d.country}`}
          fill
          sizes="(max-width: 768px) 100vw, 40vw"
          className="object-cover transition duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/20 to-transparent transition duration-500 group-hover:from-ink" />
        <span className="absolute right-5 top-5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/30 backdrop-blur">
          {d.tours} {d.tours === 1 ? "Tour" : "Tours"}
        </span>
        <div className="absolute inset-x-0 bottom-0 p-6 text-white">
          <p className="flex items-center gap-1.5 text-sm text-white/80">
            <Icon name="pin" className="h-4 w-4 text-accent-400" /> {d.country}
          </p>
          <h3 className="mt-1 font-display text-3xl font-semibold">{d.name}</h3>
          <div className="mt-3 flex items-center justify-between">
            <p className="text-sm text-white/80">
              {d.startingFrom !== null ? (
                <>From <span className="text-lg font-bold text-white">{formatPrice(d.startingFrom)}</span></>
              ) : (
                "Custom tours on request"
              )}
            </p>
            <span className="grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-accent-500 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <Icon name="arrow" className="h-4 w-4" />
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

export function CtaBanner() {
  return (
    <section className="px-4 py-24 sm:px-6 lg:px-8">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-ink">
        <Image src={img("1488646953014-85cb44e25828", 1600)} alt="" fill sizes="100vw" className="object-cover opacity-30" />
        <div className="absolute inset-0 bg-linear-to-r from-brand-950 via-brand-950/90 to-brand-900/40" />
        <div className="relative grid items-center gap-10 px-6 py-16 sm:px-14 lg:grid-cols-[1.4fr_1fr] lg:py-20">
          <div className="text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-300">Start planning today</p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
              Ready for your <span className="italic text-accent-300">next trip?</span>
            </h2>
            <p className="mt-5 max-w-lg text-lg text-white/70">
              Tell us where you want to go. Our travel experts will plan the flights, hotels and itinerary, usually within 24 hours.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row lg:flex-col lg:items-end">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-500 px-8 py-4 font-semibold text-white shadow-lg shadow-accent-500/30 transition hover:-translate-y-0.5 hover:bg-accent-600"
            >
              Get a Free Quote <Icon name="arrow" className="h-4 w-4" />
            </Link>
            <Link
              href="/packages"
              className="inline-flex items-center justify-center rounded-full px-8 py-4 font-semibold text-white ring-1 ring-white/30 transition hover:bg-white/10"
            >
              Browse Packages
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

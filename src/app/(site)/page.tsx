import Image from "next/image";
import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import SearchBox from "@/components/SearchBox";
import Icon, { Stars } from "@/components/Icon";
import { Countdown, Counter, Reveal } from "@/components/motion";
import { CtaBanner, DestinationCard, PackageCard, SectionHeading } from "@/components/ui";
import { stats } from "@/lib/data";
import { getDestinations, getPackages, getTestimonials } from "@/lib/queries";
import { formatPrice, img } from "@/lib/site";


const reasons = [
  { icon: "wallet", title: "Best Price Guarantee", text: "Clear pricing with no hidden charges. If you find a lower price, we'll match it." },
  { icon: "headset", title: "24/7 Travel Support", text: "One phone call reaches our team before, during and after your trip." },
  { icon: "award", title: "Handpicked Experiences", text: "Hotels and local guides we have checked ourselves." },
  { icon: "shield", title: "Safe & Secure Booking", text: "Verified partners, licensed transport and secure payments." },
];

const gallery = [
  "1570077188670-e3a8d69ac5ff",
  "1524231757912-21f4fe3a7200",
  "1537996194471-e657df975ab4",
  "1540959733332-eab4deabeeaf",
  "1502602898657-3e91760cbb34",
  "1514282401047-d79a71a590e8",
];

const airlines = ["Emirates", "Qatar Airways", "Turkish Airlines", "PIA", "Etihad", "Saudia", "Air Arabia", "flydubai"];

export default async function Home() {
  const [packages, destinations, testimonials] = await Promise.all([getPackages(), getDestinations(), getTestimonials()]);
  const featured = packages.filter((p) => p.featured).slice(0, 6);
  const count = (c: string) => packages.filter((p) => p.category === c).length;
  const styles = [
    { icon: "mountain", label: "Pakistan Tours", count: count("Domestic"), unit: "tours", href: "/packages?category=Domestic" },
    { icon: "city", label: "International", count: count("International"), unit: "tours", href: "/packages?category=International" },
    { icon: "kaaba", label: "Umrah", count: count("Umrah"), unit: "packages", href: "/packages?category=Umrah" },
    { icon: "heart", label: "Honeymoon", count: count("Honeymoon"), unit: "packages", href: "/packages?category=Honeymoon" },
    { icon: "globe", label: "Destinations", count: destinations.length, unit: "places", href: "/destinations" },
    { icon: "beach", label: "All Tours", count: packages.length, unit: "packages", href: "/packages" },
  ];
  // The "limited offer" banner shows the package with the biggest discount, if any.
  const deal = packages
    .filter((p) => p.oldPrice && p.oldPrice > p.price)
    .sort((a, b) => (b.oldPrice! - b.price) / b.oldPrice! - (a.oldPrice! - a.price) / a.oldPrice!)[0];
  const [d0, ...restDest] = destinations;

  return (
    <>
      <HeroSlider />

      {/* Search overlaps the hero */}
      <div className="relative z-10 -mt-28 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SearchBox />
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-slate-500">
            <span className="flex items-center gap-2"><Stars rating={5} className="h-4 w-4" /> <b className="text-ink">4.9/5</b> from 2,000+ reviews</span>
            <span className="flex items-center gap-2"><Icon name="shield" className="h-5 w-5 text-emerald-500" /> Secure booking</span>
            <span className="flex items-center gap-2"><Icon name="wallet" className="h-5 w-5 text-brand-600" /> No hidden charges</span>
          </div>
        </div>
      </div>

      {/* Travel styles */}
      <section className="mx-auto max-w-7xl px-4 pb-12 pt-24 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Travel Styles" title="What kind of trip are you planning?" />
        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {styles.map((s, i) => (
            <Reveal key={s.label} delay={i * 70}>
              <Link
                href={s.href}
                className="group flex flex-col items-center rounded-3xl bg-white px-4 py-8 text-center ring-1 ring-slate-100 transition duration-300 hover:-translate-y-1.5 hover:bg-brand-950 hover:shadow-2xl hover:ring-brand-950"
              >
                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-accent-500/10 text-accent-500 transition group-hover:bg-accent-500 group-hover:text-white">
                  <Icon name={s.icon} className="h-8 w-8" />
                </span>
                <span className="mt-4 font-semibold text-ink transition group-hover:text-white">{s.label}</span>
                <span className="mt-1 text-xs text-slate-400 group-hover:text-white/60">{s.count} {s.unit}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* About / why us */}
      <section className="mx-auto grid max-w-7xl items-center gap-16 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Reveal className="relative">
          <div className="grid grid-cols-2 gap-4">
            <div className="relative mt-12 h-80 overflow-hidden rounded-4xl bg-slate-200 sm:h-96">
              <Image src={img("1527631746610-bca00a040d60", 700)} alt="Traveller looking at the view" fill sizes="25vw" className="object-cover" />
            </div>
            <div className="relative h-80 overflow-hidden rounded-4xl bg-slate-200 sm:h-96">
              <Image src={img("1469474968028-56623f02e42e", 700)} alt="Road through the mountains" fill sizes="25vw" className="object-cover" />
            </div>
          </div>
          <div className="absolute -bottom-6 left-1/2 flex -translate-x-1/2 animate-float items-center gap-4 rounded-2xl bg-white px-6 py-4 shadow-2xl">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-accent-500 text-white"><Icon name="award" className="h-7 w-7" /></span>
            <div>
              <p className="text-3xl font-extrabold text-ink"><Counter value="10+" /></p>
              <p className="whitespace-nowrap text-sm text-slate-500">Years of experience</p>
            </div>
          </div>
        </Reveal>
        <div>
          <SectionHeading
            center={false}
            eyebrow="Why Choose Us"
            title="We plan the trip, you enjoy it"
            text="We have planned more than 12,000 trips. Our team arranges each one around your dates, budget and interests."
          />
          <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 90} className="flex gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                  <Icon name={r.icon} className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-bold text-ink">{r.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-500">{r.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <Link href="/about" className="mt-10 inline-flex items-center gap-2 rounded-full bg-brand-950 px-7 py-3.5 font-semibold text-white transition hover:bg-brand-800">
              More About Us <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Destinations bento */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading center={false} eyebrow="Top Destinations" title="Popular places to visit" />
            <Reveal>
              <Link href="/destinations" className="inline-flex items-center gap-2 font-semibold text-brand-700 hover:text-accent-600">
                View all destinations <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-12 grid auto-rows-72 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {d0 && <div className="md:row-span-2 lg:col-span-2"><DestinationCard d={d0} className="h-full min-h-72" /></div>}
            {restDest.slice(0, 3).map((d, i) => (
              <div key={d.id} className={i === 2 ? "lg:col-span-2" : ""}>
                <DestinationCard d={d} className="h-full" delay={(i + 1) * 80} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Featured Tours" title="Our best-selling packages" text="Each package includes transport, hotel stays and planned sightseeing." />
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {(featured.length ? featured : packages.slice(0, 6)).map((p, i) => <PackageCard key={p.slug} p={p} delay={(i % 3) * 100} />)}
        </div>
        <Reveal className="mt-14 text-center">
          <Link href="/packages" className="inline-flex items-center gap-2 rounded-full px-8 py-4 font-semibold text-brand-950 ring-2 ring-brand-950 transition hover:bg-brand-950 hover:text-white">
            See All Packages <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </Reveal>
      </section>

      {/* Limited offer */}
      {deal && (
      <section className="relative isolate overflow-hidden bg-ink py-24">
        <Image src={img(deal.image, 1920)} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-50" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/80 to-transparent" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal className="text-white">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent-500 px-4 py-1.5 text-sm font-bold">
              🔥 Limited Time Offer
            </span>
            <p className="mt-6 flex items-center gap-2 text-white/70"><Icon name="pin" className="h-4 w-4 text-accent-400" /> {deal.location} · {deal.days} Days / {deal.nights} Nights</p>
            <h2 className="mt-3 max-w-xl font-display text-5xl font-semibold leading-tight sm:text-6xl">{deal.title}</h2>
            <p className="mt-5 max-w-md text-lg text-white/75">
              <span className="line-clamp-3">{deal.overview}</span>
              <span className="mt-2 block font-semibold text-accent-300">Save {Math.round(((deal.oldPrice! - deal.price) / deal.oldPrice!) * 100)}% when you book this week.</span>
            </p>
            <div className="mt-8">
              <Countdown days={5} />
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <div>
                <p className="text-sm text-white/60 line-through">{formatPrice(deal.oldPrice!)}</p>
                <p className="text-4xl font-extrabold">{formatPrice(deal.price)}</p>
              </div>
              <Link
                href={`/packages/${deal.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-accent-500 px-8 py-4 font-semibold shadow-lg shadow-accent-500/30 transition hover:bg-accent-600"
              >
                Grab This Deal <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
      )}

      {/* Stats */}
      <section className={`relative z-10 mx-auto max-w-6xl ${deal ? "-mt-14" : "pt-10"} px-4 sm:px-6 lg:px-8`}>
        <Reveal className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-slate-100 shadow-2xl ring-1 ring-slate-100 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-white px-6 py-10 text-center">
              <p className="font-display text-5xl font-semibold text-brand-800"><Counter value={s.value} /></p>
              <p className="mt-2 text-sm font-medium text-slate-500">{s.label}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Testimonials marquee */}
      {testimonials.length > 0 && (
      <section className="overflow-hidden py-24">
        <SectionHeading eyebrow="Testimonials" title="What our travellers say" text="We have more than 2,000 reviews from travellers across Pakistan." />
        <div className="relative mt-14 mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max animate-marquee gap-6 hover:[animation-play-state:paused]">
            {Array.from({ length: Math.max(2, Math.ceil(8 / testimonials.length)) * 2 }, () => testimonials).flat().map((t, i) => (
              <figure key={i} className="w-85 shrink-0 rounded-3xl bg-white p-8 shadow-[0_10px_40px_-15px_rgba(10,22,48,0.15)] ring-1 ring-slate-100 sm:w-100">
                <div className="flex items-center justify-between">
                  <Stars rating={t.rating} />
                  <Icon name="quote" className="h-8 w-8 text-accent-500/30" />
                </div>
                <blockquote className="mt-5 leading-relaxed text-slate-600">&ldquo;{t.text}&rdquo;</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                  {t.image ? (
                    <Image src={img(t.image, 120)} alt={t.name} width={48} height={48} className="h-12 w-12 rounded-full object-cover ring-2 ring-accent-500/30" />
                  ) : (
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-brand-100 font-bold text-brand-800">{t.name.charAt(0)}</span>
                  )}
                  <div>
                    <p className="font-semibold text-ink">{t.name}</p>
                    <p className="text-sm text-slate-400">{t.city}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      )}

      {/* Gallery */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="#TravelWithSkyRoute" title="Moments from our trips" />
        <div className="mt-12 grid auto-rows-48 grid-cols-2 gap-4 md:grid-cols-4 md:auto-rows-56">
          {gallery.map((g, i) => (
            <Reveal
              key={g}
              delay={i * 60}
              className={`group relative overflow-hidden rounded-3xl bg-slate-200 ${i === 0 ? "col-span-2 row-span-2" : ""} ${i === 3 || i === 4 ? "md:col-span-2" : ""} ${i === 5 ? "col-span-2" : ""}`}
            >
              <Image src={img(g, 800)} alt="Travel photo" fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 grid place-items-center bg-ink/50 opacity-0 transition duration-300 group-hover:opacity-100">
                <Icon name="camera" className="h-8 w-8 text-white" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Airline partners */}
      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">We book flights on all major airlines</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {airlines.map((a) => (
            <span key={a} className="font-display text-2xl font-semibold italic text-slate-300 transition hover:text-brand-800">{a}</span>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

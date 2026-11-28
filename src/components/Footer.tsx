import Link from "next/link";
import { navLinks } from "@/lib/site";
import type { Destination, SiteSettings } from "@/lib/types";
import Icon, { SocialIcon } from "./Icon";
import { Logo } from "./Navbar";
import NewsletterForm from "./NewsletterForm";

export default function Footer({ settings: site, destinations }: { settings: SiteSettings; destinations: Destination[] }) {
  return (
    <footer className="relative overflow-hidden bg-ink text-white/65">
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-brand-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-accent-500/10 blur-3xl" />

      {/* Newsletter band */}
      <div className="relative border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <h3 className="font-display text-3xl font-semibold text-white">Get travel deals in your inbox</h3>
            <p className="mt-2">Subscribe for exclusive offers, new packages and travel tips.</p>
          </div>
          <div className="w-full lg:max-w-md">
            <NewsletterForm />
          </div>
        </div>
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:px-8">
        <div>
          <Link href="/"><Logo light name={site.name} /></Link>
          <p className="mt-6 text-sm leading-relaxed">{site.description}</p>
          <div className="mt-6 flex gap-3">
            {(["facebook", "instagram", "twitter", "youtube"] as const).map((s) => (
              <a
                key={s}
                href={site[s]}
                aria-label={s}
                className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-white/15 transition hover:bg-accent-500 hover:text-white hover:ring-accent-500"
              >
                <SocialIcon name={s} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-white">Quick Links</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group inline-flex items-center transition hover:text-accent-400">
                  <span className="h-px w-0 bg-accent-400 transition-all group-hover:mr-2 group-hover:w-3" />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-white">Top Destinations</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {destinations.map((d) => (
              <li key={d.slug}>
                <Link href={`/packages?destination=${d.slug}`} className="group inline-flex items-center transition hover:text-accent-400">
                  <span className="h-px w-0 bg-accent-400 transition-all group-hover:mr-2 group-hover:w-3" />
                  {d.name}, {d.country}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-white">Get in Touch</h3>
          <ul className="mt-5 space-y-4 text-sm">
            {[
              { icon: "pin", text: site.address },
              { icon: "phone", text: site.phone },
              { icon: "mail", text: site.email },
              { icon: "clock", text: site.hours },
            ].map((i) => (
              <li key={i.icon} className="flex gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/5 text-accent-400">
                  <Icon name={i.icon} className="h-4 w-4" />
                </span>
                <span className="pt-2">{i.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-white/40">We accept:</span>
            {["Visa", "Mastercard", "Bank Transfer", "JazzCash"].map((m) => (
              <span key={m} className="rounded-md bg-white/5 px-2.5 py-1 font-semibold text-white/70 ring-1 ring-white/10">{m}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

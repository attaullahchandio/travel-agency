"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, telHref } from "@/lib/site";
import type { SiteSettings } from "@/lib/types";
import Icon, { SocialIcon } from "./Icon";

export function Logo({ light = false, name }: { light?: boolean; name: string }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-linear-to-br from-accent-400 to-accent-600 text-white shadow-lg shadow-accent-500/30">
        <Icon name="plane" className="h-5 w-5 -rotate-12" />
      </span>
      <span className="leading-none">
        <span className={`block font-display text-xl font-semibold ${light ? "text-white" : "text-ink"}`}>{name.split(" ")[0]}</span>
        <span className={`block text-[10px] font-semibold uppercase tracking-[0.3em] ${light ? "text-white/70" : "text-slate-400"}`}>
          {name.split(" ").slice(1).join(" ") || "Travels"}
        </span>
      </span>
    </span>
  );
}

export default function Navbar({ settings: site }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // Every page starts with a dark hero image, so the bar is transparent until you scroll.
  const solid = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Top contact bar */}
      <div
        className={`hidden overflow-hidden bg-brand-950 text-white/80 transition-all duration-300 md:block ${solid ? "max-h-0" : "max-h-10"}`}
      >
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-4 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <a href={telHref(site.phone)} className="flex items-center gap-2 hover:text-white">
              <Icon name="phone" className="h-3.5 w-3.5 text-accent-400" /> {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-white">
              <Icon name="mail" className="h-3.5 w-3.5 text-accent-400" /> {site.email}
            </a>
            <span className="hidden items-center gap-2 lg:flex">
              <Icon name="clock" className="h-3.5 w-3.5 text-accent-400" /> {site.hours}
            </span>
          </div>
          <div className="flex items-center gap-4 [&_svg]:h-3.5 [&_svg]:w-3.5">
            {(["facebook", "instagram", "twitter", "youtube"] as const).map((s) => (
              <a key={s} href={site[s]} aria-label={s} className="hover:text-accent-400">
                <SocialIcon name={s} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div
        className={`transition-all duration-300 ${
          solid ? "bg-white/95 shadow-[0_8px_30px_-12px_rgba(10,22,48,0.25)] backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label={`${site.name} home`}>
            <Logo light={!solid} name={site.name} />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => {
              const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={`relative rounded-full px-4 py-2 text-sm font-semibold transition ${
                      solid
                        ? active ? "text-accent-600" : "text-slate-700 hover:text-accent-600"
                        : active ? "text-white" : "text-white/80 hover:text-white"
                    }`}
                  >
                    {l.label}
                    {active && <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-accent-500" />}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-4 lg:flex">
            <a
              href={telHref(site.phone)}
              className={`flex items-center gap-2.5 text-sm ${solid ? "text-ink" : "text-white"}`}
            >
              <span className={`grid h-10 w-10 place-items-center rounded-full ${solid ? "bg-brand-50 text-brand-700" : "bg-white/15 ring-1 ring-white/30"}`}>
                <Icon name="headset" className="h-5 w-5" />
              </span>
              <span className="leading-tight">
                <span className={`block text-[11px] ${solid ? "text-slate-500" : "text-white/70"}`}>Need help?</span>
                <span className="font-semibold">{site.phone}</span>
              </span>
            </a>
            <Link
              href="/contact"
              className="rounded-full bg-accent-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent-500/25 transition hover:-translate-y-0.5 hover:bg-accent-600"
            >
              Book Now
            </Link>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className={`rounded-xl p-2.5 lg:hidden ${solid ? "text-ink" : "text-white"}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <Icon name={open ? "x" : "menu"} className="h-6 w-6" />
          </button>
        </nav>

        {open && (
          <div className="max-h-[calc(100svh-5rem)] overflow-y-auto border-t border-slate-100 bg-white px-4 pb-6 pt-2 lg:hidden">
            <ul className="flex flex-col divide-y divide-slate-100">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={`flex items-center justify-between py-4 font-semibold ${pathname === l.href ? "text-accent-600" : "text-slate-700"}`}
                  >
                    {l.label} <Icon name="arrow" className="h-4 w-4 opacity-40" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/contact" className="mt-4 block rounded-full bg-accent-500 py-3.5 text-center font-semibold text-white">
              Book Now
            </Link>
            <a href={telHref(site.phone)} className="mt-3 block text-center text-sm font-semibold text-brand-700">
              Call {site.phone}
            </a>
          </div>
        )}
      </div>
    </header>
  );
}

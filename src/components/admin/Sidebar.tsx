"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { logout } from "@/app/admin/actions";
import Icon from "../Icon";

const links = [
  { href: "/admin", label: "Dashboard", icon: "globe" },
  { href: "/admin/bookings", label: "Bookings", icon: "calendar", badge: "bookings" },
  { href: "/admin/messages", label: "Messages", icon: "mail", badge: "messages" },
  { href: "/admin/packages", label: "Packages", icon: "plane" },
  { href: "/admin/destinations", label: "Destinations", icon: "pin" },
  { href: "/admin/testimonials", label: "Testimonials", icon: "quote" },
  { href: "/admin/subscribers", label: "Subscribers", icon: "users" },
  { href: "/admin/settings", label: "Settings", icon: "shield" },
] as const;

export default function Sidebar({ name, email, counts }: { name: string; email: string; counts: { bookings: number; messages: number } }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  const nav = (
    <nav className="flex flex-1 flex-col gap-1 px-3">
      {links.map((l) => {
        const active = l.href === "/admin" ? pathname === "/admin" : pathname.startsWith(l.href);
        const badge = "badge" in l ? counts[l.badge] : 0;
        return (
          <Link
            key={l.href}
            href={l.href}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
              active ? "bg-white/10 text-white" : "text-white/60 hover:bg-white/5 hover:text-white"
            }`}
          >
            <Icon name={l.icon} className={`h-5 w-5 ${active ? "text-accent-400" : ""}`} />
            <span className="flex-1">{l.label}</span>
            {badge > 0 && <span className="rounded-full bg-accent-500 px-2 py-0.5 text-xs font-bold text-white">{badge}</span>}
          </Link>
        );
      })}
    </nav>
  );

  const footer = (
    <div className="border-t border-white/10 p-4">
      <Link href="/" target="_blank" className="mb-3 flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-white/60 hover:bg-white/5 hover:text-white">
        <Icon name="arrow" className="h-4 w-4 -rotate-45" /> View website
      </Link>
      <div className="flex items-center gap-3 px-3">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-accent-500 font-bold text-white">{name.charAt(0).toUpperCase()}</span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-white">{name}</p>
          <p className="truncate text-xs text-white/50">{email}</p>
        </div>
        <form action={logout}>
          <button title="Log out" className="rounded-lg p-2 text-white/60 hover:bg-white/10 hover:text-white">
            <Icon name="x" className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );

  const brand = (
    <Link href="/admin" className="flex items-center gap-2.5 px-6 py-6">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-linear-to-br from-accent-400 to-accent-600 text-white">
        <Icon name="plane" className="h-5 w-5 -rotate-12" />
      </span>
      <span className="font-display text-lg font-semibold text-white">Admin Panel</span>
    </Link>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="sticky top-0 z-40 flex items-center justify-between bg-ink px-4 py-3 lg:hidden">
        <span className="font-display text-lg font-semibold text-white">Admin Panel</span>
        <button onClick={() => setOpen(!open)} className="rounded-lg p-2 text-white" aria-label="Toggle menu">
          <Icon name={open ? "x" : "menu"} className="h-6 w-6" />
        </button>
      </div>
      {open && (
        <div className="fixed inset-0 top-14 z-40 flex flex-col overflow-y-auto bg-ink pt-3 lg:hidden">
          {nav}
          {footer}
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col bg-ink lg:flex">
        {brand}
        {nav}
        {footer}
      </aside>
    </>
  );
}

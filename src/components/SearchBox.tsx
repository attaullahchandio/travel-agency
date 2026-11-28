"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Icon from "./Icon";

const tabs = [
  { label: "Tours", icon: "globe", category: "" },
  { label: "Umrah", icon: "kaaba", category: "Umrah" },
  { label: "Honeymoon", icon: "award", category: "Honeymoon" },
];

export default function SearchBox() {
  const router = useRouter();
  const [tab, setTab] = useState(0);
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("2");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    const c = tabs[tab].category || category;
    if (c) params.set("category", c);
    router.push(`/packages${params.size ? `?${params}` : ""}`);
  }

  const field = "w-full bg-transparent text-[15px] font-semibold text-ink placeholder:font-normal placeholder:text-slate-400 focus:outline-none";
  const label = "block text-xs font-medium uppercase tracking-wider text-slate-400";

  return (
    <div className="rounded-3xl bg-white p-3 shadow-[0_30px_80px_-20px_rgba(10,22,48,0.35)] ring-1 ring-slate-100 sm:p-4">
      <div className="flex gap-1 px-2 pb-3 sm:px-3">
        {tabs.map((t, idx) => (
          <button
            key={t.label}
            type="button"
            onClick={() => setTab(idx)}
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
              tab === idx ? "bg-brand-950 text-white" : "text-slate-500 hover:bg-slate-100"
            }`}
          >
            <Icon name={t.icon} className="h-4 w-4" /> {t.label}
          </button>
        ))}
      </div>
      <form onSubmit={submit} className="grid gap-2 rounded-2xl bg-slate-50 p-2 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_0.8fr_auto] lg:gap-0">
        <label className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 lg:rounded-none lg:rounded-l-xl lg:border-r lg:border-slate-100">
          <Icon name="pin" className="h-5 w-5 shrink-0 text-accent-500" />
          <span className="flex-1">
            <span className={label}>Destination</span>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Where do you want to go?" className={field} />
          </span>
        </label>
        <label className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 lg:rounded-none lg:border-r lg:border-slate-100">
          <Icon name="globe" className="h-5 w-5 shrink-0 text-accent-500" />
          <span className="flex-1">
            <span className={label}>Tour Type</span>
            <select
              value={tabs[tab].category || category}
              disabled={!!tabs[tab].category}
              onChange={(e) => setCategory(e.target.value)}
              className={`${field} cursor-pointer disabled:cursor-default`}
            >
              <option value="">All types</option>
              <option>Domestic</option>
              <option>International</option>
              <option>Umrah</option>
              <option>Honeymoon</option>
            </select>
          </span>
        </label>
        <label className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 lg:rounded-none lg:border-r lg:border-slate-100">
          <Icon name="calendar" className="h-5 w-5 shrink-0 text-accent-500" />
          <span className="flex-1">
            <span className={label}>Travel Date</span>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={field} />
          </span>
        </label>
        <label className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 lg:rounded-none lg:rounded-r-xl">
          <Icon name="users" className="h-5 w-5 shrink-0 text-accent-500" />
          <span className="flex-1">
            <span className={label}>Guests</span>
            <select value={guests} onChange={(e) => setGuests(e.target.value)} className={`${field} cursor-pointer`}>
              {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>)}
            </select>
          </span>
        </label>
        <button className="flex items-center justify-center gap-2 rounded-xl bg-accent-500 px-8 py-4 font-semibold text-white transition hover:bg-accent-600 sm:col-span-2 lg:col-span-1 lg:ml-2">
          <Icon name="search" /> Search
        </button>
      </form>
    </div>
  );
}

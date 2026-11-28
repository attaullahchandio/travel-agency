import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import { CtaBanner, PackageCard, PageHeader } from "@/components/ui";
import { getDestinations, getPackages } from "@/lib/queries";
import { CATEGORIES } from "@/lib/types";

export const metadata: Metadata = {
  title: "Tour Packages",
  description: "Browse domestic, international, Umrah and honeymoon tour packages.",
};

const categories = ["All", ...CATEGORIES];

type Props = { searchParams: Promise<{ q?: string; category?: string; destination?: string }> };

export default async function PackagesPage({ searchParams }: Props) {
  const { q = "", category = "All", destination = "" } = await searchParams;
  const [results, destinations] = await Promise.all([
    getPackages({ q, category: category === "All" ? undefined : category, destination: destination || undefined }),
    getDestinations(),
  ]);
  const dest = destinations.find((d) => d.slug === destination);

  const linkFor = (c: string) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (destination) params.set("destination", destination);
    if (c !== "All") params.set("category", c);
    return `/packages${params.size ? `?${params}` : ""}`;
  };

  return (
    <>
      <PageHeader title="Tour Packages" text="Find a trip that fits your plans and budget." image="1469474968028-56623f02e42e" />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <Link
                key={c}
                href={linkFor(c)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                  category === c ? "bg-accent-500 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-brand-400"
                }`}
              >
                {c}
              </Link>
            ))}
          </div>
          <form action="/packages" className="flex w-full overflow-hidden rounded-full bg-white ring-1 ring-slate-200 lg:w-80">
            {category !== "All" && <input type="hidden" name="category" value={category} />}
            <input
              name="q"
              defaultValue={q}
              placeholder="Search destination..."
              aria-label="Search packages"
              className="min-w-0 flex-1 px-5 py-2.5 text-sm focus:outline-none"
            />
            <button className="px-4 text-brand-600" aria-label="Search"><Icon name="search" /></button>
          </form>
        </div>

        <p className="mt-6 text-sm text-slate-500">
          Showing {results.length} package{results.length === 1 ? "" : "s"}
          {q && <> for &ldquo;<span className="font-semibold text-slate-700">{q}</span>&rdquo;</>}
          {dest && (
            <>
              {" "}in <span className="font-semibold text-slate-700">{dest.name}</span>{" "}
              <Link href={linkFor(category).replace(/destination=[^&]*&?/, "").replace(/\?$/, "")} className="ml-1 text-brand-600 hover:underline">
                (clear)
              </Link>
            </>
          )}
        </p>

        {results.length > 0 ? (
          <div className="mt-6 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {results.map((p) => <PackageCard key={p.slug} p={p} />)}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl bg-white p-12 text-center ring-1 ring-slate-100">
            <h2 className="font-display text-2xl font-semibold text-ink">No ready-made package found</h2>
            <p className="mt-2 text-slate-600">We can still plan a custom trip to this destination for you.</p>
            <div className="mt-6 flex justify-center gap-3">
              <Link href="/packages" className="rounded-full px-5 py-2.5 font-semibold text-brand-600 ring-1 ring-brand-600">View all</Link>
              <Link href="/contact" className="rounded-full bg-accent-500 px-5 py-2.5 font-semibold text-white">Request custom tour</Link>
            </div>
          </div>
        )}
      </section>

      <CtaBanner />
    </>
  );
}

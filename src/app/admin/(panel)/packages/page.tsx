import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { deletePackage, togglePackage } from "../../actions";
import { Badge, Card, Empty, PageTitle, Saved } from "@/components/admin/parts";
import { ActionButton } from "@/components/admin/ui";
import { connectDB } from "@/lib/db";
import { toPackage } from "@/lib/queries";
import { formatPrice, img } from "@/lib/site";
import { Package } from "@/models";

export const metadata: Metadata = { title: "Packages" };

export default async function AdminPackages({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const { saved } = await searchParams;
  await connectDB();
  const packages = (await Package.find().sort({ createdAt: -1 }).lean()).map(toPackage);

  return (
    <>
      <PageTitle title="Packages" text="Tours shown on the website. Unpublished packages are hidden from visitors." action={{ href: "/admin/packages/new", label: "New package" }} />
      <Saved show={!!saved} text="Package saved." />
      <Card>
        {packages.length === 0 ? (
          <Empty text="No packages yet. Create your first one." icon="plane" />
        ) : (
          <ul className="divide-y divide-slate-100">
            {packages.map((p) => (
              <li key={p.id} className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                <div className="relative h-20 w-full shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:w-28">
                  <Image src={img(p.image)} alt="" fill sizes="112px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link href={`/admin/packages/${p.id}`} className="font-semibold text-ink hover:text-brand-700">{p.title}</Link>
                    <Badge kind={p.published ? "published" : "draft"}>{p.published ? "Live" : "Hidden"}</Badge>
                    {p.featured && <Badge kind="featured">Featured</Badge>}
                  </div>
                  <p className="mt-1 text-sm text-slate-500">
                    {p.category} · {p.location} · {p.days}D/{p.nights}N · <b className="text-ink">{formatPrice(p.price)}</b>
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Link href={`/packages/${p.slug}`} target="_blank" className="rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-500 hover:bg-slate-100">View</Link>
                  <Link href={`/admin/packages/${p.id}`} className="rounded-lg bg-brand-50 px-3 py-1.5 text-sm font-semibold text-brand-700 hover:bg-brand-100">Edit</Link>
                  <ActionButton action={togglePackage} id={p.id} extra={{ field: "published" }} className="rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50">
                    {p.published ? "Hide" : "Publish"}
                  </ActionButton>
                  <ActionButton action={togglePackage} id={p.id} extra={{ field: "featured" }} className="rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50">
                    {p.featured ? "Unfeature" : "Feature"}
                  </ActionButton>
                  <ActionButton action={deletePackage} id={p.id} confirm={`Delete "${p.title}"? This cannot be undone.`} className="rounded-lg px-3 py-1.5 text-sm font-semibold text-rose-600 hover:bg-rose-50">
                    Delete
                  </ActionButton>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  );
}

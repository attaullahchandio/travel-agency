import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { deleteDestination } from "../../actions";
import { Badge, Card, Empty, PageTitle, Saved } from "@/components/admin/parts";
import { ActionButton } from "@/components/admin/ui";
import { connectDB } from "@/lib/db";
import { img } from "@/lib/site";
import { Destination, Package } from "@/models";

export const metadata: Metadata = { title: "Destinations" };

export default async function AdminDestinations({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const { saved } = await searchParams;
  await connectDB();
  const [dests, counts] = await Promise.all([
    Destination.find().sort({ order: 1, createdAt: 1 }).lean(),
    Package.aggregate([{ $group: { _id: "$destination", n: { $sum: 1 } } }]),
  ]);
  const countFor = (slug: string) => counts.find((c) => c._id === slug)?.n ?? 0;

  return (
    <>
      <PageTitle
        title="Destinations"
        text="Places shown on the home and Destinations pages. Link packages to a destination from the package form."
        action={{ href: "/admin/destinations/new", label: "New destination" }}
      />
      <Saved show={!!saved} text="Destination saved." />
      <Card>
        {dests.length === 0 ? (
          <Empty text="No destinations yet." icon="pin" />
        ) : (
          <ul className="divide-y divide-slate-100">
            {dests.map((d) => {
              const id = String(d._id);
              return (
                <li key={id} className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                  <div className="relative h-16 w-full shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:w-24">
                    <Image src={img(d.image)} alt="" fill sizes="96px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link href={`/admin/destinations/${id}`} className="font-semibold text-ink hover:text-brand-700">{d.name}</Link>
                      <Badge kind={d.published ? "published" : "draft"}>{d.published ? "Live" : "Hidden"}</Badge>
                    </div>
                    <p className="mt-1 text-sm text-slate-500">
                      {d.country} · {d.region} · {countFor(d.slug)} package{countFor(d.slug) === 1 ? "" : "s"} · order {d.order}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/admin/destinations/${id}`} className="rounded-lg bg-brand-50 px-3 py-1.5 text-sm font-semibold text-brand-700 hover:bg-brand-100">Edit</Link>
                    <ActionButton
                      action={deleteDestination}
                      id={id}
                      confirm={`Delete "${d.name}"? Linked packages will be kept but unlinked.`}
                      className="rounded-lg px-3 py-1.5 text-sm font-semibold text-rose-600 hover:bg-rose-50"
                    >
                      Delete
                    </ActionButton>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </>
  );
}

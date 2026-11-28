import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PackageForm from "@/components/admin/PackageForm";
import { PageTitle } from "@/components/admin/parts";
import { connectDB } from "@/lib/db";
import { toPackage } from "@/lib/queries";
import { Destination, Package } from "@/models";

export const metadata: Metadata = { title: "Edit package" };

export default async function EditPackage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[a-f0-9]{24}$/.test(id)) notFound();
  await connectDB();
  const [doc, dests] = await Promise.all([Package.findById(id).lean(), Destination.find().sort({ order: 1 }).lean()]);
  if (!doc) notFound();
  const p = toPackage(doc);
  return (
    <>
      <PageTitle title="Edit package" text={p.title} />
      <PackageForm p={p} destinations={dests.map((d) => ({ slug: d.slug, name: d.name }))} />
    </>
  );
}

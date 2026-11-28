import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageTitle } from "@/components/admin/parts";
import { DestinationForm } from "@/components/admin/SimpleForms";
import { connectDB } from "@/lib/db";
import { Destination } from "@/models";

export const metadata: Metadata = { title: "Edit destination" };

export default async function EditDestination({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[a-f0-9]{24}$/.test(id)) notFound();
  await connectDB();
  const d = await Destination.findById(id).lean();
  if (!d) notFound();
  return (
    <>
      <PageTitle title="Edit destination" text={d.name} />
      <DestinationForm
        d={{ id, name: d.name, slug: d.slug, country: d.country, region: d.region ?? "Other", image: d.image, order: d.order ?? 0, published: d.published !== false }}
      />
    </>
  );
}

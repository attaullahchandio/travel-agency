import type { Metadata } from "next";
import PackageForm from "@/components/admin/PackageForm";
import { PageTitle } from "@/components/admin/parts";
import { connectDB } from "@/lib/db";
import { Destination } from "@/models";

export const metadata: Metadata = { title: "New package" };

export default async function NewPackage() {
  await connectDB();
  const destinations = (await Destination.find().sort({ order: 1 }).lean()).map((d) => ({ slug: d.slug, name: d.name }));
  return (
    <>
      <PageTitle title="New package" />
      <PackageForm destinations={destinations} />
    </>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageTitle } from "@/components/admin/parts";
import { TestimonialForm } from "@/components/admin/SimpleForms";
import { connectDB } from "@/lib/db";
import { toTestimonial } from "@/lib/queries";
import { Testimonial } from "@/models";

export const metadata: Metadata = { title: "Edit testimonial" };

export default async function EditTestimonial({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[a-f0-9]{24}$/.test(id)) notFound();
  await connectDB();
  const doc = await Testimonial.findById(id).lean();
  if (!doc) notFound();
  return (
    <>
      <PageTitle title="Edit testimonial" />
      <TestimonialForm t={toTestimonial(doc)} />
    </>
  );
}

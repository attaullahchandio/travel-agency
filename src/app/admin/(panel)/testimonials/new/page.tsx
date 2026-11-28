import type { Metadata } from "next";
import { PageTitle } from "@/components/admin/parts";
import { TestimonialForm } from "@/components/admin/SimpleForms";

export const metadata: Metadata = { title: "Add testimonial" };

export default function NewTestimonial() {
  return (
    <>
      <PageTitle title="Add testimonial" />
      <TestimonialForm />
    </>
  );
}

import type { Metadata } from "next";
import { PageTitle } from "@/components/admin/parts";
import { DestinationForm } from "@/components/admin/SimpleForms";

export const metadata: Metadata = { title: "New destination" };

export default function NewDestination() {
  return (
    <>
      <PageTitle title="New destination" />
      <DestinationForm />
    </>
  );
}

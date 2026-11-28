import type { Metadata } from "next";
import { CtaBanner, DestinationCard, PageHeader, SectionHeading } from "@/components/ui";
import { destinations } from "@/lib/data";

export const metadata: Metadata = {
  title: "Destinations",
  description: "Explore popular travel destinations in Pakistan, Asia, the Middle East and Europe.",
};

const regions = ["Pakistan", "Middle East", "Asia", "Europe"] as const;

export default function DestinationsPage() {
  return (
    <>
      <PageHeader title="Destinations" text="From the mountains of Hunza to the beaches of the Maldives." image="1488646953014-85cb44e25828" />
      <div className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 lg:px-8">
        {regions.map((r) => {
          const list = destinations.filter((d) => d.region === r);
          if (!list.length) return null;
          return (
            <section key={r}>
              <SectionHeading center={false} eyebrow={`${list.length} destinations`} title={r} />
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((d) => <DestinationCard key={d.slug} d={d} />)}
              </div>
            </section>
          );
        })}
      </div>
      <CtaBanner />
    </>
  );
}

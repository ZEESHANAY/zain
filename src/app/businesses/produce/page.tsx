import type { Metadata } from "next";
import { BusinessUnitTemplate } from "@/components/templates/business-unit-template";
import { businessUnits } from "@/content/businesses";

export const metadata: Metadata = {
  title: "Maple Fresh Produce",
  description: "Maple Fresh Produce, a planned expansion into fruits and vegetables.",
};

export default function ProduceBusinessPage() {
  return <BusinessUnitTemplate unit={businessUnits.find((u) => u.slug === "produce")!} />;
}

import type { Metadata } from "next";
import { BusinessUnitTemplate } from "@/components/templates/business-unit-template";
import { businessUnits } from "@/content/businesses";

export const metadata: Metadata = {
  title: "Maple Fresh Eggs",
  description: "Maple Fresh Eggs, our founding business, live today with export-ready table eggs.",
};

export default function EggsBusinessPage() {
  return <BusinessUnitTemplate unit={businessUnits.find((u) => u.slug === "eggs")!} />;
}

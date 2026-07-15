import type { Metadata } from "next";
import { BusinessUnitTemplate } from "@/components/templates/business-unit-template";
import { businessUnits } from "@/content/businesses";

export const metadata: Metadata = {
  title: "Maple Fresh Grains",
  description: "Maple Fresh Grains, a planned expansion into rice and wheat.",
};

export default function GrainsBusinessPage() {
  return <BusinessUnitTemplate unit={businessUnits.find((u) => u.slug === "grains")!} />;
}

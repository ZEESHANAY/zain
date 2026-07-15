import type { Metadata } from "next";
import { BusinessUnitTemplate } from "@/components/templates/business-unit-template";
import { businessUnits } from "@/content/businesses";

export const metadata: Metadata = {
  title: "Maple Fresh Dairy",
  description: "Maple Fresh Dairy, in development, bringing milk and ghee to GCC buyers.",
};

export default function DairyBusinessPage() {
  return <BusinessUnitTemplate unit={businessUnits.find((u) => u.slug === "dairy")!} />;
}

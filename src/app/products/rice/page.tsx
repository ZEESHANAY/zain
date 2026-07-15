import type { Metadata } from "next";
import { ProductPageTemplate } from "@/components/templates/product-page-template";
import { getProductBySlug } from "@/content/products";

export const metadata: Metadata = {
  title: "Rice",
  description: "Rice, a planned category from Maple Fresh Grains.",
};

export default function RicePage() {
  return <ProductPageTemplate product={getProductBySlug("rice")!} />;
}

import type { Metadata } from "next";
import { ProductPageTemplate } from "@/components/templates/product-page-template";
import { getProductBySlug } from "@/content/products";

export const metadata: Metadata = {
  title: "Vegetables",
  description: "Vegetables, a planned category from Maple Fresh Produce.",
};

export default function VegetablesPage() {
  return <ProductPageTemplate product={getProductBySlug("vegetables")!} />;
}

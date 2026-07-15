import type { Metadata } from "next";
import { ProductPageTemplate } from "@/components/templates/product-page-template";
import { getProductBySlug } from "@/content/products";

export const metadata: Metadata = {
  title: "Table Eggs",
  description: "Graded, export-ready table eggs from Maple Fresh Foods.",
};

export default function TableEggsPage() {
  return <ProductPageTemplate product={getProductBySlug("table-eggs")!} />;
}

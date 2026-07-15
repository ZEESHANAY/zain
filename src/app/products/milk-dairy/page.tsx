import type { Metadata } from "next";
import { ProductPageTemplate } from "@/components/templates/product-page-template";
import { getProductBySlug } from "@/content/products";

export const metadata: Metadata = {
  title: "Milk & Dairy",
  description: "Milk and ghee from Maple Fresh Dairy.",
};

export default function MilkDairyPage() {
  return <ProductPageTemplate product={getProductBySlug("milk-dairy")!} />;
}

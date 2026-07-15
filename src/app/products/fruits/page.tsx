import type { Metadata } from "next";
import { ProductPageTemplate } from "@/components/templates/product-page-template";
import { getProductBySlug } from "@/content/products";

export const metadata: Metadata = {
  title: "Fruits",
  description: "Fruits, a planned category from Maple Fresh Produce.",
};

export default function FruitsPage() {
  return <ProductPageTemplate product={getProductBySlug("fruits")!} />;
}

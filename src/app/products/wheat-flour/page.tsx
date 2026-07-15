import type { Metadata } from "next";
import { ProductPageTemplate } from "@/components/templates/product-page-template";
import { getProductBySlug } from "@/content/products";

export const metadata: Metadata = {
  title: "Wheat & Flour",
  description: "Wheat and flour, a planned category from Maple Fresh Grains.",
};

export default function WheatFlourPage() {
  return <ProductPageTemplate product={getProductBySlug("wheat-flour")!} />;
}

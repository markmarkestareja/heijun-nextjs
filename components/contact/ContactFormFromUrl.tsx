"use client";

import { useSearchParams } from "next/navigation";
import ContactForm from "./ContactForm";
import {
  CONTACT_CATEGORIES,
  type ContactProductsByCategory,
} from "@/app/contact/contact-options";

/**
 * Preselects the category and product from the URL, e.g. the
 * "Inquire about this product" button links to
 * /contact?category=hotel-amenities&product=nature-bath-soap.
 */
export default function ContactFormFromUrl({
  products,
}: {
  products: ContactProductsByCategory;
}) {
  const searchParams = useSearchParams();
  const categorySlug = searchParams.get("category");
  const productSlug = searchParams.get("product");

  const category = CONTACT_CATEGORIES.find((c) => c.slug === categorySlug)?.label;
  const product =
    category && products[category]?.some((p) => p.value === productSlug)
      ? (productSlug ?? undefined)
      : undefined;

  return (
    <ContactForm
      key={`${category ?? ""}/${product ?? ""}`}
      products={products}
      prefill={{ category, product }}
    />
  );
}

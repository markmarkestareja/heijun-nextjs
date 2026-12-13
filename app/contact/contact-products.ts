import { productsByCategory } from "@/data/Products";
import {
  CONTACT_CATEGORIES,
  type ContactProductsByCategory,
} from "@/app/contact/contact-options";

/** Only the names and slugs the contact form needs, so product details stay out of the client bundle. */
export function getContactProducts(): ContactProductsByCategory {
  const result: ContactProductsByCategory = {};
  for (const { label, slug } of CONTACT_CATEGORIES) {
    result[label] = slug
      ? productsByCategory[slug].map((p) => ({
          value: p.productLink,
          label: p.productName,
        }))
        .sort((a, b) =>
          a.label.localeCompare(b.label, "en", { sensitivity: "base", numeric: true }),
        )
      : [];
  }
  return result;
}

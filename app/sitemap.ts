import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { productsByCategory } from "@/data/Products";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: SITE_URL, priority: 1 },
    { url: `${SITE_URL}/about`, priority: 0.8 },
    { url: `${SITE_URL}/contact`, priority: 0.8 },
    { url: `${SITE_URL}/faq`, priority: 0.7 },
  ];

  for (const [category, products] of Object.entries(productsByCategory)) {
    pages.push({ url: `${SITE_URL}/product/${category}`, priority: 0.8 });
    for (const product of products) {
      pages.push({
        url: `${SITE_URL}/product/${category}/${product.productLink}`,
        priority: 0.6,
      });
    }
  }

  return pages;
}

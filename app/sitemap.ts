import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { productsByCategory } from "@/data/Products";

export default function sitemap(): MetadataRoute.Sitemap {
  // The pages are built from the files in this repo, so they change only when
  // the site is rebuilt: the build time is each page's last change.
  const lastModified = new Date();

  const pages: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified, priority: 1 },
    { url: `${SITE_URL}/about`, lastModified, priority: 0.8 },
    { url: `${SITE_URL}/contact`, lastModified, priority: 0.8 },
    { url: `${SITE_URL}/terms`, lastModified, priority: 0.3 },
  ];

  for (const [category, products] of Object.entries(productsByCategory)) {
    pages.push({ url: `${SITE_URL}/product/${category}`, lastModified, priority: 0.8 });
    for (const product of products) {
      pages.push({
        url: `${SITE_URL}/product/${category}/${product.productLink}`,
        lastModified,
        priority: 0.6,
      });
    }
  }

  return pages;
}

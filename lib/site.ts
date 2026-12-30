import type { Metadata } from "next";

export const SITE_URL = "https://heijunhotelsup.com";
export const SITE_NAME = "Heijun Hotel Supply & General Merchandise";
/** Short brand name used at the end of page titles, e.g. "Bath Towel | Heijun Hotel Supply". */
export const SITE_SHORT_NAME = "Heijun Hotel Supply";
/** Homepage title, kept to about 60 characters so Google shows it whole. */
export const HOME_TITLE = "Hotel & Restaurant Supplies Philippines | Heijun Hotel Supply";
export const SITE_DESCRIPTION =
  "Heijun Hotel Supply & General Merchandise provides premium, affordable hotel linens, towels, pillows, and amenities to hotels and resorts in the Philippines.";
/** Homepage description for search results. */
export const HOME_DESCRIPTION =
  "Wholesale hotel and restaurant supplies in the Philippines: linens, towels, amenities, tableware and housekeeping equipment. Request a quote from Heijun.";
export const SITE_SHORT_DESCRIPTION =
  "Premium and affordable hotel linens, towels, pillows, and amenities for the hospitality industry in the Philippines.";
export const GA_MEASUREMENT_ID = "G-PPM5SLZK0C";

export const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/HeijunHotelSupply/",
  instagram: "https://www.instagram.com/heijunhotelsupply.ph/",
  linkedin:
    "https://www.linkedin.com/company/heijun-hotel-supply-and-gen-merchandise",
};

const SHARE_IMAGE = "/images/logo/heijun-emblem.webp";

/** Full metadata for one page; Next.js replaces nested objects like openGraph, so set them all here. */
export function pageMetadata({
  title,
  description,
  path,
  image = SHARE_IMAGE,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: SITE_NAME,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

import fs from "node:fs";
import path from "node:path";
import type { Product, ProductCategory } from "@/types/product";
import { BRANCHES, type Branch } from "@/lib/business";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, SOCIAL_LINKS } from "@/lib/site";
import { productCategoryInfo } from "@/data/Products";

/** JSON-LD builders. Each returns a plain object for <JsonLd data={...} />. */

const ORG_ID = `${SITE_URL}/#organization`;
const LOGO_URL = `${SITE_URL}/images/logo/heijun-emblem.webp`;

const absolute = (urlPath: string) =>
  urlPath.startsWith("http") ? urlPath : `${SITE_URL}${urlPath}`;

// The Angeles City branch is listed first on the site, so it stands in as the
// company's main address and phone number.
const MAIN_BRANCH = BRANCHES[0];

const postalAddress = (branch: Branch) => ({
  "@type": "PostalAddress",
  streetAddress: branch.streetAddress,
  addressLocality: branch.addressLocality,
  addressRegion: branch.addressRegion,
  ...(branch.postalCode && { postalCode: branch.postalCode }),
  addressCountry: "PH",
});

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    alternateName: ["Heijun Hotel Supplies", "Heijun Hotel Supply", "Heijun"],
    url: SITE_URL,
    logo: LOGO_URL,
    description: SITE_DESCRIPTION,
    sameAs: Object.values(SOCIAL_LINKS),
    telephone: MAIN_BRANCH.phones[0]?.tel,
    email: MAIN_BRANCH.emails[0],
    address: postalAddress(MAIN_BRANCH),
    contactPoint: BRANCHES.flatMap((branch) =>
      branch.phones.map((phone) => ({
        "@type": "ContactPoint",
        contactType: "sales",
        name: `${branch.name} branch (${phone.label.toLowerCase()})`,
        telephone: phone.tel,
        email: branch.emails[0],
        areaServed: "PH",
        availableLanguage: ["English", "Filipino"],
      })),
    ),
    areaServed: { "@type": "Country", name: "Philippines" },
    location: BRANCHES.map((branch) => ({ "@id": branchId(branch) })),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    inLanguage: "en-PH",
    publisher: { "@id": ORG_ID },
  };
}

/** The product categories as a list, for the homepage. */
export function productCategoriesSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Hotel supply product categories",
    itemListElement: Object.entries(productCategoryInfo).map(
      ([slug, info], index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CollectionPage",
          "@id": `${SITE_URL}/product/${slug}`,
          url: `${SITE_URL}/product/${slug}`,
          name: info.title,
          description: info.description,
        },
      }),
    ),
  };
}

const branchId = (branch: Branch) => `${SITE_URL}/#store-${branch.slug}`;

export function localBusinessSchema(branch: Branch) {
  return {
    "@context": "https://schema.org",
    "@type": "WholesaleStore",
    "@id": branchId(branch),
    name: branch.fullName,
    url: `${SITE_URL}/contact`,
    image: LOGO_URL,
    logo: LOGO_URL,
    parentOrganization: { "@id": ORG_ID },
    address: postalAddress(branch),
    telephone: branch.phones[0]?.tel,
    email: branch.emails[0],
    ...(branch.geo && {
      geo: {
        "@type": "GeoCoordinates",
        latitude: branch.geo.latitude,
        longitude: branch.geo.longitude,
      },
    }),
    // Left out until the client confirms the hours.
    ...(branch.openingHours && { openingHours: branch.openingHours }),
    hasMap: branch.mapLinkUrl,
    areaServed: branch.areasServed.map((name) => ({ "@type": "Place", name })),
    sameAs: Object.values(SOCIAL_LINKS),
  };
}

/** Only list a product image that exists, so search engines don't get 404s. */
function productImageUrl(category: ProductCategory, product: Product) {
  const relative = `/images/product/${category}/${product.productImage}.webp`;
  const onDisk = path.join(process.cwd(), "public", relative);
  return fs.existsSync(onDisk) ? absolute(relative) : undefined;
}

/**
 * Not used for now: Google rejects Product markup that has no price, rating or
 * reviews, and prices are not published. Add it back to the product page's
 * JsonLd once the client publishes prices (as an `offers` field).
 */
export function productSchema(category: ProductCategory, product: Product) {
  const image = productImageUrl(category, product);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.productName,
    description: product.productDescription ?? product.metaDescription,
    ...(image && { image }),
    url: `${SITE_URL}/product/${category}/${product.productLink}`,
    category: productCategoryInfo[category].title,
    brand: { "@type": "Brand", name: "Heijun" },
    // No offers: prices are not published until the client confirms them.
    additionalProperty: product.productDetails?.map((detail) => ({
      "@type": "PropertyValue",
      name: detail.label,
      value: detail.value,
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

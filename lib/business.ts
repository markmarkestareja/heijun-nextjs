/**
 * Business facts used by the location pages, FAQ, llms.txt and JSON-LD.
 *
 * Anything we have not confirmed with Heijun is CONFIRM (shown on the page as
 * "[CONFIRM WITH CLIENT]") or null (left out of the JSON-LD). Never replace a
 * placeholder with a guess: fill it in only with a fact the client gave us.
 */

export const CONFIRM = "[CONFIRM WITH CLIENT]";

/** Facts for the "About Heijun" block. null shows the placeholder. */
export const COMPANY_FACTS = {
  foundingYear: null as number | null,
  hotelsServed: null as string | null,
  branchCount: 2,
};

export type Branch = {
  slug: "angeles-city" | "boracay";
  /** Short name used in links and headings, e.g. "Angeles City". */
  name: string;
  /** Full branch name for JSON-LD and page titles. */
  fullName: string;
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string | null;
  /** Address as one line, as printed on the site. */
  addressText: string;
  /** Phone numbers in E.164 format, with the label and text shown on the page. */
  phones: { label: string; display: string; tel: string }[];
  emails: string[];
  /** From the Google Maps embed; confirm against the Google Business Profile. */
  geo: { latitude: number; longitude: number } | null;
  /** schema.org openingHours strings, e.g. "Mo-Sa 08:00-17:00". null until confirmed. */
  openingHours: string[] | null;
  mapEmbedUrl: string;
  mapLinkUrl: string;
  areasServed: string[];
  metaTitle: string;
  metaDescription: string;
  /** Unique intro copy for the location page, one paragraph per item. */
  intro: string[];
  /** Who this branch is for, as short points. */
  whoWeServe: string[];
  nearbyNote: string;
};

export const BRANCHES: Branch[] = [
  {
    slug: "angeles-city",
    name: "Angeles City",
    fullName: "Heijun Hotel Supplies & General Merchandise – Angeles City",
    streetAddress:
      "Blk. 7 Lot 1 Malabanias Rd. cor. Josefa St., Josefa Subd., Malabanias",
    addressLocality: "Angeles City",
    addressRegion: "Pampanga",
    postalCode: "2009",
    addressText:
      "Blk. 7 Lot 1 Malabanias Rd. Cor Josefa St. Josefa Subd., Malabanias, Angeles City 2009",
    phones: [
      { label: "Mobile", display: "0917-139-0363", tel: "+639171390363" },
    ],
    emails: [
      "marketing@heijunhotelsupply.com",
      "socmed@heijunhotelsupply.com",
    ],
    geo: { latitude: 15.1623239, longitude: 120.577917 },
    openingHours: null,
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3850.927534510325!2d120.57791697496054!3d15.162323885393294!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3396f3000fcf5f8d%3A0x8eb939621e1bd4fd!2sHeiJun%20Hotel%20Supply%20General%20Merchandise!5e0!3m2!1sen!2sph!4v1787560051170!5m2!1sen!2sph",
    mapLinkUrl:
      "https://www.google.com/maps/search/?api=1&query=HeiJun+Hotel+Supply+General+Merchandise+Angeles+City",
    areasServed: [
      "Angeles City",
      "Clark Freeport Zone",
      "Pampanga",
      "Central Luzon",
    ],
    metaTitle:
      "Hotel Supplies in Angeles City, Pampanga | Heijun Hotel Supplies",
    metaDescription:
      "Heijun's Angeles City branch supplies hotel amenities, linens, towels, guest room, housekeeping and lobby products to hotels and resorts in Angeles, Clark and Central Luzon.",
    intro: [
      "Our Angeles City branch is in Josefa Subdivision, Malabanias, a short drive from the Clark Freeport Zone. It serves hotels, resorts and inns across Pampanga and Central Luzon, and purchasers from Angeles, Clark and nearby towns can call, email or visit to talk to our team about supplying their properties.",
      "From this branch we handle wholesale orders for hotel amenities, bed linens and towels, guest room supplies, housekeeping equipment, lobby products, restaurant supplies and leather accessories. If you are opening a new property or restocking an existing one, send us your list and we will prepare a quote.",
    ],
    whoWeServe: [
      "Hotels and resorts in Angeles City and the Clark Freeport Zone",
      "Inns and smaller hotels across Pampanga",
      "Restaurants and event venues that need table and banquet supplies",
      "New properties preparing for opening day",
    ],
    nearbyNote:
      "Serving hotel buyers in Angeles City, Clark and the rest of Central Luzon.",
  },
  {
    slug: "boracay",
    name: "Boracay",
    fullName: "Heijun Hotel Supplies & General Merchandise – Boracay",
    streetAddress: "Lovell's Compound, Main Road, Balabag",
    addressLocality: "Malay",
    addressRegion: "Aklan",
    postalCode: null,
    addressText:
      "Lovell's Compound, Main Road Balabag, Boracay, Malay, Aklan",
    phones: [
      { label: "Landline", display: "(036) 288 9822", tel: "+63362889822" },
      { label: "Mobile", display: "0917-717-1625", tel: "+639177171625" },
    ],
    emails: [
      "sales@heijunhotelsupply.com",
      "sales@executiveheijunhotelsupply.com",
    ],
    geo: null,
    openingHours: null,
    mapEmbedUrl:
      "https://www.google.com/maps?q=Lovell%27s+Compound,+Main+Road,+Balabag,+Boracay,+Malay,+Aklan&output=embed",
    mapLinkUrl:
      "https://www.google.com/maps/search/?api=1&query=Lovell%27s+Compound+Main+Road+Balabag+Boracay+Malay+Aklan",
    areasServed: ["Boracay Island", "Malay", "Aklan", "Western Visayas"],
    metaTitle:
      "Hotel Supplies in Boracay, Aklan | Heijun Hotel Supplies",
    metaDescription:
      "Heijun's Boracay branch on Main Road, Balabag supplies hotel amenities, linens, towels and guest room products to resorts and hotels on Boracay and across Aklan.",
    intro: [
      "Our Boracay branch is on Main Road in Balabag, on the island itself, close to the resorts and hotels it works with. Resort purchasers can deal with a local team for everyday items like toiletries, towels and bed linens instead of ordering everything from the mainland.",
      "Beach resorts go through linens, towels and guest amenities quickly, so the Boracay team works with properties on regular restocking through high and low season, as well as larger orders for renovations and new openings on the island and on the Aklan mainland.",
    ],
    whoWeServe: [
      "Beach resorts and hotels on Boracay Island",
      "Boutique hotels, inns and guesthouses around the island",
      "Resort restaurants, bars and spas",
      "Hotels and resorts in Malay, Kalibo and the rest of Aklan",
    ],
    nearbyNote:
      "Serving resorts and hotels on Boracay Island, in Malay and across Aklan.",
  },
];

export function getBranch(slug: string): Branch | undefined {
  return BRANCHES.find((branch) => branch.slug === slug);
}

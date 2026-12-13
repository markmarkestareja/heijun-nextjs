/**
 * Business facts used by the FAQ, llms.txt and JSON-LD.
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
  /** Short name used in text, e.g. "Angeles City". */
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
  mapLinkUrl: string;
  areasServed: string[];
  /** One-line summary of the area the branch serves (used in llms.txt). */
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
    mapLinkUrl:
      "https://www.google.com/maps/search/?api=1&query=HeiJun+Hotel+Supply+General+Merchandise+Angeles+City",
    areasServed: [
      "Angeles City",
      "Clark Freeport Zone",
      "Pampanga",
      "Central Luzon",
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
    mapLinkUrl:
      "https://www.google.com/maps/search/?api=1&query=Lovell%27s+Compound+Main+Road+Balabag+Boracay+Malay+Aklan",
    areasServed: ["Boracay Island", "Malay", "Aklan", "Western Visayas"],
    nearbyNote:
      "Serving resorts and hotels on Boracay Island, in Malay and across Aklan.",
  },
];

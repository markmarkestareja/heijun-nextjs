// Shared by the contact form (client) and its server action.

/** Product picker options for one contact category: value is the product's URL slug. */
export type ContactProductOption = { value: string; label: string };

/** Contact category label -> its products. Built on the server from data/Products. */
export type ContactProductsByCategory = Record<string, ContactProductOption[]>;

/** Category and product to preselect, e.g. from /contact?category=hotel-amenities&product=nature-bath-soap. */
export type ContactPrefill = { category?: string; product?: string };

export const CONTACT_CATEGORIES = [
  { label: "Hotel Amenities", slug: "hotel-amenities" },
  { label: "Guest Room Essentials", slug: "guest-room-supplies" },
  { label: "Housekeeping Products", slug: "housekeeping" },
  { label: "Pillow and Linens", slug: "linens-and-towels" },
  { label: "Lobby Products", slug: "lobby-products" },
  { label: "Restaurant Supplies", slug: "restaurant-supplies" },
  { label: "Leather Products", slug: "leather-products" },
  { label: "Electronic Equipment", slug: "electronic-equipment" },
  { label: "Other Products", slug: null },
] as const;

export const CONTACT_BRANCHES = [
  { label: "Angeles City Branch" },
  { label: "Boracay Branch" },
] as const;

/** The reCAPTCHA v3 action name: the form asks for a token with it and the server checks it. */
export const RECAPTCHA_ACTION = "contact";

export type ContactFields = {
  name: string;
  email: string;
  address: string;
  company: string;
  number: string;
  category: string;
  /** Slugs of the ticked products. */
  products: string[];
  branch: string;
  message: string;
};

export type ContactFormState =
  | { status: "idle" }
  | { status: "success"; message: string }
  | { status: "error"; message: string; fields: ContactFields };

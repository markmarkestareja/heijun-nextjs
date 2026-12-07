// Shared by the contact form (client) and its server action.

export const CONTACT_CATEGORIES = [
  { label: "Hotel Amenities" },
  { label: "Guest Room Essentials" },
  { label: "Housekeeping Products" },
  { label: "Pillow and Linens" },
  { label: "Lobby Products" },
  { label: "Restaurant Supplies" },
  { label: "Leather Products" },
  { label: "Electronic Equipment" },
  { label: "Other Products" },
] as const;

export const CONTACT_BRANCHES = [
  { label: "Angeles City Branch" },
  { label: "Boracay Branch" },
] as const;

export type ContactFields = {
  name: string;
  email: string;
  address: string;
  company: string;
  number: string;
  category: string;
  branch: string;
  message: string;
};

export type ContactFormState =
  | { status: "idle" }
  | { status: "success"; message: string }
  | { status: "error"; message: string; fields: ContactFields };

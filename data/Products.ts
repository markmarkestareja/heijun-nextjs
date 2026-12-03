import type { Product, ProductCategory } from "@/types/product";
import { ProductHotelAmenities } from "@/data/ProductHotelAmenities";
import { ProductLinenTowel } from "@/data/ProductLinenTowel";
import { ProductGuestRoomSupplies } from "@/data/ProductGuestRoomSupplies";

export const productsByCategory: Record<ProductCategory, Product[]> = {
  "hotel-amenities": ProductHotelAmenities,
  "linens-and-towels": ProductLinenTowel,
  "guest-room-supplies": ProductGuestRoomSupplies,
};

export const productCategoryInfo: Record<
  ProductCategory,
  { title: string; description: string }
> = {
  "hotel-amenities": {
    title: "Hotel Amenities",
    description:
      "Explore our range of hotel amenities designed to provide comfort and convenience for guests.",
  },
  "linens-and-towels": {
    title: "Linens and Towels",
    description:
      "Discover quality linens and towels designed for comfort, durability, and everyday hospitality use.",
  },
  "guest-room-supplies": {
    title: "Guest Room Supplies",
    description:
      "Browse guest room supplies, leather products, and in-room electronics that give every guest a comfortable and convenient stay.",
  },
};

export function isProductCategory(value: string): value is ProductCategory {
  return value in productsByCategory;
}

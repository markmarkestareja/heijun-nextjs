import type { Product, ProductCategory } from "@/types/product";
import { ProductHotelAmenities } from "@/data/ProductHotelAmenities";
import { ProductLinenTowel } from "@/data/ProductLinenTowel";

export const productsByCategory: Record<ProductCategory, Product[]> = {
  "hotel-amenities": ProductHotelAmenities,
  "linens-and-towels": ProductLinenTowel,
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
};

export function isProductCategory(value: string): value is ProductCategory {
  return value in productsByCategory;
}

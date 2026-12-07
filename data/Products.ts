import type { Product, ProductCategory } from "@/types/product";
import { ProductHotelAmenities } from "@/data/ProductHotelAmenities";
import { ProductLinenTowel } from "@/data/ProductLinenTowel";
import { ProductGuestRoomSupplies } from "@/data/ProductGuestRoomSupplies";
import { ProductHousekeeping } from "@/data/ProductHousekeeping";
import { ProductLobby } from "@/data/ProductLobby";
import { ProductRestaurant } from "@/data/ProductRestaurant";
import { ProductLeather } from "@/data/ProductLeather";
import { ProductElectronic } from "@/data/ProductElectronic";

export const productsByCategory: Record<ProductCategory, Product[]> = {
  "hotel-amenities": ProductHotelAmenities,
  "linens-and-towels": ProductLinenTowel,
  "guest-room-supplies": ProductGuestRoomSupplies,
  housekeeping: ProductHousekeeping,
  "lobby-products": ProductLobby,
  "restaurant-supplies": ProductRestaurant,
  "leather-products": ProductLeather,
  "electronic-equipment": ProductElectronic,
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
      "Browse guest room supplies, from shoe horns and hangers to luggage racks and extra beds, that give every guest a comfortable and convenient stay.",
  },
  housekeeping: {
    title: "Housekeeping Products",
    description:
      "Equip your housekeeping team with trolleys, carts, caddies, and cleaning essentials that keep every room and public area spotless.",
  },
  "lobby-products": {
    title: "Lobby Products",
    description:
      "Make a welcoming first impression with luggage trolleys, bellman's carts, stanchions, and stands that keep your lobby elegant and organized.",
  },
  "restaurant-supplies": {
    title: "Restaurant Supplies",
    description:
      "Set the table with glassware, porcelain, flatware, banquet furniture, and service carts for restaurants, banquets, and room service.",
  },
  "leather-products": {
    title: "Leather Products",
    description:
      "Coordinated leather compendiums, tissue holders, bill holders, and desk accessories that give guest rooms and dining tables a refined, polished look.",
  },
  "electronic-equipment": {
    title: "Electronic Equipment",
    description:
      "In-room safes, electric kettles, alarm clocks, hair dryers, body scales, and telephones that keep guest rooms comfortable and secure.",
  },
};

export function isProductCategory(value: string): value is ProductCategory {
  return value in productsByCategory;
}



// export interface ProductDetails {
//     label: string;
//     value: string;
// }

export interface Product {
    id: number;
    productName: string;
    /** Shorter name for product cards; the full productName stays on the product page. */
    cardName?: string;
    /** Optional one-line spec under the card name, e.g. "20ml". Hidden when empty. */
    spec?: string;
    /** Optional short label in the card's top-left corner, e.g. "New". */
    badge?: string;
    productDescription?: string;
    productImage: string;
    productImageAlt: string;
    productLink: string;

    productDetails?: {
        label: string;
        value: string;
    }[];

    bedSize?: {
        name: string;
        dimensions: string;
    }[];

    metaTitle?: string;
    metaDescription?: string;
}

export type ProductCategory =
    | "hotel-amenities"
    | "linens-and-towels"
    | "guest-room-supplies"
    | "housekeeping"
    | "lobby-products"
    | "restaurant-supplies"
    | "leather-products"
    | "electronic-equipment";


// export interface ProductDetails {
//     label: string;
//     value: string;
// }

export interface Product {
    id: number;
    productName: string;
    /** Shorter name for product cards; the full productName stays on the product page. */
    cardName?: string;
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
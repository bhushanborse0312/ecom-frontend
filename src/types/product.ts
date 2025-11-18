export interface ProductVariant {
    name: string;
    color: string;
    size?: string;
    sku?: string;
    image?: string;
}

export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    originalPrice?: number;
    image: string;
    hoverImage?: string;
    gallery?: string[];
    category: string;
    subcategory?: string;
    tags?: string[];
    rating?: number;
    reviews?: number;
    inStock: boolean;
    featuredIndex?: number;
    isNew?: boolean;
    isBestseller?: boolean;
    dateAdded: string;
    sold: number;
    variants?: ProductVariant[];
    material?: string;
    care?: string[];
    features?: string[];
    dimensions?: {
        width?: number;
        height?: number;
        depth?: number;
        weight?: number;
    };
    shippingInfo?: {
        freeShipping?: boolean;
        estimatedDelivery?: string;
    };
}

export type ProductStatus = "active" | "draft";

export interface product {
    id: number;
    sku: string;
    name: string;
    description: string;
    price: number;
    stock: number;
    status: ProductStatus;
    category_id: number;
    merchant_name: string;
    created_at: string;
}

export type CreateProductInput = Omit<product, 'id' | 'created_at'>;


export interface UpdateProductInput {
    name?: string
    description?: string
    price?: number
    stock?: number
    status?: ProductStatus
    category_id?: number
    merchant_name?: string
}
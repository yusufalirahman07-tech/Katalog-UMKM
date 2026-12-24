// src/components/ProductList.tsx
import type { product, UpdateProductInput } from "../types/product";
import ProductCard from "./ProductCard";

interface ProductListProps {
    products: product[];
    onDelete: (id: number) => Promise<void>;
    onSave: (id: number, input: UpdateProductInput) => Promise<void>;
}

export default function ProductList({
    products,
    onDelete,
    onSave,
}: ProductListProps) {
    if (products.length === 0) {
        return <p className="empty-message">Belum ada data produk</p>;
    }

    return (
        <div className="product-list">
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    onDelete={onDelete}
                    onSave={onSave}
                />
            ))}
        </div>
    );
}
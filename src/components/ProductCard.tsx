// src/components/ProductCard.tsx
import { useState } from "react";
import { Link } from "react-router-dom";
import type { product, UpdateProductInput } from "../types/product";
import { formatRupiah } from "../utils/format";
import ProductEditForm from "./ProductEditForm";

interface ProductCardProps {
    product: product;
    onDelete: (id: number) => Promise<void>;
    onSave: (id: number, input: UpdateProductInput) => Promise<void>;
}

export default function ProductCard({
    product,
    onDelete,
    onSave,
}: ProductCardProps) {
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const isOutOfStock = product.stock === 0;

    async function handleDeleteClick() {
        const isConfirmed = window.confirm(
            `Apakah Anda yakin ingin menghapus "${product.name}"?`,
        );

        if (isConfirmed) {
            await onDelete(product.id);
        }
    }

    if (isEditing) {
        return (
            <article className="product-card">
                <h3>{product.name}</h3>
                <ProductEditForm
                    product={product}
                    onCancel={() => setIsEditing(false)}
                    onSave={async (input) => {
                        await onSave(product.id, input);
                        setIsEditing(false);
                    }}
                />
            </article>
        );
    }

    return (
        <article className="product-card">
            <div className="product-card-header">
                <h3>
                    <Link to={`/products/${product.id}`}>{product.name}</Link>
                </h3>
                {product.status === "draft" && <span className="badge">Draft</span>}
            </div>

            <p className="product-description">{product.description}</p>

            <p className="product-price">{formatRupiah(product.price)}</p>

            <p className={isOutOfStock ? "stock-warning" : ""}>
                {isOutOfStock ? "Stok habis" : `Stok: ${product.stock}`}
            </p>

            <footer className="product-footer">
                <span>UMKM: {product.merchant_name}</span>
                <span className="product-sku">{product.sku}</span>
            </footer>

            <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
                <button type="button" onClick={() => setIsEditing(true)}>
                    Edit
                </button>
                <button type="button" onClick={handleDeleteClick}>
                    Hapus
                </button>
            </div>
        </article>
    );
}
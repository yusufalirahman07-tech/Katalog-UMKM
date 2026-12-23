// src/components/ProductEditForm.tsx
import { useState, type FormEvent } from "react";
import type { product, UpdateProductInput } from "../types/product";

interface ProductEditFormProps {
    product: product;
    onSave: (input: UpdateProductInput) => Promise<void>;
    onCancel: () => void;
}

export default function ProductEditForm({
    product,
    onSave,
    onCancel,
}: ProductEditFormProps) {
    const [price, setPrice] = useState<string>(String(product.price));
    const [stock, setStock] = useState<string>(String(product.stock));
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setIsSubmitting(true);
        setErrorMessage(null);

        try {
            await onSave({
                price: Number(price),
                stock: Number(stock),
            });
        } catch (error) {
            setErrorMessage(
                error instanceof Error ? error.message : "Gagal menyimpan perubahan",
            );
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <form className="product-edit-form" onSubmit={handleSubmit}>
            <h4>Edit Harga & Stok</h4>

            <div>
                <label>
                    Harga (Rp):
                    <input
                        type="number"
                        min="0"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        required
                    />
                </label>
            </div>

            <div>
                <label>
                    Stok:
                    <input
                        type="number"
                        min="0"
                        value={stock}
                        onChange={(e) => setStock(e.target.value)}
                        required
                    />
                </label>
            </div>

            {errorMessage && (
                <p role="alert" style={{ color: "red" }}>
                    {errorMessage}
                </p>
            )}

            <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Menyimpan..." : "Simpan"}
                </button>
                <button type="button" onClick={onCancel} disabled={isSubmitting}>
                    Batal
                </button>
            </div>
        </form>
    );
}
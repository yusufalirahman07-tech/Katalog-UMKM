// src/components/ProductCard.tsx
import { merchants } from '../data/merchant'
import type { product } from '../types/product'

interface ProductCardProps {
    product: product
}

function ProductCard({ product }: ProductCardProps) {
    // TODO 1: Tentukan apakah produk kehabisan stok (true jika stock === 0)
    const isOutOfStock = product.stock === 0

    return (
        <article className="product-card">
            <h3>{product.name}</h3>

            {/* Tampilkan badge draft HANYA jika status produk bernilai 'draft' */}
            {product.status === 'draft' && <span className="badge">Draft</span>}

            <p>{product.description}</p>

            <p>
                <strong>Rp {product.price.toLocaleString('id-ID')}</strong>
            </p>

            {/* TODO 2: Gunakan ternary operator: jika isOutOfStock bernilai true,
          tampilkan teks 'Stok habis', selain itu tampilkan `Stok: ${product.stock}` */}
            <p>{isOutOfStock ? 'Stok habis' : `Stok: ${product.stock}`}</p>

            <p>
                <small>UMKM: {product.merchant_name}</small>
            </p>

            <p className="product-sku">
                <small>Kode SKU: {merchant.sku}</small>
            </p>
        </article>
    )
}

export default ProductCard


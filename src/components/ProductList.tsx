import type { product } from "../types/product";
import ProductCard from "./ProductCard";

function ProductList({ products }: { products: product[] }) {
    return (
        <div className="product-list">
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    );
}
export default ProductList;
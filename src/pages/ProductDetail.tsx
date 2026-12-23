import { useParams } from "react-router-dom";

export default function ProductDetail() {
    const { productId } = useParams();
    return (
        <>
            <h2>Detail Produk</h2>
            <p> ID: {productId} </p>

        </>
    );
}


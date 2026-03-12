// components/product/ProductInfo.tsx
import { Product } from "@/modals/Product";
import Image from "next/image";
import Quantity from "./quantity";
import './ProductDetail.scss' 

export default function ProductInfo({ product }: { product: Product }) {
    const discountedPrice = (
        product.price *
        (1 - product.discountRate / 100)
    ).toFixed(2);

    return (
        <div className="product-info">
            {/* ✅ Structure en 2 colonnes : image à gauche, infos à droite */}
            <div className="product-info__grid">
                {/* Colonne gauche - Image */}
                <div className="product-info__image-col">
                    <div className="product-info__image-container">
                        <Image
                            src={`/images/products/${product.categoryName}/${product.imageName}`}
                            alt={product.name}
                            width={200}
                            height={200}
                            className="product-info__image"
                            priority={true}
                        />
                    </div>
                </div>

                {/* Colonne droite - Informations */}
                <div className="product-info__details-col">
                    <h1 className="product-info__title">{product.name}</h1>

                    <div className="product-info__reviews">
                        {"★".repeat(product.review || 0)}
                        {"☆".repeat(5 - (product.review || 0))}
                    </div>

                    <div className="product-info__prices">
                        <span className="product-info__discounted-price">
                            {discountedPrice} $
                        </span>

                        {product.discountRate > 0 && (
                            <span className="product-info__original-price">
                                {product.price} $
                            </span>
                        )}
                    </div>

                    <p className="product-info__description">
                        {product.description}
                    </p>

                    <Quantity productId={product.id.toString()} />
                </div>
            </div>
        </div>
    );
}

import type { Product } from "@/modals/Product";
import "./ProductCard.scss";
import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "./addToCartButton"; 

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const discountedPrice = (product.price * (1 - product.discountRate / 100)).toFixed(2);

  return (
    <div className="product-card">
      {product.discountRate > 0 && (
        <span className="discount-badge">
          -{product.discountRate}%
        </span>
      )}

      <Link href={`/product/${product.id}`} className="product-link">
        <div className="product-image">
          <Image
            src={`/images/products/${product.categoryName}/${product.imageName}`}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 200px, 300px"
            style={{ objectFit: 'contain' }}
          />
        </div>

        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>

          <div className="product-reviews">
            {"★".repeat(product.review)}
            {"☆".repeat(5 - product.review)}
          </div>

          <div className="product-prices">
            <span className="discounted-price">
              {discountedPrice} $
            </span>
            {product.discountRate > 0 && (
              <span className="original-price">
                {product.price} $
              </span>
            )}
          </div>
        </div>
      </Link>

      {/* ✅ CSR - Bouton Add to Cart séparé */}
      <AddToCartButton product={product} />
    </div>
  );
}

export default ProductCard;
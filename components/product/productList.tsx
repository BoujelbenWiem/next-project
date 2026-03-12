// components/product/ProductList.tsx
// ✅ PAS de 'use client' - Server Component

import ProductCard from "./productCard";
import "./ProductDetail.scss";
import type { Product } from "@/modals/Product";
import ProductListPreview from "./productListPreview";

interface ProductListProps {
  products: Product[];
  maxDisplay?: number;
  title?: string;
  previewMode?: boolean;
}

const ProductList: React.FC<ProductListProps> = ({ 
  products, 
  maxDisplay = 4, 
  title = "", 
  previewMode = false 
}) => {
  // ✅ La logique de "View All" doit être gérée côté client
  // On passe les données au composant client si nécessaire
  
  return (
    <section className="product-list">
      {title && <h2 className="product-list-title">{title}</h2>}
      
      {previewMode ? (
        // ✅ Version preview avec bouton "View All" (Client Component)
        <ProductListPreview 
          products={products}
          maxDisplay={maxDisplay}
          
        />
      ) : (
        // ✅ Version complète (SSR)
        <div className="product-grid-wrapper">
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default ProductList;
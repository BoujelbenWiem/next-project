
'use client' 

import { useState } from "react";
import ProductCard from "./productCard";
import type { Product } from "@/modals/Product";
import "./ProductListPreview.scss";
interface ProductListPreviewProps {
  products: Product[];
  maxDisplay: number;
  
}

export default function ProductListPreview({ 
  products, 
  maxDisplay
}: ProductListPreviewProps) {
  const [showAll, setShowAll] = useState(false);
  
  const displayedProducts = showAll 
    ? products 
    : products.slice(0, maxDisplay);

  return (
    <>
      {products.length > maxDisplay && (
        <button
          className="view-toggle"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? "View Less" : "View All"}
        </button>
      )}
      
      <div className="product-grid-wrapper">
        <div className="product-grid">
          {displayedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </div>
    </>
  );
}
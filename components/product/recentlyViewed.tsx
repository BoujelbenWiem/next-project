'use client';
import Cookies from "js-cookie";
import { useState, useEffect } from "react";
import ProductList from "./productList";
import type { Product } from "@/modals/Product";

function loadFromCookies(): Product[] {
    const cookie = Cookies.get("recentlyViewed");
    if (cookie) {
        try {
            return JSON.parse(cookie) as Product[];
        } catch {
            return [];
        }
    }
    return [];
}

function buildUpdatedList(existing: Product[], currentProduct: Product): Product[] {
    const filtered = existing.filter(p => p.id !== currentProduct.id);
    return [currentProduct, ...filtered].slice(0, 10);
}

export default function RecentlyViewed({ currentProduct }: { currentProduct?: Product }) {

    const [recentlyViewedProducts, setRecentlyViewedProducts] = useState<Product[]>([]);

    useEffect(() => {
        async function updateRecentlyViewed() {
        const existing = loadFromCookies();
        if (!currentProduct) {
            setRecentlyViewedProducts(existing);
            return;
        }
        const updated = buildUpdatedList(existing, currentProduct);
        setRecentlyViewedProducts(updated);
        Cookies.set("recentlyViewed", JSON.stringify(updated), { expires: 7 });
        }
        updateRecentlyViewed();
    }, [currentProduct]);

 
  if (recentlyViewedProducts.length === 0) {
    return null;
  }

  return (
    <ProductList
      title="Recently Viewed"
      products={recentlyViewedProducts}
      previewMode={true}
    />
  );
}
// app/(shop)/product/[id]/page.tsx
import type { Product } from "@/modals/Product";
import { getProductById } from "@/services/products.service";
import BreadCrumb from "@/components/product/breadCrumb";
import RecentlyViewed from "@/components/product/recentlyViewed";
import ProductInfo from "@/components/product/productInfo";
import OtherBrands from "@/components/product/otherBrands";
import './ProductDetails.scss'; // ✅ Import du style global

async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const product: Product = await getProductById(id);

    return (
        <div className="product-details-page">
            <BreadCrumb product={product} />
            
            <div className="product-main">
                <ProductInfo product={product} />
            </div>

            <RecentlyViewed currentProduct={product} />
            <OtherBrands product={product} />
        </div>
    );
}

export default ProductPage;
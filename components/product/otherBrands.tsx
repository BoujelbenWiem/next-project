import type { Category } from "@/modals/Category"
import type { Product } from "@/modals/Product"
import { getCategories } from "@/services/categories.service"
import Link from "next/link"
import './ProductDetail.scss' 

export default async function OtherBrands({ product }: { product: Product }) {
    const categories: Category[] = await getCategories();
    
    return (
        <div className="other-brands-section">
            <h2>Other Brands</h2>

            <div className="other-brands">
                {categories
                    ?.filter((c) => c.id !== product.categoryId)
                    .slice(0, 4)
                    .map((category) => (
                        <Link
                            key={category.id}
                            className="brand-card"
                            href={`/shop/${category.id}`}
                        >
                            {category.name}
                        </Link>
                    ))}
            </div>
        </div>
    );
}
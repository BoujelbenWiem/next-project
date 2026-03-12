import type { Product } from '@/modals/Product'
import Link from 'next/link'
import './ProductDetail.scss'
export default function BreadCrumb({ product }: { product: Product }) {
    return (
        <div className="breadcrumb">
            <Link href="/">Home</Link> <span className="separator">/</span> <Link href={`/shop/${product.categoryId}`}>{product.categoryName}</Link> <span className="separator">/</span> <span className="current">{product.name}</span>
        </div>
    );
}
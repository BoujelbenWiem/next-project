'use client';
import ProductList from './productList';
import type { Product } from '@/modals/Product';
import { getTopSellers } from '@/services/products.service';
import {useEffect ,useState} from 'react'

export default function TopSeller() {
    const [topSellers, setTopSellers] = useState<Product[]>([]);

    useEffect(() => {
            async function fetchTopSellers() {
                try {   
                    const data = await getTopSellers();
                    setTopSellers(data);
                } catch (error) {
                    console.error('Error fetching top sellers:', error);
                }
            }
            fetchTopSellers();
    }, []);
    
return (
    <ProductList
        title="Top Sellers"
        products={topSellers}
        previewMode={true}
    />
);

}
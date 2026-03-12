import ProductList from "./productList";
import type { Product } from "@/modals/Product";
import { getNewProducts } from "@/services/products.service";

export default async function TopNew() {

    const newProducts: Product[] = await getNewProducts();

    return (
        <ProductList
            title="New Arrivals"
            products={newProducts}
            previewMode={true}
        />
    );
}

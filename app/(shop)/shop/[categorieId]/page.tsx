import type { Category } from "@/modals/Category";
import CategoryHeader from "@/components/shop/categoryHeader";
import { getCategoryById } from "@/services/categories.service";
import { getProducts } from "@/services/products.service";
import ProductList from "@/components/product/productList";
import type { Product } from "@/modals/Product";
import Pagination from "@/components/shop/pagination";
import './Shop.scss';

async function ShopCategoryPage({ 
  params, 
  searchParams 
}: { 
  params: Promise<{ categorieId: string }>,  
  searchParams: Promise<{ page?: string }>   
}) {
  
  const { categorieId: categoryId } = await params;
  const { page: pageStr } = await searchParams;

  console.log('🔵 Category ID from URL:', categoryId);

  const page = Number(pageStr) || 1;
  const limit = 8;

  const [category, result]: [Category, { data: Product[]; total: number }] = await Promise.all([
    getCategoryById(categoryId),
    getProducts({ 
      categoryId,       
      _page: page, 
      _limit: limit 
    })  
  ]);
  console.log(` Résultats: ${result.data.length} produits sur ${result.total}`);
  console.log(' Catégorie:', category);

  const totalPages = Math.ceil(result.total / limit);
  if (page > totalPages && totalPages > 0) {
    const { notFound } = await import('next/navigation');
    return notFound();
  }

  return (
    <>
    <div className="shop-page">
        <div className="category-header">
      <CategoryHeader category={category} />
        </div>
      <div>
        <p>Total produits: {result.total}</p>
        <ProductList products={result.data} />
        <Pagination 
          currentPage={page}
          totalPages={totalPages}
        />

      </div>
    </div>
    </>
  );
}

export default ShopCategoryPage;
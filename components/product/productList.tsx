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
 
  
  return (
    <section className="product-list">
      {title && <h2 className="product-list-title">{title}</h2>}
      
      {previewMode ? (
        
        <ProductListPreview 
          products={products}
          maxDisplay={maxDisplay}
          
        />
      ) : (
       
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
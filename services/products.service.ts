import api from './api';
import type { Product } from '../modals/Product';

export const getTopSellers = async (): Promise<Product[]> => {
  try {
    const response = await api.get<Product[]>('/products?isTopSeller=true');
    return response.data;
  } catch (error) {
    console.error('Error fetching top sellers:', error);
    throw error;
  }
};

export const getNewProducts = async (): Promise<Product[]> => {
  try {
    const response = await api.get<Product[]>('/products?isNewProduct=true');
    return response.data;
  } catch (error) {
    console.error('Error fetching new products:', error);
    throw error;
  }
};



export const getProducts =async (
  params: Record<string, string | number>
)=>{
  console.log('🔵 getProducts appelé avec params:', params);
  const res =await api.get<Product[]>('/products', {params});
  console.log('🟢 Réponse reçue:', {
    dataLength: res.data.length,
    total: res.headers['x-total-count'],
    firstProduct: res.data[0] // Pour voir la catégorie du premier produit
  });
  return {data: res.data, total : Number(res.headers['x-total-count'])};
}

export const getProductById = async (id: string): Promise<Product> => {
  try {
    const response = await api.get<Product>(`/products/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching product with id ${id}:`, error);
    throw error;
  }
};


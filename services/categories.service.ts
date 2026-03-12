import api from "./api";
import type { Category } from "../modals/Category";

export const getCategories = async (): Promise<Category[]> => {
    console.log('Fetching categories from API...');
    try {
        const response = await api.get<Category[]>('/categories');
        return response.data;
    } catch (error) {
        console.error('Error fetching categories:', error);
        throw error;
    }
};

export const getCategoryById = async (id: string): Promise<Category> => {
    try {
        
        
       
        const response = await api.get<Category[]>(`/categories?id=${id}`);
      
        const category = response.data[0];
        
        if (!category) {
            throw new Error(`Category with id ${id} not found`);
        }
        
        return category;
    } catch (error) {
        console.error(`Error fetching category with id ${id}:`, error);
        throw error;
    }
};

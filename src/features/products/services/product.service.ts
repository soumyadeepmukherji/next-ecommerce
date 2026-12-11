import { apiService } from "@/services/api/api.service";
import { Product } from "../types/product.types";

export const productService = {
    getAll: async(): Promise<Product[]> => {
        return await apiService.get('/products')
    },

    getBySlug: async(slug: string) => {
        return await apiService.get(`/products?slug=${encodeURIComponent(slug)}`)
    }
}
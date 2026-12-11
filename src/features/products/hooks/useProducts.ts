import { useEffect, useState } from "react";
import { Product } from "../types/product.types";
import { productService } from "../services/product.service";

export function useProducts() {
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchProducts = async() => {
            try{
                setLoading(true)
                setError('')

                const response = await productService.getAll()

                setProducts(response)
            }
            catch{
                setError('Unable to load products. Please try again.')
            }
            finally{
                setLoading(false)
            }
        }
        fetchProducts()
    },[])

    return{
        products,
        loading,
        error
    }
}
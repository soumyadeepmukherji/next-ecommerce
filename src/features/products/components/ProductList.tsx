'use client'

import { Alert, Box, CircularProgress } from "@mui/material"
import { useProducts } from "../hooks/useProducts"
import ProductCard from "./ProductCard"

export default function ProductList(){
    const {products, loading, error} = useProducts()

    if(loading){
        return(
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress />
        </Box>
        )
    }

    if(error){
        return <Alert severity="error">{error}</Alert>
    }

    if(products.length === 0){
        return <Alert severity="info">No products available.</Alert>
    }

    return(
        <Box
        sx={{
            display: 'grid',
            gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
            lg: 'repeat(4, 1fr)',
            },
            gap: 3,
        }}
        >
        {products.map((product) => (
            <ProductCard key={product.id} product={product} />
        ))}
        </Box>
    )
}
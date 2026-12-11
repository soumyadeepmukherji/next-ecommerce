'use client'

import { Box, Card, CardContent, CardMedia, Chip, Typography } from "@mui/material";
import { Product } from "../types/product.types";
import Link from "next/link";
interface ProductCardProps {
    product: Product;
}
export default function ProductCard({product}: ProductCardProps){
    return(
    <Card
      sx={{
        height: '100%',
        borderRadius: 2,
        transition: '0.3s',
        '&:hover': {
          transform: 'translateY(-5px)',
          boxShadow: 5,
        },
      }}
    >
      <Box
        component={Link}
        href={`/products/${product.slug}`}
        sx={{ textDecoration: 'none', color: 'inherit' }}
      >
        <CardMedia
          component="img"
          height="200"
          image={product.image}
          alt={product.title}
          sx={{ objectFit: 'cover' }}
        />

        <CardContent>
          <Chip
            label={product.category}
            size="small"
            color="primary"
            variant="outlined"
            sx={{ mb: 1 }}
          />

          <Typography variant="h6" noWrap>
            {product.title}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mt: 1,
              minHeight: 40,
            }}
          >
            {product.description}
          </Typography>

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mt: 2,
            }}
          >
            <Typography variant="h6" color="primary" sx={{fontWeight: 700}}>
              ₹{product.price.toLocaleString('en-IN')}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              ★ {product.rating}
            </Typography>
          </Box>
        </CardContent>
      </Box>
    </Card>
    )
}
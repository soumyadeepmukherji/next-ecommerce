import { productService } from "@/features/products/services/product.service";
import { Box, Button, Chip, Container, Typography } from "@mui/material";
import { notFound } from "next/navigation";
export const instant = false;
interface ProductDetailsPageProps {
    params: Promise<{ slug: string; }>;
}

export default async function ProductDetailsPage({params}: ProductDetailsPageProps) {
    const { slug } = await params;

    const products = await productService.getBySlug(slug);
    const product = products[0];

    if (!product) {
        notFound();
    }
    console.log(product)

    return (
    <Container maxWidth="lg">
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          gap: 5,
          py: 6,
        }}
      >
        <Box
          component="img"
          src={product.image}
          alt={product.title}
          sx={{
            width: '100%',
            height: 400,
            objectFit: 'cover',
            borderRadius: 3,
          }}
        />

        <Box>
          <Chip label={product.category} color="primary" />

          <Typography variant="h4" sx={{ mt: 2, fontWeight: 700 }}>
            {product.title}
          </Typography>

          <Typography variant="h5" color="primary" sx={{ mt: 2 }}>
            ₹{product.price}
          </Typography>

          <Typography color="text.secondary" sx={{ mt: 2 }}>
            {product.description}
          </Typography>

          <Typography sx={{ mt: 2 }}>
            Rating: ★ {product.rating}
          </Typography>

          <Typography sx={{ mt: 1 }}>
            Available stock: {product.stock}
          </Typography>

          <Button variant="contained" sx={{ mt: 4 }}>
            Add to Cart
          </Button>
        </Box>
      </Box>
    </Container>
  );
}
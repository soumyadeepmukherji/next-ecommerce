import ProductList from "@/features/products/components/ProductList";
import { Box, Container, Typography } from "@mui/material";


export default function ProductPage(){
    return(
    <Container maxWidth="lg">
      <Box sx={{ py: 5 }}>
        <Typography variant="h4" sx={{fontWeight: 700}} gutterBottom>
          Our Products
        </Typography>

        <Typography color="text.secondary" sx={{ mb: 4 }}>
          Explore our latest collection.
        </Typography>

        <ProductList />
      </Box>
    </Container>
    )
}
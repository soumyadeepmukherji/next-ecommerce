'use client'
import Link from 'next/link';

import {
    Box,
    Button,
    Container,
    Typography,
} from '@mui/material';

export default function HomePage() {
    return (
        <Container maxWidth="lg">
            <Box
                sx={{
                    py: 10,
                    textAlign: 'center',
                }}
            >
                <Typography variant="h3" gutterBottom>
                    Welcome to Next Commerce
                </Typography>

                <Typography
                    variant="h6"
                    color="text.secondary"
                    sx={{ mb: 4 }}
                >
                    Discover products you'll love.
                </Typography>

                <Button
                    component={Link}
                    href="/products"
                    variant="contained"
                    size="large"
                >
                    Explore Products
                </Button>
            </Box>
        </Container>
    );
}
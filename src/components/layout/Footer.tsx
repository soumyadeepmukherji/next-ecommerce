import { Box, Typography } from '@mui/material';

export default function Footer() {
    return (
        <Box sx={{ p: 3, textAlign: 'center', mt: 5 }}>
            <Typography variant="body2">
                © 2026 Next Commerce. All rights reserved.
            </Typography>
        </Box>
    );
}
'use client';

import { AppBar, Toolbar, Typography, Button } from '@mui/material';
import Link from 'next/link';

export default function Header() {
    return (
        <AppBar position="static">
            <Toolbar>
                <Typography
                    variant="h5"
                    component={Link}
                    href="/"
                    sx={{ flexGrow: 1, color: 'white', textDecoration: 'none' }}
                >
                    Next Commerce
                </Typography>

                <Button component={Link} href="/login" color="inherit">
                    Login
                </Button>

                <Button component={Link} href="/register" color="inherit">
                    Register
                </Button>
            </Toolbar>
        </AppBar>
    );
}
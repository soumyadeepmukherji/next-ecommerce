import LoginForm from "@/features/auth/components/LoginForm";
import { Box, Container } from "@mui/material";

export default function LoginPage(){
    return(
        <Box
        sx={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            py: 5,
            backgroundColor: '#F5F7FA',
        }}
        >
        <Container maxWidth="sm">
            <LoginForm />
        </Container>
        </Box>
    )
}
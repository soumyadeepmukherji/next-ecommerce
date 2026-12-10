import {Box} from "@mui/material"
import RegisterForm from "@/features/auth/components/RegisterForm";
import { Container } from "@mui/material";

export default function RegisterPage() {
    return (
        <Box
        sx={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            backgroundColor: '#F5F7FA',
            py:5
        }}
        >
            <Container maxWidth="md">
                <RegisterForm/>
            </Container>
        </Box>
    )
}
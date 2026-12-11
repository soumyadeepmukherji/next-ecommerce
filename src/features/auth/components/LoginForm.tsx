'use client'
import { useState } from "react";
import {Alert, Box, Button, Checkbox, FormControlLabel, IconButton, InputAdornment, Paper, TextField, Typography} from '@mui/material'
import { useForm } from "react-hook-form";
import { LoginFormValues, loginSchema } from "../schemas/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLogin } from "../hooks/useLogin";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import Link from "next/link";

export default function LoginForm(){
    const [showPassword, setShowPassword] = useState(false)
    const{login,success,loading,error} = useLogin()
    const {register,handleSubmit,reset,formState: {errors}} = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: '',
            password: ''
        }
    })

    const onSubmit = async(data: LoginFormValues) => {
        await login(data)
        if(success){
            reset()
        }
    }

    return(
        <Paper
        elevation={3}
        sx={{
            width: '100%',
            maxWidth: 600,
            mx: 'auto',
            p: {xs:3,sm:5},
            borderRadius: 3,
        }}
        >
            <Typography variant="h4" gutterBottom sx={{fontWeight: 400}} >Welcome Back</Typography>

       
            <Typography color='text.secondary' sx={{mb:3}} >Sign in to your Next Commerce account.</Typography>

            {error && ( <Alert severity="error">{error}</Alert>)}
            {success && ( <Alert severity="success">{success}</Alert>)}

            <Box
            component='form'
            onSubmit={handleSubmit(onSubmit)}
            >
                <TextField
                label="Email"
                type='email'
                fullWidth
                {...register('email')}
                error={!!errors.email}
                helperText={errors.email?.message}
                sx={{ mb: 3}}
                />

                <TextField
                label="Password"
                type={showPassword ? 'text':'password'}
                fullWidth
                {...register('password')}
                error={!!errors.password}
                helperText={errors.password?.message}
                slotProps={{
                    input: {
                        endAdornment: (
                            <InputAdornment position='end'>
                                <IconButton
                                onClick={() => setShowPassword(!showPassword)}
                                edge='end'
                                >
                                    {showPassword ? (<VisibilityOff/>) : (<Visibility/>)}
                                </IconButton>
                            </InputAdornment>
                        )
                    }
                }}
                />

                <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={loading}
                sx={{ mt: 3, py: 1.3 }}
                >
                {loading ? 'Signing in...' : 'Login'}
                </Button>
            </Box>

            <Typography variant="body2" sx={{ mt: 3, textAlign: 'center' }}>
                Don't have an account?{' '}
                <Typography
                component={Link}
                href="/register"
                color="primary"
                variant="body2"
                sx={{ textDecoration: 'none', fontWeight: 600 }}
                >
                Create Account
                </Typography>
            </Typography>
        </Paper>
    )
}
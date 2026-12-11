'use client'

import {Alert, Box, Button, Checkbox, FormControlLabel, IconButton, InputAdornment, Paper, TextField, Typography} from '@mui/material'
import { useForm } from 'react-hook-form'
import { RegisterFormValues, registerSchema } from '../schemas/auth.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { fa } from 'zod/locales'
import { useState } from 'react'
import { registerUser } from '../services/auth.service'
import { Visibility, VisibilityOff } from '@mui/icons-material'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function RegisterForm() {
    const router = useRouter()
    const [serverMessage, setServerMessage] = useState('')
    const [success, setSuccess] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setConfirmPassword] = useState(false)
    const {register, handleSubmit, reset, formState: {errors, isSubmitting}} = useForm<RegisterFormValues>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            password: '',
            confirmPassword: '',
            acceptTerms: false
        }
    })

    const onSubmit = async (data: RegisterFormValues) => {
        setServerMessage('')
        setSuccess(false)

        try {
            const response = await registerUser({
                firstName : data.firstName,
                lastName : data.lastName,
                email : data.email,
                phone : data.phone,
                password : data.password
            })
            setServerMessage(response.message)
            setSuccess(response.success)

            if(response.success){
                reset()
                router.replace('/login')
            }
        }

        catch {
            setServerMessage('Something went wrong. Please try again.')
        }
    
    }

    return (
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
            <Typography variant="h4" gutterBottom sx={{fontWeight: 400}} >Create Account</Typography>

       
            <Typography color='text.secondary' sx={{mb:3}} >Register to get started with Next Commerce.</Typography>

            {serverMessage && (
                <Alert
                severity={success ? 'success' : 'error'}
                >
                    {serverMessage}
                </Alert>
            )}

            <Box
            component='form'
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            >
                <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: '1fr',
                        sm: '1fr 1fr',
                    },
                    gap: 2,
                }}
                >
                    <TextField
                    label="First Name"
                    fullWidth
                    {...register('firstName')}
                    error={!!errors.firstName}
                    helperText={errors.firstName?.message}
                    />

                    <TextField
                    label="Last Name"
                    fullWidth
                    {...register('lastName')}
                    error={!!errors.lastName}
                    helperText={errors.lastName?.message}
                    />

                    <TextField
                    label="Email"
                    type='email'
                    fullWidth
                    {...register('email')}
                    error={!!errors.email}
                    helperText={errors.email?.message}
                    />

                    <TextField
                    label="Phone"
                    fullWidth
                    {...register('phone')}
                    error={!!errors.phone}
                    helperText={errors.phone?.message}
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

                    <TextField
                    label="Confirm Password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    fullWidth
                    {...register('confirmPassword')}
                    error={!!errors.confirmPassword}
                    helperText={errors.confirmPassword?.message}
                    slotProps={{
                        input: {
                            endAdornment: (
                                <InputAdornment position='end'>
                                    <IconButton
                                    onClick={() => setConfirmPassword(!showConfirmPassword)}
                                    edge='end'
                                    >
                                        {showConfirmPassword ? (<VisibilityOff/>) : (<Visibility/>)}
                                    </IconButton>
                                </InputAdornment>
                            )
                        }
                    }}
                    />
                </Box>
                <FormControlLabel
                sx={{mt:2, alignItems: 'flex-center'}}
                control={
                    <Checkbox
                    {...register('acceptTerms')}
                    color='primary'
                    />
                }
                label="I agree to the Terms and conditions"
                />
                {errors.acceptTerms && (
                    <Typography 
                        color="error" 
                        variant="caption"
                        sx={{display: 'block'}}
                    >
                        {errors.acceptTerms?.message}
                    </Typography>
                )}
                <Button
                type='submit'
                variant='contained'
                fullWidth
                size='large'
                disabled={isSubmitting}
                sx={{mt:3, py:1.5}}
                >
                    {isSubmitting ? 'Creating Account ...' : 'Create Account'}
                </Button>

                <Typography
                variant="body2"
                sx={{
                    mt: 2,
                    textAlign: 'center',
                }}
                >
                Already have an account?{' '}
                <Typography
                    component={Link}
                    href="/login"
                    color="primary"
                    sx={{
                    textDecoration: 'none',
                    fontWeight: 600,
                    '&:hover': {
                        textDecoration: 'underline',
                    },
                    }}
                >
                    Login
                </Typography>
                </Typography>
            </Box>
        </Paper>
    )
}
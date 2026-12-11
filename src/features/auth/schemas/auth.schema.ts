import { email, z } from 'zod';

export const registerSchema = z.object({
    firstName: z.string().trim().min(2, 'First name must contain at least 2 characters'),
    lastName: z.string().trim().min(2, 'Last name must contain at least 2 characters'),
    email: z.string().trim().email('Please enter a valid email ID'),
    phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10 digit mobile number'),
    password: z.string().min(8, 'Password must be atleast 8 characters')
                        .regex(/[A-Z]/, 'Include at least one uppercase letter')
                        .regex(/[0-9]/, 'Include at least one number')
                        .regex(/(?=.*[^A-Za-z0-9\s])/,'Include at least Special charater'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
    acceptTerms: z.boolean().refine((val) => val === true,{message: 'You must accept the terms and conditions'})
})
.refine((data) => data.password === data.confirmPassword,{
    message: 'Password do not match',
    path: ['confirmPassword'],
})

export const loginSchema = z.object({
    email: z.string().trim().email('Please enter valid email ID'),
    password: z.string().min(1, 'Password is required')
})

export type RegisterFormValues = z.infer<typeof registerSchema>

export type LoginFormValues = z.infer<typeof loginSchema>
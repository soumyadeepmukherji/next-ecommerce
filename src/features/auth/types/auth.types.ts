export interface RegisterRequest {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    password: string;
}

export interface User {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    role: 'customer' | 'admin';
}

export interface AuthResponse {
    success: boolean;
    message: string;
    user?: User
}

export interface LoginRequest {
    email: string
    password: string
}

export interface LoginResponse{
    success: boolean
    message: string
}
import { Phone } from "@mui/icons-material";
import { AuthResponse,RegisterRequest } from "../types/auth.types";

const STORAGE_KEY = 'next-commerce-users';

export async function registerUser(data:RegisterRequest): Promise<AuthResponse> {
    await new Promise((resolve) => setTimeout(resolve,1000))

    const storedUsers = localStorage.getItem(STORAGE_KEY);

    const users = storedUsers ? JSON.parse(storedUsers) : [];

    const existingUser = users.find((user: {email: string}) => user.email.toLocaleLowerCase() === data.email.toLocaleLowerCase())

    if(existingUser){
        return {
            success: false,
            message: 'Email already exists'
        }
    }

    const newUser = {
        id: crypto.randomUUID(),
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        role: 'customer'  as const
    }

    users.push(newUser)

    localStorage.setItem(STORAGE_KEY, JSON.stringify(users))

    return{
        success: true,
        message: 'Registration successfull',
        user: newUser
    }
}
import { apiService } from "@/services/api/api.service";
import { AuthResponse,RegisterRequest } from "../types/auth.types";


export async function registerUser(data:RegisterRequest): Promise<AuthResponse> {
    await new Promise((resolve) => setTimeout(resolve,1000))


    const users = await apiService.get('/users')

    console.log(users)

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
        password: data.password,
        role: 'customer'  as const
    }

    apiService.post('/users',newUser)

    return{
        success: true,
        message: 'Registration successfull',
        user: newUser
    }
}


'use client'

import { apiService } from "@/services/api/api.service";
import { LoginRequest, LoginResponse, RegisterRequest, User } from "../types/auth.types";

export async function Login(data:LoginRequest): Promise<LoginResponse> {
    const users = await apiService.get('/users')
    console.log(users)
    const existingUser = users.find((user: RegisterRequest) => 
        
            user.email.toLocaleLowerCase() === data.email.toLocaleLowerCase() && user.password === data.password

            // console.log(user.password, data.password)
        
    )
    console.log(existingUser)

    if(!existingUser){
        return{
            success: false,
            message: 'Invalid Credentials'
        }
    }

    return{
        success: true,
        message: 'Login Successfull'
    }
   
}
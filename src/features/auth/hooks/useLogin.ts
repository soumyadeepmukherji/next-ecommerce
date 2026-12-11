'use client'

import { useState } from "react"
import { LoginRequest } from "../types/auth.types"
import { Login } from "../services/login.service"

export function useLogin(){
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    const login = async(data: LoginRequest) => {
        try{
            setLoading(true)
            setError('')
            setSuccess('')

            const response = await Login(data)

            if(!response.success){
                setError(response.message)
                return false
            }
            sessionStorage.setItem('Logged in','true')
            setSuccess(response.message)
            return true
        }
        catch{
            setError('Something went wrong')
            return false
        }
        finally{
            setLoading(false)
        }
    }

    return{login,loading,error,success}
}
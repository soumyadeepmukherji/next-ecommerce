
import { User } from '@/features/auth/types/auth.types';
import { patch } from '@mui/material';
import axios from 'axios'

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    headers: {
        'Content-Type' : 'application/json',
    },
    timeout: 10000,
});

export const apiService = {
    get: async (url: string) => {
        const response = await api.get(url);
        return response.data;
    },

    post: async (url: string, data: User) => {
        const response = await api.post(url,data);
        return response.data
    },

    patch: async (url: string, data: User) => {
        const response = await api.patch(url,data)
        return response.data
    },

    delete: async (url: string) => {
        const response = await api.delete(url)
        return response.data
    }
}
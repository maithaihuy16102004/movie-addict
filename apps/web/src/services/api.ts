import axios, { AxiosError } from 'axios'
import { API_BASE_URL } from '@/utils/constants'
import { ApiResponse } from '@/types/api.types'

export const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
})

// Request Interceptor for JWT
apiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem('auth_token')
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

// Global Response Interceptor
apiClient.interceptors.response.use(
    (response) => response,
    (error: AxiosError<ApiResponse<unknown>>) => {
        const message = error.response?.data?.message ?? error.message
        return Promise.reject(new Error(message))
    }
)

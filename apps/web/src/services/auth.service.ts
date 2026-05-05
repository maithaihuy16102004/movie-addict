import { apiClient } from './api'
import type { User, LoginRequest, RegisterRequest, AuthResponse } from '@/types/auth.types'
import { ApiResponse } from '@/types/api.types'

export const authService = {
    async login(credentials: LoginRequest): Promise<AuthResponse> {
        const response = await apiClient.post<ApiResponse<AuthResponse>>('/auth/login', credentials)
        const result = response.data.data
        if (result && result.token) {
            localStorage.setItem('auth_token', result.token)
        }
        return result!
    },

    async register(data: RegisterRequest): Promise<AuthResponse> {
        const response = await apiClient.post<ApiResponse<AuthResponse>>('/auth/register', data)
        const result = response.data.data
        if (result && result.token) {
            localStorage.setItem('auth_token', result.token)
        }
        return result!
    },

    async logout(): Promise<void> {
        localStorage.removeItem('auth_token')
    },

    async getProfile(): Promise<User> {
        const response = await apiClient.get<ApiResponse<User>>('/auth/profile')
        return response.data.data!
    },

    isAuthenticated(): boolean {
        return !!localStorage.getItem('auth_token')
    },
}

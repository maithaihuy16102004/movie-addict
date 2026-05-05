import { apiClient } from './api'
import type { ChatResponse, MovieSearchIntent } from '@/types/api.types'
import { ApiResponse } from '@/types/api.types'

export const chatService = {
    async sendMessage(message: string): Promise<ChatResponse> {
        try {
            const response = await apiClient.post<ApiResponse<ChatResponse>>('/chat', { message })
            return response.data.data || { response: "I couldn't process that.", movies: [] }
        } catch (error) {
            console.error('Chat error:', error)
            throw error
        }
    },

    async extractIntent(message: string): Promise<MovieSearchIntent | null> {
        try {
            const response = await apiClient.post<ApiResponse<MovieSearchIntent>>('/chat/intent', { message })
            return response.data.data || null
        } catch (error) {
            return null
        }
    },

    async aiSearch(message: string): Promise<ChatResponse> {
        const response = await apiClient.post<ApiResponse<ChatResponse>>('/chat', { message })
        return response.data.data!
    }
}

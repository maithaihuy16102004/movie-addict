import { apiClient } from './api'
import type { Film, FilmsResponse, Genre } from '@/types/film.types'
import { ApiResponse } from '@/types/api.types'

export const filmService = {
    async getFilms(page = 1): Promise<FilmsResponse> {
        const response = await apiClient.get<ApiResponse<FilmsResponse>>('/films', {
            params: { page },
        })
        return response.data.data || { films: [], totalPages: 0, totalResults: 0, page: 1 }
    },

    async getFilmById(id: string): Promise<Film> {
        const response = await apiClient.get<ApiResponse<Film>>(`/films/${id}`)
        return response.data.data!
    },

    async getFeaturedFilms(): Promise<Film[]> {
        const response = await apiClient.get<ApiResponse<Film[]>>('/films/featured')
        return response.data.data || []
    },

    async getTrendingFilms(): Promise<Film[]> {
        const response = await apiClient.get<ApiResponse<Film[]>>('/films/trending')
        return response.data.data || []
    },

    async searchFilms(query: string): Promise<Film[]> {
        const response = await apiClient.get<ApiResponse<Film[]>>('/films/search', {
            params: { query },
        })
        return response.data.data || []
    },

    async getGenres(): Promise<Genre[]> {
        const response = await apiClient.get<ApiResponse<Genre[]>>('/genres')
        return response.data.data || []
    },

    async getSimilarFilms(id: string): Promise<Film[]> {
        const response = await apiClient.get<ApiResponse<Film[]>>(`/films/${id}/similar`)
        return response.data.data || []
    },
}

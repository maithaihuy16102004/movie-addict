import { apiClient } from './api'
import type { Film } from '@/types/film.types'
import { ApiResponse } from '@/types/api.types'

export interface SearchFilters {
    query?: string
    genre?: number
    year?: number
    region?: string
    sortBy?: 'popularity' | 'rating' | 'release_date'
}

export const searchService = {
    /**
     * Tìm kiếm phim theo từ khóa (Gọi API Search thực tế)
     */
    async searchFilms(query: string): Promise<Film[]> {
        if (!query || query.trim().length === 0) return []
        
        // Backend trả về Result<List<FilmDto>>, nên data chính là mảng phim
        const response = await apiClient.get<ApiResponse<Film[]>>('/films/search', {
            params: { query }
        })
        return response.data.data || []
    },

    /**
     * Tìm kiếm phim theo thể loại (Gọi API Discover)
     */
    async searchByGenre(genreId: number, region?: string): Promise<Film[]> {
        const response = await apiClient.get<ApiResponse<Film[]>>('/films/discover', {
            params: { genreId, region }
        })
        return response.data.data || []
    },

    /**
     * Tìm kiếm nâng cao kết hợp nhiều bộ lọc
     */
    async advancedSearch(filters: SearchFilters): Promise<Film[]> {
        const response = await apiClient.get<ApiResponse<Film[]>>('/films/discover', {
            params: {
                genreId: filters.genre,
                year: filters.year,
                region: filters.region,
                sortBy: filters.sortBy
            }
        })
        return response.data.data || []
    }
}

import { tmdbClient } from '../api/tmdb.api';
import { 
    TMDBMovie, 
    TMDBResponse, 
    MovieDetails, 
    DiscoverFilters 
} from '../types/tmdb.types';

/**
 * TMDB Service Layer
 * Cung cấp các phương thức giao tiếp với TMDB API
 * @author Senior Frontend Engineer
 */
export const tmdbService = {
    /**
     * Lấy danh sách phim đang xu hướng
     * @param region Mã vùng (VN, US, KR, JP)
     */
    async getTrendingMovies(region: string = 'VN'): Promise<TMDBResponse<TMDBMovie>> {
        const { data } = await tmdbClient.get<TMDBResponse<TMDBMovie>>('/trending/movie/week', {
            params: { region }
        });
        return data;
    },

    /**
     * Lấy phim theo ngôn ngữ cụ thể
     * @param lang Ngôn ngữ (vi-VN, en-US)
     */
    async getMoviesByLanguage(lang: string = 'vi-VN'): Promise<TMDBResponse<TMDBMovie>> {
        const { data } = await tmdbClient.get<TMDBResponse<TMDBMovie>>('/movie/popular', {
            params: { language: lang }
        });
        return data;
    },

    /**
     * Lấy chi tiết một bộ phim
     * @param id TMDB Movie ID
     */
    async getMovieDetails(id: number): Promise<MovieDetails> {
        const { data } = await tmdbClient.get<MovieDetails>(`/movie/${id}`, {
            params: { append_to_response: 'videos,images,credits' }
        });
        return data;
    },

    /**
     * Tìm kiếm phim theo từ khóa
     */
    async searchMovies(query: string, page: number = 1): Promise<TMDBResponse<TMDBMovie>> {
        const { data } = await tmdbClient.get<TMDBResponse<TMDBMovie>>('/search/movie', {
            params: { query, page }
        });
        return data;
    },

    /**
     * Khám phá phim với các bộ lọc nâng cao
     */
    async discoverMovies(filters: DiscoverFilters): Promise<TMDBResponse<TMDBMovie>> {
        const { data } = await tmdbClient.get<TMDBResponse<TMDBMovie>>('/discover/movie', {
            params: {
                region: filters.region,
                language: filters.language || 'vi-VN',
                with_original_language: filters.with_original_language,
                sort_by: filters.sort_by || 'popularity.desc',
                page: filters.page || 1,
            }
        });
        return data;
    }
};

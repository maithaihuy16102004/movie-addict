import { useQuery } from '@tanstack/react-query';
import { tmdbService } from '../services/tmdb.service';

/**
 * Quản lý Query Keys tập trung để dễ dàng refetch hoặc invalidate khi cần
 */
export const tmdbKeys = {
    all: ['tmdb'] as const,
    trending: (region: string) => [...tmdbKeys.all, 'trending', region] as const,
    details: (id: number) => [...tmdbKeys.all, 'details', id] as const,
    search: (query: string) => [...tmdbKeys.all, 'search', query] as const,
};

// Cấu hình mặc định: Cache trong 10 phút
const STALE_TIME = 1000 * 60 * 10;

/**
 * Hook lấy danh sách phim xu hướng
 */
export function useTrendingMovies(region: string = 'VN') {
    return useQuery({
        queryKey: tmdbKeys.trending(region),
        queryFn: () => tmdbService.getTrendingMovies(region),
        staleTime: STALE_TIME,
    });
}

/**
 * Hook lấy chi tiết phim theo ID
 */
export function useMovieDetails(id: number) {
    return useQuery({
        queryKey: tmdbKeys.details(id),
        queryFn: () => tmdbService.getMovieDetails(id),
        enabled: !!id, // Chỉ fetch khi có ID
        staleTime: STALE_TIME,
    });
}

/**
 * Hook tìm kiếm phim theo từ khóa
 */
export function useSearchMovies(query: string) {
    return useQuery({
        queryKey: tmdbKeys.search(query),
        queryFn: () => tmdbService.searchMovies(query),
        enabled: query.trim().length > 0, // Chỉ fetch khi có từ khóa
        staleTime: STALE_TIME,
    });
}

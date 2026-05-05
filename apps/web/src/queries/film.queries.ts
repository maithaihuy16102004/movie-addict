import { useQuery, useInfiniteQuery } from '@tanstack/react-query'
import { filmService } from '@/services/film.service'
import type { Film } from '@/types/film.types'

export const filmKeys = {
    all: ['films'] as const,
    lists: () => [...filmKeys.all, 'list'] as const,
    list: (filters: { page?: number; genre?: number } = {}) =>
        [...filmKeys.lists(), filters] as const,
    details: () => [...filmKeys.all, 'detail'] as const,
    detail: (id: string) => [...filmKeys.details(), id] as const,
    featured: () => [...filmKeys.all, 'featured'] as const,
    trending: () => [...filmKeys.all, 'trending'] as const,
    search: (query: string) => [...filmKeys.all, 'search', query] as const,
    similar: (id: string) => [...filmKeys.all, 'similar', id] as const,
    genres: () => [...filmKeys.all, 'genres'] as const,
}

export function useFilms(page = 1) {
    return useQuery({
        queryKey: filmKeys.list({ page }),
        queryFn: () => filmService.getFilms(page),
        staleTime: 1000 * 60 * 5,
    })
}

export function useFilmById(id: string) {
    return useQuery({
        queryKey: filmKeys.detail(id),
        queryFn: () => filmService.getFilmById(id),
        enabled: !!id,
        staleTime: 1000 * 60 * 10,
    })
}

export function useFeaturedFilms() {
    return useQuery({
        queryKey: filmKeys.featured(),
        queryFn: () => filmService.getFeaturedFilms(),
        staleTime: 1000 * 60 * 15,
    })
}

export function useTrendingFilms() {
    return useQuery({
        queryKey: filmKeys.trending(),
        queryFn: () => filmService.getTrendingFilms(),
        staleTime: 1000 * 60 * 10,
    })
}

export function useSearchFilms(query: string) {
    return useQuery({
        queryKey: filmKeys.search(query),
        queryFn: () => filmService.searchFilms(query),
        enabled: query.length > 0,
        staleTime: 1000 * 60 * 2,
    })
}

export function useGenres() {
    return useQuery({
        queryKey: filmKeys.genres(),
        queryFn: () => filmService.getGenres(),
        staleTime: 1000 * 60 * 60,
    })
}

export function useInfiniteFilms() {
    return useInfiniteQuery({
        queryKey: filmKeys.lists(),
        queryFn: ({ pageParam = 1 }) => filmService.getFilms(pageParam),
        getNextPageParam: (lastPage) =>
            lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
        initialPageParam: 1,
    })
}

export function filterFilmsByGenre(films: Film[], genreId: number): Film[] {
    if (genreId === 0) return films
    return films.filter((f) => f.genres.some((g) => g.id === genreId))
}

export function useSimilarFilms(id: string) {
    return useQuery({
        queryKey: filmKeys.similar(id),
        queryFn: () => filmService.getSimilarFilms(id),
        enabled: !!id,
        staleTime: 1000 * 60 * 15,
    })
}

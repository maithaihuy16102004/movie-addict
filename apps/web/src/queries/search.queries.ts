import { useQuery } from '@tanstack/react-query'
import { searchService } from '@/services/search.service'
import type { Film } from '@/types/film.types'
import type { SearchFilters } from '@/services/search.service'

export const searchKeys = {
    all: ['search'] as const,
    results: (filters: SearchFilters) => [...searchKeys.all, filters] as const,
}

export function useSearchFilms(query: string, region?: string) {
    return useQuery({
        queryKey: searchKeys.results({ query, region }),
        queryFn: () => searchService.searchFilms(query),
        enabled: query.trim().length > 0,
        staleTime: 1000 * 60 * 2,
    })
}

export function useSearchByGenre(genreId: number) {
    return useQuery({
        queryKey: searchKeys.results({ genre: genreId }),
        queryFn: () => searchService.searchByGenre(genreId),
        enabled: !!genreId,
        staleTime: 1000 * 60 * 5,
    })
}

export function useAdvancedSearch(filters: SearchFilters) {
    return useQuery({
        queryKey: searchKeys.results(filters),
        queryFn: () => searchService.advancedSearch(filters),
        staleTime: 1000 * 60 * 2,
    })
}

export function getRelatedFilms(
    currentFilm: Film,
    allFilms: Film[],
    limit = 4
): Film[] {
    if (!currentFilm || !allFilms.length) return []

    return allFilms
        .filter(
            (f) =>
                f.id !== currentFilm.id &&
                f.genres.some((g) => currentFilm.genres.some((cg) => cg.id === g.id))
        )
        .slice(0, limit)
}

export interface Genre {
    id: number
    name: string
}

export interface Film {
    id: number
    title: string
    overview: string
    posterPath: string
    backdropPath: string
    releaseDate: string
    runtime: number
    voteAverage: number
    director: string
    genres: Genre[]
    trailerKey?: string
}

export interface FilmsResponse {
    films: Film[]
    totalPages: number
    totalResults: number
    page: number
}

export interface GenreResponse {
    genres: Genre[]
}

export interface SearchFilters {
    genre?: number
    query?: string
    page?: number
}

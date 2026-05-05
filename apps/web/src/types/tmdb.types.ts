export interface TMDBMovie {
    id: number;
    title: string;
    overview: string;
    poster_path: string;
    backdrop_path: string;
    release_date: string;
    vote_average: number;
    original_language: string;
}

export interface TMDBResponse<T> {
    page: number;
    results: T[];
    total_pages: number;
    total_results: number;
}

export interface MovieDetails extends TMDBMovie {
    genres: { id: number; name: string }[];
    runtime: number;
    budget: number;
    revenue: number;
    status: string;
    tagline?: string;
}

export interface DiscoverFilters {
    region?: string;
    language?: string;
    with_original_language?: string;
    page?: number;
    sort_by?: string;
}

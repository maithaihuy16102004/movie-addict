export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000/api'

export const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p'

export const IMAGE_SIZES = {
    poster: {
        small: 'w154',
        medium: 'w342',
        large: 'w500',
        original: 'original',
    },
    backdrop: {
        small: 'w300',
        medium: 'w780',
        large: 'w1280',
        original: 'original',
    },
    profile: {
        small: 'w45',
        medium: 'w185',
        large: 'h632',
        original: 'original',
    },
} as const

export const BREAKPOINTS = {
    xs: 375,
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    '2xl': 1440,
} as const

export const SCROLL_REVEAL = {
    threshold: 0.15,
    rootMargin: '0px 0px -60px 0px',
} as const

export const QUERY_STALE_TIME = 1000 * 60 * 5 // 5 minutes
export const QUERY_CACHE_TIME = 1000 * 60 * 30 // 30 minutes

export const ROUTES = {
    home: '/',
    movies: '/movies',
    movieDetail: (id: string) => `/movies/${id}`,
    login: '/login',
    register: '/register',
    watchlist: '/watchlist',
    search: '/search',
    genres: '/genres',
    about: '/about',
} as const

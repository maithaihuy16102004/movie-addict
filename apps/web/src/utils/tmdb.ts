const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p'

export type ImageSize =
    | 'w92'
    | 'w154'
    | 'w185'
    | 'w342'
    | 'w500'
    | 'w780'
    | 'w1280'
    | 'original'

export type BackdropSize = 'w300' | 'w780' | 'w1280' | 'original'

export type PosterSize = 'w92' | 'w154' | 'w185' | 'w342' | 'w500' | 'w780' | 'original'

interface BuildImageUrlOptions {
    path: string | null | undefined
    size?: ImageSize
    fallback?: string
}

interface BuildBackdropUrlOptions {
    path: string | null | undefined
    size?: BackdropSize
    fallback?: string
}

interface BuildPosterUrlOptions {
    path: string | null | undefined
    size?: PosterSize
    fallback?: string
}

const FALLBACK_IMAGE = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9Ijc1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMjAyMDIwIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJzYW5zLXNlcmlmIiBmb250LXNpemU9IjE2IiBmaWxsPSIjNjY2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iMC4zNWVtIj5ObyBJbWFnZTwvdGV4dD48L3N2Zz4='

/**
 * Build full TMDB image URL
 */
export function buildImageUrl({ path, size = 'w500', fallback = FALLBACK_IMAGE }: BuildImageUrlOptions): string {
    if (!path) return fallback
    return `${TMDB_IMAGE_BASE}/${size}${path}`
}

/**
 * Build TMDB backdrop URL (wider aspect ratio)
 */
export function buildBackdropUrl({ path, size = 'w1280', fallback = FALLBACK_IMAGE }: BuildBackdropUrlOptions): string {
    if (!path) return fallback
    return `${TMDB_IMAGE_BASE}/${size}${path}`
}

/**
 * Build TMDB poster URL (poster aspect ratio)
 */
export function buildPosterUrl({ path, size = 'w342', fallback = FALLBACK_IMAGE }: BuildPosterUrlOptions): string {
    if (!path) return fallback
    return `${TMDB_IMAGE_BASE}/${size}${path}`
}

/**
 * Build TMDB profile image URL
 */
export function buildProfileUrl(path: string | null | undefined, size: ImageSize = 'w185'): string {
    return buildImageUrl({ path, size })
}

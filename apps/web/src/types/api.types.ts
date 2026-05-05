export interface ApiResponse<T> {
    succeeded: boolean
    data: T | null
    message: string
    errors: string[]
}

export interface ApiError {
    message: string
    code: string
    status: number
    details?: Record<string, string[]>
}

export interface PaginatedResponse<T> {
    items: T[]
    total: number
    page: number
    pageSize: number
    totalPages: number
}

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

export interface RequestConfig {
    method?: HttpMethod
    url: string
    data?: unknown
    params?: Record<string, string | number | boolean>
    headers?: Record<string, string>
    signal?: AbortSignal
}

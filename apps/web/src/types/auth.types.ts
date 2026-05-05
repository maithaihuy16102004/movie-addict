export interface User {
    id: string
    email: string
    username: string
    displayName: string
    avatarUrl?: string
    createdAt: string
}

export interface LoginRequest {
    email: string
    password: string
}

export interface RegisterRequest {
    email: string
    username: string
    password: string
    displayName: string
}

export interface AuthResponse {
    user: User
    token: string
    expiresAt: string
}

export interface AuthError {
    message: string
    code: string
    status: number
}

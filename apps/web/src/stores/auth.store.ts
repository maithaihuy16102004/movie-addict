import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, AuthResponse } from '@/types/auth.types'

interface AuthState {
    user: User | null
    token: string | null
    isAuthenticated: boolean
    isLoading: boolean
    error: string | null

    setAuth: (auth: AuthResponse) => void
    clearAuth: () => void
    setLoading: (loading: boolean) => void
    setError: (error: string | null) => void
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,

            setAuth: (auth: AuthResponse) =>
                set({
                    user: auth.user,
                    token: auth.token,
                    isAuthenticated: true,
                    error: null,
                }),

            clearAuth: () =>
                set({
                    user: null,
                    token: null,
                    isAuthenticated: false,
                    error: null,
                }),

            setLoading: (isLoading: boolean) => set({ isLoading }),

            setError: (error: string | null) => set({ error }),
        }),
        {
            name: 'filmaddict-auth',
            partialize: (state) => ({
                user: state.user,
                token: state.token,
                isAuthenticated: state.isAuthenticated,
            }),
        }
    )
)

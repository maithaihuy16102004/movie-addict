import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { authService } from '@/services/auth.service'

export const authKeys = {
    all: ['auth'] as const,
    profile: () => [...authKeys.all, 'profile'] as const,
}

export function useProfile() {
    return useQuery({
        queryKey: authKeys.profile(),
        queryFn: () => authService.getProfile(),
        enabled: authService.isAuthenticated(),
        staleTime: 1000 * 60 * 5,
    })
}

export function useLogin() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (credentials: { email: string; password: string }) =>
            authService.login(credentials),
        onSuccess: (data) => {
            queryClient.setQueryData(authKeys.profile(), data.user)
        },
    })
}

export function useRegister() {
    return useMutation({
        mutationFn: (data: { email: string; username: string; password: string; displayName: string }) =>
            authService.register(data),
    })
}

export function useLogout() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: () => authService.logout(),
        onSuccess: () => {
            queryClient.clear()
        },
    })
}

export function useIsAuthenticated(): boolean {
    return authService.isAuthenticated()
}

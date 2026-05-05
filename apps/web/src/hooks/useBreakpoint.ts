import { useState, useEffect } from 'react'
import { BREAKPOINTS } from '@/utils/constants'

type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'

interface BreakpointState {
    breakpoint: Breakpoint
    isMobile: boolean
    isTablet: boolean
    isDesktop: boolean
    width: number
}

export function useBreakpoint(): BreakpointState {
    const [width, setWidth] = useState<number>(() => {
        if (typeof window !== 'undefined') {
            return window.innerWidth
        }
        return BREAKPOINTS.md
    })

    useEffect(() => {
        const handleResize = () => {
            setWidth(window.innerWidth)
        }

        window.addEventListener('resize', handleResize, { passive: true })
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    const breakpoint: Breakpoint =
        width >= BREAKPOINTS['2xl']
            ? '2xl'
            : width >= BREAKPOINTS.xl
                ? 'xl'
                : width >= BREAKPOINTS.lg
                    ? 'lg'
                    : width >= BREAKPOINTS.md
                        ? 'md'
                        : width >= BREAKPOINTS.sm
                            ? 'sm'
                            : 'xs'

    return {
        breakpoint,
        isMobile: width < BREAKPOINTS.md,
        isTablet: width >= BREAKPOINTS.md && width < BREAKPOINTS.lg,
        isDesktop: width >= BREAKPOINTS.lg,
        width,
    }
}

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface UIState {
    theme: 'dark'
    isMobileMenuOpen: boolean
    isSearchOpen: boolean
    isScrolled: boolean
    activeSection: string

    setMobileMenuOpen: (open: boolean) => void
    openSearch: () => void
    closeSearch: () => void
    setScrolled: (scrolled: boolean) => void
    setActiveSection: (section: string) => void
}

export const useUIStore = create<UIState>()(
    persist(
        (set) => ({
            theme: 'dark',
            isMobileMenuOpen: false,
            isSearchOpen: false,
            isScrolled: false,
            activeSection: 'home',

            setMobileMenuOpen: (isMobileMenuOpen: boolean) => set({ isMobileMenuOpen }),
            openSearch: () => set({ isSearchOpen: true }),
            closeSearch: () => set({ isSearchOpen: false }),
            setScrolled: (isScrolled: boolean) => set({ isScrolled }),
            setActiveSection: (activeSection: string) => set({ activeSection }),
        }),
        {
            name: 'filmaddict-ui',
            partialize: (state) => ({
                theme: state.theme,
            }),
        }
    )
)

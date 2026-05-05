import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Film } from '@/types/film.types';

interface WatchlistState {
    watchlist: Film[];
    addMovie: (movie: Film) => void;
    removeMovie: (id: number) => void;
    toggleMovie: (movie: Film) => void;
    isInWatchlist: (id: number) => boolean;
    clearWatchlist: () => void;
}

/**
 * Watchlist Store - Quản lý danh sách phim yêu thích toàn cục
 * Sử dụng persist middleware để lưu trữ vào localStorage
 */
export const useWatchlistStore = create<WatchlistState>()(
    persist(
        (set, get) => ({
            watchlist: [],

            addMovie: (movie) => {
                if (!get().watchlist.find((m) => m.id === movie.id)) {
                    set((state) => ({
                        watchlist: [movie, ...state.watchlist],
                    }));
                }
            },

            removeMovie: (id) => {
                set((state) => ({
                    watchlist: state.watchlist.filter((m) => m.id !== id),
                }));
            },

            toggleMovie: (movie) => {
                const exists = get().watchlist.find((m) => m.id === movie.id);
                if (exists) {
                    get().removeMovie(movie.id);
                } else {
                    get().addMovie(movie);
                }
            },

            isInWatchlist: (id) => {
                return get().watchlist.some((m) => m.id === id);
            },

            clearWatchlist: () => set({ watchlist: [] }),
        }),
        {
            name: 'filmaddict-watchlist-storage', // key in localStorage
            storage: createJSONStorage(() => localStorage),
        }
    )
);

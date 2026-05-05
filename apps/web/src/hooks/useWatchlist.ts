import { useWatchlistStore } from '@/stores/watchlist.store';

/**
 * Custom hook useWatchlist
 * Bridge tới Zustand store để quản lý danh sách yêu thích
 */
export function useWatchlist() {
    const { 
        watchlist, 
        toggleMovie, 
        isInWatchlist, 
        removeMovie, 
        addMovie 
    } = useWatchlistStore();

    return { 
        watchlist, 
        toggleWatchlist: toggleMovie, // Giữ nguyên tên cũ để không làm gãy UI hiện tại
        isInWatchlist,
        removeMovie,
        addMovie
    };
}

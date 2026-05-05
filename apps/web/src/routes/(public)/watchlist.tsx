import { createFileRoute } from '@tanstack/react-router'
import { useWatchlist } from '@/hooks/useWatchlist'
import { FilmCard } from '@/components/film/FilmCard'
import { SectionWrapper } from '@/components/layout/PageWrapper'

export const Route = createFileRoute('/(public)/watchlist')({
    component: WatchlistPage,
})

function WatchlistPage() {
    const { watchlist } = useWatchlist()

    return (
        <div style={{ paddingTop: '96px' }}>
            <SectionWrapper title="DANH SÁCH CỦA TÔI" label="WATCHLIST">
                {watchlist.length > 0 ? (
                    <div className="films-grid">
                        {watchlist.map((film, index) => (
                            <FilmCard key={film.id} film={film} staggerIndex={index} />
                        ))}
                    </div>
                ) : (
                    <div className="search-empty-state">
                        <p>Danh sách của bạn đang trống. Hãy thêm những bộ phim bạn yêu thích!</p>
                    </div>
                )}
            </SectionWrapper>
        </div>
    )
}

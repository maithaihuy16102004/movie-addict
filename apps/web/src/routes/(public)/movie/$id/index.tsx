import { useState, useRef } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { FilmCard } from '@/components/film/FilmCard'
import { FilmBadge } from '@/components/film/FilmBadge'
import { TrailerModal } from '@/components/film/TrailerModal'
import { MovieModal } from '@/components/film/MovieModal'
import { FilmPlayer } from '@/components/film/FilmPlayer'
import { CommentSection } from '@/components/film/CommentSection'
import { useFilmById, useSimilarFilms } from '@/queries/film.queries'
import { useWatchlist } from '@/hooks/useWatchlist'
import { useContinueWatching } from '@/hooks/useContinueWatching'
import { queryClient } from '@/lib/query'
import { filmKeys } from '@/queries/film.queries'
import { filmService } from '@/services/film.service'

/**
 * Route /movie/:id
 * Tối ưu hóa với Loader (Prefetching)
 */
export const Route = createFileRoute('/(public)/movie/$id/')({
    loader: async ({ params: { id } }) => {
        await queryClient.ensureQueryData({
            queryKey: filmKeys.detail(id),
            queryFn: () => filmService.getFilmById(id),
        })
    },
    component: MovieDetailPage,
})

function MovieDetailPage() {
    const { id } = Route.useParams()
    const pageRef = useRef<HTMLDivElement>(null)
    const [isTrailerOpen, setIsTrailerOpen] = useState(false)
    const [isMovieOpen, setIsMovieOpen] = useState(false)

    // Data đã có sẵn trong cache nhờ loader
    const { data: film, isLoading, isError } = useFilmById(id)
    const { data: similarFilms = [] } = useSimilarFilms(id)
    const { toggleWatchlist, isInWatchlist } = useWatchlist()
    const { addToHistory } = useContinueWatching()
    
    const inWatchlist = film ? isInWatchlist(film.id) : false

    if (isLoading) {
        return <div className="loading-container">LOADING...</div>
    }

    if (isError || !film) {
        return (
            <div className="error-container">
                <p>404 — Film Not Found</p>
                <Link to="/movies">← Back to Movies</Link>
            </div>
        )
    }

    return (
        <div ref={pageRef}>
            {/* Backdrop */}
            <div className="movie-backdrop">
                <img src={film.backdropPath} alt={film.title} />
                <div className="movie-backdrop-overlay" />
            </div>

            {/* Detail layout */}
            <section className="movie-detail">
                <div className="movie-poster reveal-scale">
                    <img src={film.posterPath} alt={film.title} />
                </div>

                <article>
                    <div className="genre-tags reveal">
                        {film.genres.map((g) => (
                            <FilmBadge key={g.id} variant="genre" label={g.name} />
                        ))}
                    </div>

                    <h1 className="movie-info-title reveal stagger-2">{film.title}</h1>

                    <p className="movie-info-meta reveal stagger-3">
                        {film.director} · {film.releaseDate} · {film.runtime} MIN
                    </p>

                    <div className="reveal stagger-4">
                        <FilmBadge variant="rating" rating={film.voteAverage} showMax size="lg" />
                    </div>

                    <p className="movie-info-overview reveal stagger-5">{film.overview}</p>

                    <div className="action-buttons reveal stagger-6">
                        <button
                            onClick={() => {
                                setIsMovieOpen(true)
                                addToHistory(film)
                            }}
                            className="btn-primary"
                        >
                            WATCH NOW
                        </button>
                        <button onClick={() => setIsTrailerOpen(true)} className="btn-outline">
                            TRAILER
                        </button>
                        <button
                            onClick={() => toggleWatchlist(film)}
                            className={inWatchlist ? "btn-primary" : "btn-outline"}
                        >
                            {inWatchlist ? '✓ IN WATCHLIST' : '+ WATCHLIST'}
                        </button>
                    </div>
                </article>
            </section>

            {/* Similar Films */}
            {similarFilms.length > 0 && (
                <section className="section">
                    <div className="section-header reveal">
                        <div>
                            <p className="section-label">Smart Recommendations</p>
                            <h2 className="section-title">Similar Movies</h2>
                        </div>
                    </div>
                    <div className="films-grid">
                        {similarFilms.slice(0, 4).map((f, i) => (
                            <FilmCard key={f.id} film={f} staggerIndex={i} />
                        ))}
                    </div>
                </section>
            )}

            <CommentSection filmId={film.id} />

            {film.trailerKey && (
                <TrailerModal
                    isOpen={isTrailerOpen}
                    onClose={() => setIsTrailerOpen(false)}
                    trailerKey={film.trailerKey}
                    title={film.title}
                />
            )}

            <MovieModal
                isOpen={isMovieOpen}
                onClose={() => setIsMovieOpen(false)}
                tmdbId={film.id}
                title={film.title}
            />
        </div>
    )
}

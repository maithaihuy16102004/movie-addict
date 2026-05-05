import { useState, useRef } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { FilmCard } from '@/components/film/FilmCard'
import { FilmBadge } from '@/components/film/FilmBadge'
import { TrailerModal } from '@/components/film/TrailerModal'
import { MovieModal } from '@/components/film/MovieModal'
import { FilmPlayer } from '@/components/film/FilmPlayer'
import { CommentSection } from '@/components/film/CommentSection'
import { useFilmById, useFilms, useSimilarFilms } from '@/queries/film.queries'
import { getRelatedFilms } from '@/queries/search.queries'
import { useWatchlist } from '@/hooks/useWatchlist'
import { useContinueWatching } from '@/hooks/useContinueWatching'

export const Route = createFileRoute('/(public)/movies/$id/')({
    component: MovieDetailPage,
})

function MovieDetailPage() {
    const { id } = Route.useParams()
    const pageRef = useRef<HTMLDivElement>(null)
    const [isTrailerOpen, setIsTrailerOpen] = useState(false)
    const [isMovieOpen, setIsMovieOpen] = useState(false)

    const { data: film, isLoading, isError } = useFilmById(id)
    const { data: similarFilms = [] } = useSimilarFilms(id)
    const { toggleWatchlist, isInWatchlist } = useWatchlist()
    const { addToHistory } = useContinueWatching()
    
    const inWatchlist = film ? isInWatchlist(film.id) : false

    if (isLoading) {
        return (
            <div>
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        height: '100vh',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '12px',
                        letterSpacing: '0.2em',
                        color: 'var(--color-text-muted)',
                    }}
                >
                    LOADING...
                </div>
            </div>
        )
    }

    if (isError || !film) {
        return (
            <div
                style={{
                    height: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '24px',
                }}
            >
                <p
                    style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '12px',
                        letterSpacing: '0.2em',
                        textTransform: 'uppercase',
                        color: 'var(--color-accent)',
                    }}
                >
                    404 — Film Not Found
                </p>
                <Link to="/movies" className="btn-outline">
                    ← Back to Movies
                </Link>
            </div>
        )
    }

    return (
        <div ref={pageRef}>
            {/* Backdrop */}
            <div className="movie-backdrop">
                <img src={film.backdropPath} alt={`${film.title} backdrop`} />
                <div className="movie-backdrop-overlay" />
            </div>

            {/* Detail layout */}
            <section className="movie-detail">
                {/* Poster */}
                <div className="movie-poster reveal-scale">
                    <img src={film.posterPath} alt={`${film.title} poster`} />
                </div>

                {/* Info */}
                <article>
                    {/* Genre tags */}
                    <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }} className="reveal">
                        {film.genres.map((g) => (
                            <FilmBadge key={g.id} variant="genre" label={g.name} />
                        ))}
                    </div>

                    <h1 className="movie-info-title reveal stagger-2">{film.title}</h1>

                    <p className="movie-info-meta reveal stagger-3">
                        {film.director} · {film.releaseDate} · {film.runtime} MIN
                    </p>

                    <p className="movie-info-rating reveal stagger-4">
                        <FilmBadge variant="rating" rating={film.voteAverage} showMax size="lg" />
                    </p>

                    <p className="movie-info-overview reveal stagger-5">{film.overview}</p>

                    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }} className="reveal stagger-6">
                        <button
                            onClick={() => {
                                setIsMovieOpen(true)
                                if (film) addToHistory(film)
                            }}
                            className="btn-primary"
                            style={{ background: 'var(--color-accent)', color: 'var(--color-bg)', fontWeight: 'bold' }}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '4px' }}>
                                <path d="M8 5v14l11-7z" />
                            </svg>
                            WATCH NOW
                        </button>
                        <button
                            onClick={() => setIsTrailerOpen(true)}
                            className="btn-outline"
                        >
                            TRAILER
                        </button>
                        <button
                            onClick={() => toggleWatchlist(film)}
                            className={inWatchlist ? "btn-primary" : "btn-outline"}
                            style={inWatchlist ? { background: 'var(--color-accent)', border: 'none', color: 'var(--color-bg)' } : {}}
                        >
                            {inWatchlist ? '✓ IN WATCHLIST' : '+ WATCHLIST'}
                        </button>
                    </div>
                </article>
            </section>

            {/* Trailer embed */}
            {film.trailerKey && (
                <section className="section" style={{ paddingTop: '64px' }}>
                    <div style={{ marginBottom: '24px' }} className="reveal">
                        <p className="section-label">Official Trailer</p>
                    </div>
                    <div className="reveal stagger-2">
                        <FilmPlayer
                            trailerKey={film.trailerKey}
                            title={film.title}
                            posterPath={film.posterPath}
                        />
                    </div>
                </section>
            )}

            {/* Similar Films (AI Recommendations) */}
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

            {/* Discussion */}
            <CommentSection filmId={film.id} />

            {/* Footer */}
            <footer className="footer reveal">
                <div className="footer-bottom">
                    <p className="footer-copy">&copy; 2024 FilmAddict. All rights reserved.</p>
                    <Link to="/movies" className="footer-copy" style={{ color: 'var(--color-accent)' }}>
                        ← Back to Movies
                    </Link>
                </div>
            </footer>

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

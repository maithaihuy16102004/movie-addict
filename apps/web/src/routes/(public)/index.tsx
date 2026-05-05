import { useRef } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { FilmCard } from '@/components/film/FilmCard'
import { useFeaturedFilms, useTrendingFilms, useGenres } from '@/queries/film.queries'
import { useContinueWatching } from '@/hooks/useContinueWatching'

export const Route = createFileRoute('/(public)/')({
    component: HomePage,
})

function HomePage() {
    const pageRef = useRef<HTMLDivElement>(null)

    const { data: featuredData, isLoading: featuredLoading } = useFeaturedFilms()
    const { data: trendingData, isLoading: trendingLoading } = useTrendingFilms()
    const { data: genresData } = useGenres()
    const { history } = useContinueWatching()

    const featuredFilms = featuredData?.slice(1, 5) || []
    const nowShowing = trendingData?.slice(0, 10) || []
    const genres = genresData?.slice(0, 8) || []

    if (featuredLoading || trendingLoading) {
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

    return (
        <div ref={pageRef}>
            {/* Featured Section — asymmetric grid */}
            <section className="section">
                <div className="section-header reveal">
                    <div>
                        <p className="section-label">Curated Selection</p>
                        <h2 className="section-title">Featured Tonight</h2>
                    </div>
                    <Link to="/movies" className="section-link">View All →</Link>
                </div>

                <div className="featured-grid">
                    {featuredFilms.map((film, i) => (
                        <FilmCard key={film.id} film={film} staggerIndex={i} />
                    ))}
                </div>
            </section>
            
            {/* Continue Watching Section */}
            {history.length > 0 && (
                <section className="section">
                    <div className="section-header reveal">
                        <div>
                            <p className="section-label">Resume Playing</p>
                            <h2 className="section-title">Continue Watching</h2>
                        </div>
                    </div>
                    <div className="films-grid">
                        {history.map((item, i) => (
                            <FilmCard key={item.film.id} film={item.film} staggerIndex={i} />
                        ))}
                    </div>
                </section>
            )}

            <div className="divider" style={{ margin: '0 48px' }} />

            <div className="divider" style={{ margin: '0 48px' }} />

            {/* Now Showing — full grid */}
            <section className="section">
                <div className="section-header reveal">
                    <div>
                        <p className="section-label">In Cinemas</p>
                        <h2 className="section-title">Now Showing</h2>
                    </div>
                    <Link to="/movies" className="section-link">Browse All →</Link>
                </div>

                <div className="films-grid">
                    {nowShowing.map((film, i) => (
                        <FilmCard key={film.id} film={film} staggerIndex={i % 5} />
                    ))}
                </div>
            </section>

            <div className="divider" style={{ margin: '0 48px' }} />

            {/* Trending Charts Section */}
            <section className="section">
                <div className="section-header reveal">
                    <div>
                        <p className="section-label">Performance Charts</p>
                        <h2 className="section-title">Top Trending Charts</h2>
                    </div>
                </div>

                <div className="trending-chart-list">
                    {nowShowing.slice(0, 5).map((film, i) => (
                        <div key={film.id} className="chart-item reveal" style={{ display: 'flex', alignItems: 'center', gap: '32px', padding: '24px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                            <span style={{ fontSize: '48px', fontFamily: 'var(--font-display)', opacity: 0.1, minWidth: '60px' }}>0{i + 1}</span>
                            <img src={film.posterPath} alt="" style={{ width: '80px', height: '120px', objectFit: 'cover', borderRadius: '4px' }} />
                            <div style={{ flex: 1 }}>
                                <h3 style={{ margin: 0, fontSize: '24px' }}>{film.title}</h3>
                                <p style={{ margin: '8px 0', color: 'var(--color-text-muted)', fontSize: '14px' }}>{film.releaseDate} · {film.runtime}min</p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <div style={{ height: '4px', background: 'var(--color-accent)', width: `${film.voteAverage * 10}%`, borderRadius: '2px' }} />
                                    <span style={{ fontSize: '12px', color: 'var(--color-accent)' }}>{film.voteAverage}</span>
                                </div>
                            </div>
                            <Link to="/movies/$id" params={{ id: film.id.toString() }} className="btn-outline" style={{ padding: '8px 24px' }}>DETAILS</Link>
                        </div>
                    ))}
                </div>
            </section>

            <div className="divider" style={{ margin: '0 48px' }} />

            {/* Genre Strip */}
            <section className="section">
                <div className="reveal" style={{ marginBottom: '32px' }}>
                    <p className="section-label">Explore by Genre</p>
                    <h2 className="section-title">Browse Categories</h2>
                </div>

                <div className="genre-strip">
                    {genres.map((genre) => (
                        <Link
                            key={genre.id}
                            to="/genres/$slug"
                            params={{ slug: genre.id.toString() }}
                            className="genre-strip-item"
                        >
                            {genre.name}
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    )
}

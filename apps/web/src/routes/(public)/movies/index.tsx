import { useRef } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { z } from 'zod'
import { FilmCard } from '@/components/film/FilmCard'
import { useFilms, useGenres, filterFilmsByGenre } from '@/queries/film.queries'

const moviesSearchSchema = z.object({
    genre: z.number().optional(),
    year: z.number().optional(),
    rating: z.number().optional(),
})

export const Route = createFileRoute('/(public)/movies/')({
    validateSearch: moviesSearchSchema,
    component: MoviesPage,
})

function MoviesPage() {
    const { 
        genre: activeGenreId = 0, 
        year: activeYear, 
        rating: minRating = 0 
    } = Route.useSearch()
    const pageRef = useRef<HTMLDivElement>(null)

    const { data: filmsData, isLoading: filmsLoading } = useFilms()
    const { data: genresData, isLoading: genresLoading } = useGenres()

    const films = filmsData?.films || []
    const genres = [{ id: 0, name: 'All' }, ...(genresData || [])]
    
    let filteredFilms = filterFilmsByGenre(films, activeGenreId)
    
    if (activeYear) {
        filteredFilms = filteredFilms.filter(f => f.releaseDate.startsWith(activeYear.toString()))
    }
    
    if (minRating > 0) {
        filteredFilms = filteredFilms.filter(f => Number(f.voteAverage) >= minRating)
    }

    if (filmsLoading || genresLoading) {
        return (
            <div ref={pageRef} style={{ paddingTop: '96px' }}>
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        height: '50vh',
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
        <div ref={pageRef} style={{ paddingTop: '96px' }}>
            {/* Page header */}
            <header className="section" style={{ paddingBottom: '24px' }}>
                <p className="section-label reveal">The Collection</p>
                <h1
                    className="reveal stagger-2"
                    style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(48px, 7vw, 96px)',
                        fontWeight: 300,
                        lineHeight: 1,
                        color: 'var(--color-text)',
                        marginBottom: '48px',
                    }}
                >
                    All Films
                </h1>

                {/* Genre Filter */}
                <div className="genre-strip reveal stagger-3" style={{ marginBottom: '24px' }}>
                    {genres.map((genre) => (
                        <Link
                            key={genre.id}
                            to="/movies"
                            search={(prev) => ({ ...prev, genre: genre.id === 0 ? undefined : genre.id })}
                            className={`genre-strip-item ${activeGenreId === genre.id || (genre.id === 0 && !activeGenreId) ? 'active' : ''}`}
                        >
                            {genre.name}
                        </Link>
                    ))}
                </div>

                {/* Year & Rating Filters */}
                <div className="reveal stagger-4" style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)' }}>YEAR:</span>
                        <select 
                            value={activeYear || ''} 
                            onChange={(e) => {
                                const val = e.target.value ? Number(e.target.value) : undefined
                                Route.navigate({ search: (prev) => ({ ...prev, year: val }) })
                            }}
                            style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '4px 8px', borderRadius: '4px', outline: 'none' }}
                        >
                            <option value="">Any</option>
                            {[2024, 2023, 2022, 2021, 2020].map(y => <option key={y} value={y}>{y}</option>)}
                        </select>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)' }}>MIN RATING:</span>
                        <input 
                            type="range" min="0" max="10" step="0.5" 
                            value={minRating} 
                            onChange={(e) => {
                                const val = Number(e.target.value)
                                Route.navigate({ search: (prev) => ({ ...prev, rating: val > 0 ? val : undefined }) })
                            }}
                            style={{ accentColor: 'var(--color-accent)' }}
                        />
                        <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--color-accent)' }}>{minRating}</span>
                    </div>
                </div>
            </header>

            <div className="divider" style={{ margin: '0 48px 48px' }} />

            {/* Film Grid */}
            <main className="section" style={{ paddingTop: 0 }}>
                {filteredFilms.length === 0 ? (
                    <p
                        style={{
                            fontFamily: 'var(--font-mono)',
                            color: 'var(--color-text-muted)',
                            fontSize: '13px',
                            letterSpacing: '0.1em',
                            textAlign: 'center',
                            padding: '80px 0',
                        }}
                    >
                        NO FILMS FOUND IN THIS GENRE
                    </p>
                ) : (
                    <div className="films-grid">
                        {filteredFilms.map((film, i) => (
                            <FilmCard key={film.id} film={film} staggerIndex={i % 5} />
                        ))}
                    </div>
                )}
            </main>
        </div>
    )
}

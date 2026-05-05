import { useRef } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { GenreCard } from '@/components/film/GenreCard'
import { SkeletonGrid } from '@/components/ui/Skeleton'
import { useGenres } from '@/queries/film.queries'
import styles from './genres.module.css'

export const Route = createFileRoute('/(public)/genres/')({
    component: GenresPage,
})

function GenresPage() {
    const pageRef = useRef<HTMLDivElement>(null)
    const { data: genres, isLoading, error, isError } = useGenres()

    if (isLoading) {
        return (
            <div ref={pageRef} style={{ paddingTop: '96px' }}>
                <div className="section">
                    <p className="section-label reveal">Categories</p>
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
                        Explore by Genre
                    </h1>
                </div>
                <div className="section" style={{ paddingTop: 0 }}>
                    <SkeletonGrid count={8} />
                </div>
            </div>
        )
    }

    if (isError || !genres) {
        return (
            <div ref={pageRef} style={{ paddingTop: '96px' }}>
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        height: '50vh',
                        gap: '16px',
                    }}
                >
                    <p
                        style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '12px',
                            letterSpacing: '0.2em',
                            color: 'var(--color-accent-2)',
                        }}
                    >
                        ERROR LOADING GENRES
                    </p>
                    <p
                        style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: '14px',
                            color: 'var(--color-text-muted)',
                        }}
                    >
                        {error instanceof Error ? error.message : 'Something went wrong'}
                    </p>
                </div>
            </div>
        )
    }

    if (genres.length === 0) {
        return (
            <div ref={pageRef} style={{ paddingTop: '96px' }}>
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        height: '50vh',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '13px',
                        letterSpacing: '0.1em',
                        color: 'var(--color-text-muted)',
                    }}
                >
                    NO GENRES FOUND
                </div>
            </div>
        )
    }

    // Featured genre: first genre gets large card
    const featuredGenre = genres[0]
    const regularGenres = genres.slice(1)

    return (
        <div ref={pageRef} style={{ paddingTop: '96px' }}>
            {/* Page header */}
            <header className="section" style={{ paddingBottom: '24px' }}>
                <p className="section-label reveal">Categories</p>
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
                    Explore by Genre
                </h1>
            </header>

            <div className="section" style={{ paddingTop: 0 }}>
                {/* Asymmetric grid layout */}
                <div className={styles.grid}>
                    {/* Featured genre - large card (2x height) */}
                    <div className={`${styles.featured} reveal stagger-1`}>
                        <GenreCard
                            genre={featuredGenre}
                            featured={true}
                            index={0}
                        />
                    </div>

                    {/* Regular genres - smaller cards */}
                    {regularGenres.map((genre, index) => (
                        <div
                            key={genre.id}
                            className={`reveal stagger-${Math.min(index + 2, 5)}`}
                        >
                            <GenreCard
                                genre={genre}
                                index={index + 1}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

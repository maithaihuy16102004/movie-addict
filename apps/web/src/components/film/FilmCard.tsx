import { useRef } from 'react'
import { Link } from '@tanstack/react-router'
import type { Film } from '@/types/film.types'
import { FilmBadge } from './FilmBadge'

interface FilmCardProps {
    film: Film
    className?: string
    staggerIndex?: number
    onClick?: () => void
}

export function FilmCard({ film, className = '', staggerIndex = 0, onClick }: FilmCardProps) {
    const ref = useRef<HTMLAnchorElement>(null)

    const staggerClass = staggerIndex < 6 ? `stagger-${staggerIndex + 1}` : ''

    return (
        <Link
            to="/movies/$id"
            params={{ id: String(film.id) }}
            ref={ref}
            className={`film-card reveal ${staggerClass} ${className}`}
            onClick={onClick}
            aria-label={`Watch ${film.title}`}
        >
            <img
                src={film.posterPath}
                alt={`${film.title} poster`}
                loading="lazy"
            />
            <div className="film-card-overlay" />
            <div className="film-card-info">
                <h3
                    style={{
                        fontFamily: 'var(--font-display)',
                        fontStyle: 'italic',
                        fontSize: 'clamp(16px, 2vw, 22px)',
                        fontWeight: 400,
                        color: 'var(--color-text)',
                        marginBottom: '6px',
                        lineHeight: 1.1,
                    }}
                >
                    {film.title}
                </h3>
                <p
                    style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '10px',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: 'var(--color-text-muted)',
                        marginBottom: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                    }}
                >
                    {film.releaseDate} · {film.runtime}MIN · <FilmBadge variant="rating" rating={film.voteAverage} size="sm" />
                </p>
                <span
                    style={{
                        fontFamily: 'var(--font-ui)',
                        fontSize: '12px',
                        letterSpacing: '0.15em',
                        color: 'var(--color-accent)',
                    }}
                >
                    WATCH NOW →
                </span>
            </div>
        </Link>
    )
}

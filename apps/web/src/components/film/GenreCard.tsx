import { Link } from '@tanstack/react-router'
import type { Genre } from '@/types/film.types'
import styles from './GenreCard.module.css'

interface GenreCardProps {
    genre: Genre
    featured?: boolean
    index?: number
}

function getGenreGradient(id: number): string {
    const hues = [0, 30, 60, 120, 180, 210, 240, 270, 300, 330]
    const hue = hues[id % hues.length]
    return `linear-gradient(135deg, hsl(${hue}, 40%, 15%) 0%, hsl(${hue + 30}, 50%, 10%) 100%)`
}

export function GenreCard({ genre, featured = false, index = 0 }: GenreCardProps) {
    const gradient = getGenreGradient(genre.id)
    const staggerDelay = index * 100

    return (
        <Link
            to="/genres/$slug"
            params={{ slug: genre.id.toString() }}
            className={`${styles.card} ${featured ? styles.featured : ''}`}
            style={{ '--stagger-delay': `${staggerDelay}ms` } as React.CSSProperties}
            aria-label={`Explore ${genre.name} genre`}
        >
            <div className={styles.poster} style={{ background: gradient }}>
                <div className={styles.overlay}>
                    <h3 className={styles.name}>{genre.name}</h3>
                </div>
            </div>
        </Link>
    )
}

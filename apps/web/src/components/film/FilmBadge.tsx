import type { CSSProperties } from 'react'

export type BadgeVariant = 'genre' | 'rating'
export type RatingSize = 'sm' | 'md' | 'lg'
export type GenreVariant = 'default' | 'clickable' | 'active'

export interface FilmBadgeProps {
    variant: BadgeVariant
    label?: string
    rating?: number
    showMax?: boolean
    size?: RatingSize
    active?: boolean
    onClick?: () => void
    className?: string
    style?: CSSProperties
}

const RATING_SIZE_MAP: Record<RatingSize, number> = {
    sm: 10,
    md: 12,
    lg: 28,
}

function getRatingColor(rating: number): string {
    if (rating >= 7.0) return 'var(--color-accent)'
    if (rating >= 5.0) return 'var(--color-text)'
    return 'var(--color-accent-2)'
}

export function FilmBadge({
    variant,
    label,
    rating = 0,
    showMax = false,
    size = 'md',
    active = false,
    onClick,
    className = '',
    style,
}: FilmBadgeProps) {
    if (variant === 'rating') {
        const fontSize = RATING_SIZE_MAP[size]
        const color = getRatingColor(rating)
        const formattedRating = rating.toFixed(1)

        const containerStyle: CSSProperties = {
            display: 'inline-flex',
            alignItems: 'center',
            gap: '2px',
            fontFamily: 'var(--font-mono)',
            fontSize: `${fontSize}px`,
            color,
            lineHeight: 1,
            ...style,
        }

        const maxStyle: CSSProperties = {
            fontFamily: 'var(--font-mono)',
            fontSize: '12px',
            color: 'var(--color-text-muted)',
            marginLeft: '2px',
        }

        return (
            <span
                className={`rating-badge rating-badge--${size} ${className}`.trim()}
                style={containerStyle}
                aria-label={`Rating: ${formattedRating} out of 10`}
            >
                ★ {formattedRating}
                {showMax && <span style={maxStyle}>/ 10</span>}
            </span>
        )
    }

    // Genre variant
    const isClickable = typeof onClick === 'function'

    const combinedClassName = [
        'genre-tag',
        active ? 'genre-tag--active' : '',
        isClickable ? 'genre-tag--clickable' : '',
        className,
    ]
        .filter(Boolean)
        .join(' ')

    const activeStyle: CSSProperties = active
        ? {
            borderColor: 'var(--color-accent)',
            color: 'var(--color-accent)',
            background: 'rgba(200, 169, 110, 0.06)',
        }
        : {}

    const handleKeyDown = (e: React.KeyboardEvent<HTMLSpanElement>) => {
        if (isClickable && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault()
            onClick?.()
        }
    }

    return (
        <span
            className={combinedClassName}
            style={{ ...activeStyle, ...style }}
            onClick={isClickable ? onClick : undefined}
            onKeyDown={isClickable ? handleKeyDown : undefined}
            role={isClickable ? 'button' : undefined}
            tabIndex={isClickable ? 0 : undefined}
            aria-label={isClickable ? `Filter by ${label}` : undefined}
        >
            {label}
        </span>
    )
}

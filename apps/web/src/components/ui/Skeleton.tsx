import styles from './Skeleton.module.css'

interface SkeletonProps {
    className?: string
    width?: string | number
    height?: string | number
    style?: React.CSSProperties
    variant?: 'rectangular' | 'circular' | 'text'
}

export function Skeleton({
    className = '',
    width,
    height,
    style: propStyle,
    variant = 'rectangular',
}: SkeletonProps) {
    const style: React.CSSProperties = { ...propStyle }
    if (width) style.width = width
    if (height) style.height = height

    const classNames = [
        styles.skeleton,
        styles[`skeleton--${variant}`],
        className,
    ].filter(Boolean).join(' ')

    return (
        <div
            className={classNames}
            style={style}
            aria-hidden="true"
        />
    )
}

export function SkeletonCard() {
    return (
        <div className="skeleton-card">
            <Skeleton height="0" style={{ paddingBottom: '150%' }} variant="rectangular" />
            <div style={{ padding: '12px 0' }}>
                <Skeleton height="16px" width="80%" variant="text" />
                <Skeleton height="12px" width="60%" variant="text" style={{ marginTop: '8px' }} />
            </div>
        </div>
    )
}

export function SkeletonGrid({ count = 6 }: { count?: number }) {
    return (
        <div className="films-grid">
            {Array.from({ length: count }, (_, i) => (
                <SkeletonCard key={i} />
            ))}
        </div>
    )
}

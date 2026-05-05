import { createFileRoute } from '@tanstack/react-router'
import { useGenres } from '@/queries/film.queries'

export const Route = createFileRoute('/(public)/genres/$slug/')({
    component: GenreDetailPage,
})

function GenreDetailPage() {
    const { slug } = Route.useParams()
    const { data: genres } = useGenres()

    const genre = genres?.find(g => g.id.toString() === slug)

    if (!genre) {
        return (
            <div style={{ paddingTop: '96px', textAlign: 'center' }}>
                <p
                    style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '13px',
                        letterSpacing: '0.1em',
                        color: 'var(--color-text-muted)',
                    }}
                >
                    GENRE NOT FOUND
                </p>
            </div>
        )
    }

    return (
        <div style={{ paddingTop: '96px' }}>
            <div className="section">
                <h1
                    style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(48px, 7vw, 96px)',
                        fontWeight: 300,
                        lineHeight: 1,
                        color: 'var(--color-text)',
                    }}
                >
                    {genre.name}
                </h1>
                <p
                    style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '12px',
                        letterSpacing: '0.2em',
                        color: 'var(--color-text-muted)',
                        marginTop: '16px',
                    }}
                >
                    GENRE DETAIL PAGE — COMING SOON
                </p>
            </div>
        </div>
    )
}

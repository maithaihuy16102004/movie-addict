import { useState } from 'react'
import { motion } from 'framer-motion'

interface MovieEmbedPlayerProps {
    tmdbId: number
    title: string
    className?: string
}

export function MovieEmbedPlayer({ tmdbId, title, className = '' }: MovieEmbedPlayerProps) {
    const [isLoading, setIsLoading] = useState(true)

    const embedUrl = `https://vidsrc-embed.ru/embed/movie/${tmdbId}`

    return (
        <div
            className={`movie-embed-container ${className}`}
            style={{
                position: 'relative',
                width: '100%',
                aspectRatio: '16/9',
                background: '#000',
                borderRadius: 'var(--radius-sm)',
                overflow: 'hidden',
                boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
            }}
        >
            {isLoading && (
                <div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 2,
                        background: 'var(--color-bg)',
                        gap: '16px',
                    }}
                >
                    <div className="loader" style={{ 
                        width: '40px', 
                        height: '40px', 
                        border: '2px solid var(--color-border)', 
                        borderTopColor: 'var(--color-accent)',
                        borderRadius: '50%',
                        animation: 'spin 1s linear infinite'
                    }} />
                    <p style={{ 
                        fontFamily: 'var(--font-mono)', 
                        fontSize: '11px', 
                        color: 'var(--color-text-muted)',
                        letterSpacing: '0.2em'
                    }}>
                        PREPARING CINEMA EXPERIENCE...
                    </p>
                </div>
            )}

            <iframe
                src={embedUrl}
                style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    border: 'none',
                    opacity: isLoading ? 0 : 1,
                    transition: 'opacity 0.5s ease',
                }}
                allowFullScreen
                allow="autoplay; encrypted-media"
                onLoad={() => setIsLoading(false)}
                title={`Watch ${title}`}
            />
            
            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
            `}} />
        </div>
    )
}

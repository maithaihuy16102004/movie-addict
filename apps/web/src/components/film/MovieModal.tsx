import { motion, AnimatePresence } from 'framer-motion'
import { MovieEmbedPlayer } from './MovieEmbedPlayer'

interface MovieModalProps {
    isOpen: boolean
    onClose: () => void
    tmdbId: number
    title: string
}

export function MovieModal({ isOpen, onClose, tmdbId, title }: MovieModalProps) {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{
                        position: 'fixed',
                        inset: 0,
                        zIndex: 3000,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: 'rgba(0, 0, 0, 0.98)',
                        backdropFilter: 'blur(20px)',
                        padding: '0',
                    }}
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 20, opacity: 0 }}
                        style={{
                            width: '100%',
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            position: 'relative',
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header controls */}
                        <div style={{
                            position: 'absolute',
                            top: '0',
                            left: '0',
                            right: '0',
                            padding: '24px 48px',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            background: 'linear-gradient(to bottom, rgba(0,0,0,0.8), transparent)',
                            zIndex: 10,
                        }}>
                            <div>
                                <p style={{ 
                                    fontFamily: 'var(--font-mono)', 
                                    fontSize: '10px', 
                                    color: 'var(--color-accent)', 
                                    letterSpacing: '0.3em',
                                    marginBottom: '4px'
                                }}>NOW WATCHING</p>
                                <h2 style={{ 
                                    fontFamily: 'var(--font-display)', 
                                    fontSize: '24px', 
                                    margin: 0,
                                    color: '#fff'
                                }}>{title}</h2>
                            </div>

                            <button
                                onClick={onClose}
                                style={{
                                    background: 'rgba(255,255,255,0.05)',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    color: '#fff',
                                    padding: '12px 24px',
                                    borderRadius: '100px',
                                    cursor: 'pointer',
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '11px',
                                    letterSpacing: '0.1em',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    transition: 'all 0.3s ease',
                                }}
                                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
                                onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.05)')}
                            >
                                EXIT CINEMA
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                </svg>
                            </button>
                        </div>

                        <MovieEmbedPlayer tmdbId={tmdbId} title={title} className="full-screen-player" />
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

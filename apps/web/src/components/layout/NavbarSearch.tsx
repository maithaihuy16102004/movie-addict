import { useState, useEffect, useRef, memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSearchFilms } from '@/queries/search.queries'
import { useDebounce } from '@/hooks/useDebounce'
import { Link } from '@tanstack/react-router'
import { FilmBadge } from '@/components/film/FilmBadge'

export const NavbarSearch = memo(function NavbarSearch() {
    const [isExpanded, setIsExpanded] = useState(false)
    const [searchTerm, setSearchTerm] = useState('')
    const [region, setRegion] = useState<string>('')
    const debouncedSearchTerm = useDebounce(searchTerm, 300)
    const containerRef = useRef<HTMLDivElement>(null)
    const inputRef = useRef<HTMLInputElement>(null)

    const { data: films = [], isLoading } = useSearchFilms(debouncedSearchTerm, region)

    // Close when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsExpanded(false)
                setSearchTerm('')
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    const regions = [
        { code: '', label: 'ALL' },
        { code: 'VN', label: 'VN' },
        { code: 'US', label: 'US' },
        { code: 'KR', label: 'KR' },
        { code: 'JP', label: 'JP' }
    ]

    return (
        <div ref={containerRef} style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '8px' }}>
            {isExpanded && (
                <div style={{ display: 'flex', gap: '4px', background: 'rgba(255,255,255,0.03)', padding: '2px', borderRadius: '100px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    {regions.map(r => (
                        <button
                            key={r.code}
                            onClick={() => setRegion(r.code)}
                            style={{
                                padding: '4px 8px',
                                borderRadius: '100px',
                                border: 'none',
                                background: region === r.code ? 'var(--color-accent)' : 'transparent',
                                color: region === r.code ? '#000' : 'rgba(255,255,255,0.4)',
                                fontSize: '8px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                transition: 'all 0.2s'
                            }}
                        >
                            {r.label}
                        </button>
                    ))}
                </div>
            )}

            <motion.div
                initial={false}
                animate={{ width: isExpanded ? '200px' : '44px' }}
                style={{
                    height: '40px',
                    background: 'rgba(255,255,255,0.05)',
                    borderRadius: '100px',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0 12px',
                    overflow: 'hidden',
                    border: '1px solid rgba(255,255,255,0.1)',
                    cursor: isExpanded ? 'default' : 'pointer',
                }}
                onClick={() => {
                    if (!isExpanded) {
                        setIsExpanded(true)
                        setTimeout(() => inputRef.current?.focus(), 100)
                    }
                }}
            >
                <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flexShrink: 0, color: 'var(--color-text-muted)' }}
                >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>

                <input
                    ref={inputRef}
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="SEARCH..."
                    style={{
                        background: 'none',
                        border: 'none',
                        outline: 'none',
                        color: '#fff',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '10px',
                        letterSpacing: '0.1em',
                        width: '100%',
                        marginLeft: '12px',
                        opacity: isExpanded ? 1 : 0,
                    }}
                />
            </motion.div>

            {/* Dropdown Results */}
            <AnimatePresence>
                {isExpanded && debouncedSearchTerm && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        style={{
                            position: 'absolute',
                            top: '52px',
                            right: '0',
                            width: '320px',
                            background: 'rgba(10, 10, 10, 0.95)',
                            backdropFilter: 'blur(32px)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '16px',
                            boxShadow: '0 32px 64px rgba(0,0,0,0.8)',
                            overflow: 'hidden',
                            zIndex: 10000,
                        }}
                    >
                        <div style={{ maxHeight: '450px', overflowY: 'auto', padding: '12px' }} className="no-scrollbar">
                            {isLoading ? (
                                <div style={{ padding: '40px 20px', textAlign: 'center' }}>
                                    <span className="text-[10px] font-mono text-white/20 uppercase tracking-[0.3em] animate-pulse">Scanning Archive...</span>
                                </div>
                            ) : films.length > 0 ? (
                                <div className="flex flex-col gap-2">
                                    {films.slice(0, 6).map((film) => (
                                        <Link
                                            key={film.id}
                                            to="/movie/$id"
                                            params={{ id: String(film.id) }}
                                            onClick={() => {
                                                setIsExpanded(false)
                                                setSearchTerm('')
                                            }}
                                            style={{
                                                display: 'flex',
                                                gap: '16px',
                                                padding: '8px',
                                                borderRadius: '12px',
                                                transition: 'all 0.3s ease',
                                                textDecoration: 'none',
                                            }}
                                            onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.05)')}
                                            onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                                        >
                                            <div style={{ width: '44px', height: '64px', borderRadius: '6px', overflow: 'hidden', flexShrink: 0, border: '1px solid rgba(255,255,255,0.05)' }}>
                                                <img
                                                    src={film.posterPath}
                                                    alt=""
                                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                                />
                                            </div>
                                            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', flex: 1, minWidth: 0 }}>
                                                <h4 style={{ margin: 0, fontSize: '13px', color: '#fff', fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{film.title}</h4>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                                                    <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', fontFamily: 'var(--font-mono)' }}>{film.releaseDate.split('-')[0]}</span>
                                                    <span style={{ width: '3px', height: '3px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)' }} />
                                                    <span style={{ fontSize: '10px', color: 'var(--color-accent)', fontWeight: 'bold' }}>★ {film.voteAverage.toFixed(1)}</span>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            ) : (
                                <div style={{ padding: '40px 20px', textAlign: 'center' }}>
                                    <p className="text-[10px] font-mono text-white/20 uppercase tracking-widest m-0">No matches found</p>
                                </div>
                            )}
                        </div>
                        {films.length > 6 && (
                            <Link
                                to="/search"
                                search={{ q: searchTerm }}
                                onClick={() => setIsExpanded(false)}
                                style={{
                                    display: 'block',
                                    padding: '16px',
                                    textAlign: 'center',
                                    fontSize: '10px',
                                    fontFamily: 'var(--font-mono)',
                                    color: 'var(--color-accent)',
                                    background: 'rgba(255,255,255,0.02)',
                                    borderTop: '1px solid rgba(255,255,255,0.05)',
                                    textDecoration: 'none',
                                    fontWeight: 'bold',
                                    letterSpacing: '0.1em'
                                }}
                            >
                                VIEW ALL RESULTS
                            </Link>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
})

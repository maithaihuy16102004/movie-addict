import { useState, useEffect, useCallback } from 'react'
import { Link, useRouterState } from '@tanstack/react-router'
import { useUIStore } from '@/stores/ui.store'
import { useAuthStore } from '@/stores/auth.store'
import { NavbarSearch } from './NavbarSearch'
import { LiveClock } from '@/components/common/LiveClock'

const NAV_LINKS = [
    { to: '/', label: 'HOME' },
    { to: '/movies', label: 'MOVIES' },
    { to: '/genres', label: 'GENRES' },
    { to: '/dashboard', label: 'DASHBOARD' },
    { to: '/about', label: 'ABOUT' },
]

export function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const { isMobileMenuOpen, setMobileMenuOpen } = useUIStore()
    const { user, isAuthenticated } = useAuthStore()
    const routerState = useRouterState()

    const handleScroll = useCallback(() => {
        setScrolled(window.scrollY > 80)
    }, [])

    useEffect(() => {
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [handleScroll])

    useEffect(() => {
        setMobileMenuOpen(false)
    }, [routerState.location.pathname, setMobileMenuOpen])

    useEffect(() => {
        document.body.style.overflow = isMobileMenuOpen ? 'hidden' : ''
        return () => { document.body.style.overflow = '' }
    }, [isMobileMenuOpen])

    return (
        <>
            <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
                <Link to="/" className="navbar-logo">
                    F<span>A</span>
                </Link>

                <ul className="navbar-links">
                    {NAV_LINKS.map((link) => (
                        <li key={link.to}>
                            <Link
                                to={link.to}
                                style={{
                                    color:
                                        routerState.location.pathname === link.to
                                            ? 'var(--color-text)'
                                            : undefined,
                                }}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>

                <div className="navbar-actions">
                    <LiveClock />
                    
                    <NavbarSearch />

                    <Link 
                        to={isAuthenticated ? "/profile" : "/login"}
                        style={{
                            width: '44px',
                            height: '44px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--color-text)',
                            marginLeft: '8px',
                            borderRadius: '50%',
                            background: 'rgba(255,255,255,0.05)',
                            transition: 'all 0.3s ease',
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
                        onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.05)')}
                    >
                        {isAuthenticated && user?.avatarUrl ? (
                            <img 
                                src={user.avatarUrl} 
                                alt={user.username} 
                                style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'cover' }} 
                            />
                        ) : (
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                <circle cx="12" cy="7" r="4"></circle>
                            </svg>
                        )}
                    </Link>
                </div>

                <button
                    className="hamburger"
                    onClick={() => setMobileMenuOpen(true)}
                    aria-label="Open menu"
                >
                    <span />
                    <span />
                    <span />
                </button>
            </nav>

            <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
                <button
                    className="mobile-menu-close"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close menu"
                >
                    ✕
                </button>

                <ul className="mobile-menu-links">
                    {NAV_LINKS.map((link) => (
                        <li key={link.to}>
                            <Link to={link.to}>{link.label}</Link>
                        </li>
                    ))}
                    <li>
                        <NavbarSearch />
                    </li>
                </ul>

                <div style={{ marginTop: '48px' }}>
                    <LiveClock />
                </div>
            </div>
        </>
    )
}

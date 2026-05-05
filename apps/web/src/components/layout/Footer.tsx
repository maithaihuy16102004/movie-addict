import { Link } from '@tanstack/react-router'

export function Footer() {
    return (
        <footer className="footer">
            <div className="footer-top">
                <div>
                    <div className="footer-logo">
                        F<span>A</span>
                    </div>
                    <p className="footer-tagline">"Every frame tells a story."</p>
                </div>
                <ul className="footer-links">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/movies">Movies</Link></li>
                </ul>
            </div>
            <div className="footer-bottom">
                <p className="footer-copy">&copy; 2024 FilmAddict. All rights reserved.</p>
                <p className="footer-copy" style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-text-muted)' }}>
                    DARK &middot; CINEMATIC &middot; MINIMAL
                </p>
            </div>
        </footer>
    )
}

import { useEffect } from 'react'
import { HeadContent, Scripts, createRootRoute, Outlet } from '@tanstack/react-router'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Providers } from '@/components/layout/Providers'
import { AIChat } from '@/components/feedback/AIChat'
import appCss from '@/styles/global.css?url'

const GOOGLE_FONTS_URL =
    'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,700;1,300;1,400;1,700&family=Bebas+Neue&family=DM+Sans:wght@300;400;500&family=JetBrains+Mono:wght@400;500&display=swap'

export const Route = createRootRoute({
    head: () => ({
        meta: [
            { charSet: 'utf-8' },
            { name: 'viewport', content: 'width=device-width, initial-scale=1' },
            { title: 'FilmAddict — Every frame tells a story.' },
            {
                name: 'description',
                content:
                    'FilmAddict is a modern cinematic platform to discover, explore, and watch films. Dark. Immersive. Unforgettable.',
            },
            { name: 'theme-color', content: '#080808' },
        ],
        links: [
            { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
            { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
            { rel: 'stylesheet', href: GOOGLE_FONTS_URL },
            { rel: 'stylesheet', href: appCss },
        ],
    }),
    component: RootComponent,
})

function RootComponent() {
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible')
                    }
                })
            },
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        )

        const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
        reveals.forEach((el) => observer.observe(el))

        return () => observer.disconnect()
    }, [])

    return (
        <>
            <HeadContent />
            <Providers>
                <div className="app-container">
                    <Navbar />
                    <main className="main-content">
                        <Outlet />
                    </main>
                    <Footer />
                    <AIChat />
                </div>
            </Providers>
            <Scripts />
        </>
    )
}

import { useRef, useState, useEffect } from 'react'

interface ScrollRevealOptions {
    threshold?: number
    rootMargin?: string
}

export function useScrollReveal(options: ScrollRevealOptions = {}) {
    const ref = useRef<HTMLElement>(null)
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true)
                    observer.disconnect()
                }
            },
            {
                threshold: options.threshold ?? 0.15,
                rootMargin: options.rootMargin ?? '0px 0px -60px 0px',
            }
        )

        const el = ref.current
        if (el) observer.observe(el)
        return () => observer.disconnect()
    }, [options.threshold, options.rootMargin])

    return [ref, isVisible] as const
}

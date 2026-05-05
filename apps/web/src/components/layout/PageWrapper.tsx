import type { ReactNode } from 'react'

interface PageWrapperProps {
    children: ReactNode
    className?: string
}

export function PageWrapper({ children, className = '' }: PageWrapperProps) {
    return (
        <div className={`section ${className}`}>
            {children}
        </div>
    )
}

interface SectionWrapperProps {
    children: ReactNode
    className?: string
    title?: string
    label?: string
    action?: ReactNode
}

export function SectionWrapper({ children, className = '', title, label, action }: SectionWrapperProps) {
    return (
        <section className={`section ${className}`}>
            {(title || label) && (
                <div className="section-header reveal">
                    <div>
                        {label && <p className="section-label">{label}</p>}
                        {title && <h2 className="section-title">{title}</h2>}
                    </div>
                    {action}
                </div>
            )}
            {children}
        </section>
    )
}

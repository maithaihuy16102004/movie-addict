import { memo, ReactNode } from 'react';

/**
 * MovieList - Netflix-style horizontal row
 */
interface MovieListProps {
    title: string;
    children: ReactNode;
}

export const MovieList = memo(({ title, children }: MovieListProps) => (
    <section className="py-8 px-4 md:px-12">
        <h2 className="text-xl md:text-2xl font-bold text-white/90 mb-6 tracking-tight uppercase border-l-4 border-[var(--color-accent)] pl-4">
            {title}
        </h2>
        <div className="flex gap-4 overflow-x-auto pb-6 no-scrollbar scroll-smooth">
            {children}
        </div>
    </section>
));

/**
 * SkeletonLoader - Shimmering cards
 */
export const SkeletonCard = () => (
    <div className="aspect-[2/3] w-[160px] md:w-[220px] rounded-md bg-white/5 animate-pulse flex-shrink-0" />
);

export const SkeletonRow = ({ title }: { title?: string }) => (
    <section className="py-8 px-4 md:px-12">
        {title && <div className="h-8 w-48 bg-white/5 rounded mb-6 animate-pulse" />}
        <div className="flex gap-4 overflow-hidden">
            {[...Array(6)].map((_, i) => (
                <SkeletonCard key={i} />
            ))}
        </div>
    </section>
);

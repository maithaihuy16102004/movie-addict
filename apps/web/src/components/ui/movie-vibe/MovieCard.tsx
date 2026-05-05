import { memo } from 'react';
import { Link } from '@tanstack/react-router';
import { RatingBadge } from './Badges';
import type { Film } from '@/types/film.types';
import { TMDBImage } from '@/components/common/TMDBImage';

interface MovieCardProps {
    movie: Film;
}

export const MovieCard = memo(({ movie }: MovieCardProps) => {
    return (
        <Link
            to="/movie/$id"
            params={{ id: String(movie.id) }}
            preload="intent"
            className="group relative block aspect-[2/3] overflow-hidden rounded-md bg-zinc-900 transition-all duration-500 hover:scale-105 hover:z-10 shadow-lg hover:shadow-2xl"
        >
            {/* Optimized Image */}
            <TMDBImage
                path={movie.posterPath}
                size="w500"
                alt={movie.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            {/* Hover Content */}
            <div className="absolute inset-x-0 bottom-0 p-4 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <h4 className="text-sm font-bold text-white line-clamp-1 mb-1">{movie.title}</h4>
                <div className="flex items-center gap-3 text-[10px] text-white/60 mb-2">
                    <span>{new Date(movie.releaseDate).getFullYear()}</span>
                    <RatingBadge rating={movie.voteAverage} size="sm" />
                </div>
                <div className="flex gap-2">
                    <div className="w-6 h-6 rounded-full bg-[var(--color-accent)] flex items-center justify-center">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                    </div>
                    <span className="text-[10px] uppercase tracking-tighter self-center font-bold">Watch Now</span>
                </div>
            </div>
        </Link>
    );
});

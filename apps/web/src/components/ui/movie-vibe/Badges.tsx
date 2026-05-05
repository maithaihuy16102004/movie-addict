import { memo } from 'react';

interface GenreTagProps {
    label: string;
    active?: boolean;
    onClick?: () => void;
}

export const GenreTag = memo(({ label, active, onClick }: GenreTagProps) => (
    <span
        onClick={onClick}
        className={`
            px-3 py-1 rounded-full text-[10px] font-mono tracking-widest uppercase transition-all cursor-pointer border
            ${active 
                ? 'bg-[var(--color-accent)] text-black border-[var(--color-accent)] shadow-[0_0_15px_rgba(229,9,20,0.3)]' 
                : 'bg-white/5 text-white/50 border-white/10 hover:border-white/30 hover:text-white'
            }
        `}
    >
        {label}
    </span>
));

interface RatingBadgeProps {
    rating: number;
    size?: 'sm' | 'md' | 'lg';
}

export const RatingBadge = memo(({ rating, size = 'md' }: RatingBadgeProps) => {
    const sizeClasses = {
        sm: 'text-[10px]',
        md: 'text-[12px]',
        lg: 'text-[16px]',
    };

    const colorClass = rating >= 7 ? 'text-[var(--color-accent)]' : 'text-white/60';

    return (
        <span className={`font-mono font-bold flex items-center gap-1 ${sizeClasses[size]} ${colorClass}`}>
            <span className="text-[var(--color-accent)]">★</span> {rating.toFixed(1)}
        </span>
    );
});

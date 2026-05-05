import { memo } from 'react';

type TMDBImageSize = 'w200' | 'w300' | 'w400' | 'w500' | 'w780' | 'original';

interface TMDBImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
    path: string | null | undefined;
    size?: TMDBImageSize;
}

const BASE_IMAGE_URL = 'https://image.tmdb.org/t/p/';

/**
 * Component hiển thị ảnh từ TMDB với kích thước tối ưu
 */
export const TMDBImage = memo(({ path, size = 'w500', alt, className, ...props }: TMDBImageProps) => {
    if (!path) {
        return (
            <div className={`bg-zinc-800 flex items-center justify-center ${className}`}>
                <span className="text-[10px] text-white/20 uppercase font-mono">No Image</span>
            </div>
        );
    }

    const imageUrl = `${BASE_IMAGE_URL}${size}${path}`;

    return (
        <img
            src={imageUrl}
            alt={alt || 'Movie image'}
            className={className}
            loading="lazy"
            {...props}
        />
    );
});

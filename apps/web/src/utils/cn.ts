import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Utility for constructing className strings conditionally.
 * Combines clsx for conditional classes and tailwind-merge for deduplication.
 *
 * @example
 * cn('px-4 py-2', isActive && 'bg-accent', 'px-2') // => 'py-2 bg-accent px-2'
 */
export function cn(...inputs: ClassValue[]): string {
    return twMerge(clsx(inputs))
}

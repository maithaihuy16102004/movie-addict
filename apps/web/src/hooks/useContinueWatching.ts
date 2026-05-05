import { useState, useEffect } from 'react'
import type { Film } from '@/types/film.types'

interface HistoryItem {
    film: Film
    timestamp: number
}

export function useContinueWatching() {
    const [history, setHistory] = useState<HistoryItem[]>([])

    useEffect(() => {
        const saved = localStorage.getItem('filmaddict-history')
        if (saved) {
            try {
                setHistory(JSON.parse(saved))
            } catch (e) {
                console.error('Failed to parse history', e)
            }
        }
    }, [])

    const addToHistory = (film: Film) => {
        setHistory((prev) => {
            // Remove existing entry for same film
            const filtered = prev.filter((item) => item.film.id !== film.id)
            // Add to top
            const updated = [{ film, timestamp: Date.now() }, ...filtered].slice(0, 10)
            localStorage.setItem('filmaddict-history', JSON.stringify(updated))
            return updated
        })
    }

    const clearHistory = () => {
        setHistory([])
        localStorage.removeItem('filmaddict-history')
    }

    return { history, addToHistory, clearHistory }
}

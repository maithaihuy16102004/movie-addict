import { useState, useRef } from 'react'
import { getRouteApi } from '@tanstack/react-router'
import { SectionWrapper } from '@/components/layout/PageWrapper'
import { FilmCard } from '@/components/film/FilmCard'
import { SkeletonGrid } from '@/components/ui/Skeleton'
import { useSearchFilms } from '@/queries/search.queries'
import { useDebounce } from '@/hooks/useDebounce'
import { useQuery } from '@tanstack/react-query'
import { chatService } from '@/services/chat.service'

const routeApi = getRouteApi('/(public)/search/')

export function SearchPage() {
    const { q: initialQuery = '' } = routeApi.useSearch()
    const [searchTerm, setSearchTerm] = useState(initialQuery)
    const debouncedSearchTerm = useDebounce(searchTerm, 300)
    const [aiExplanation, setAiExplanation] = useState<string | null>(null)
    const pageRef = useRef<HTMLDivElement>(null)

    const isAiQuery = debouncedSearchTerm.trim().length > 10 && debouncedSearchTerm.includes(' ')

    const { data: films = [], isLoading: isNormalLoading, isError: isNormalError } = useSearchFilms(
        !isAiQuery ? debouncedSearchTerm : ''
    )

    const { data: aiData, isLoading: isAiLoading } = useQuery({
        queryKey: ['ai-search', debouncedSearchTerm],
        queryFn: async () => {
            const res = await chatService.aiSearch(debouncedSearchTerm)
            setAiExplanation(res.intent?.explanation || null)
            return res.movies || []
        },
        enabled: isAiQuery,
        staleTime: 1000 * 60 * 5,
    })

    const displayFilms = isAiQuery ? (aiData || []) : films
    const isLoading = isAiLoading || isNormalLoading
    const isError = isNormalError

    const navigate = routeApi.useNavigate()

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value
        setSearchTerm(value)
        navigate({
            search: (prev: any) => ({ ...prev, q: value }),
            replace: true,
        })
    }

    return (
        <div ref={pageRef} style={{ paddingTop: '96px' }}>
            <SectionWrapper title="TÌM KIẾM PHIM" label="SEARCH">
                <div className="search-page-input-wrapper">
                    <input
                        type="text"
                        className="search-page-input"
                        placeholder="TÌM KIẾM PHIM..."
                        value={searchTerm}
                        onChange={handleSearchChange}
                        autoFocus
                    />
                </div>

                {isLoading && (
                    <div style={{ marginBottom: '24px' }}>
                        <SkeletonGrid count={9} />
                    </div>
                )}

                {aiExplanation && !isLoading && (
                    <div className="reveal" style={{ 
                        background: 'rgba(229,9,20,0.1)', 
                        border: '1px solid rgba(229,9,20,0.2)', 
                        padding: '12px 20px', 
                        borderRadius: '12px',
                        marginBottom: '32px'
                    }}>
                        <p>{aiExplanation}</p>
                    </div>
                )}

                {!isLoading && !isError && displayFilms.length > 0 && (
                    <div className="films-grid">
                        {displayFilms.map((film, index) => (
                            <FilmCard key={film.id} film={film} staggerIndex={index} />
                        ))}
                    </div>
                )}
            </SectionWrapper>
        </div>
    )
}

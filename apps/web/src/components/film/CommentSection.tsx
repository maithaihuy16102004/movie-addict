import { useState, useEffect, memo } from 'react'

interface Comment {
    id: string
    userId: string
    userName: string
    text: string
    createdAt: number
}

interface CommentSectionProps {
    filmId: number
}

export const CommentSection = memo(function CommentSection({ filmId }: CommentSectionProps) {
    const [comments, setComments] = useState<Comment[]>([])
    const [newComment, setNewComment] = useState('')

    useEffect(() => {
        const saved = localStorage.getItem(`filmaddict-comments-${filmId}`)
        if (saved) {
            setComments(JSON.parse(saved))
        }
    }, [filmId])

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!newComment.trim()) return

        const comment: Comment = {
            id: Date.now().toString(),
            userId: 'guest',
            userName: 'Anonymous Fan',
            text: newComment,
            createdAt: Date.now()
        }

        const updated = [comment, ...comments]
        setComments(updated)
        localStorage.setItem(`filmaddict-comments-${filmId}`, JSON.stringify(updated))
        setNewComment('')
    }

    return (
        <section className="section">
            <div className="section-header">
                <div>
                    <p className="section-label">Discussion</p>
                    <h2 className="section-title">Film Thoughts</h2>
                </div>
            </div>

            <div style={{ maxWidth: '800px' }}>
                <form onSubmit={handleSubmit} style={{ marginBottom: '48px' }}>
                    <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="What did you think of the film?"
                        style={{
                            width: '100%',
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '12px',
                            padding: '24px',
                            color: '#fff',
                            fontFamily: 'inherit',
                            fontSize: '16px',
                            minHeight: '120px',
                            outline: 'none',
                            marginBottom: '16px',
                            resize: 'vertical'
                        }}
                    />
                    <button type="submit" className="btn-primary" style={{ background: 'var(--color-accent)', color: '#000', fontWeight: '600' }}>
                        POST COMMENT
                    </button>
                </form>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                    {comments.length > 0 ? (
                        comments.map(comment => (
                            <div key={comment.id} style={{ display: 'flex', gap: '16px' }}>
                                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--color-accent)', display: 'flex', alignItems: 'center', justifyCenter: 'center', fontSize: '18px', color: '#000', fontWeight: 'bold', justifyContent: 'center' }}>
                                    {comment.userName[0]}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                        <h4 style={{ margin: 0, fontSize: '14px', letterSpacing: '0.05em' }}>{comment.userName}</h4>
                                        <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                                            {new Date(comment.createdAt).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <p style={{ margin: 0, color: 'var(--color-text-muted)', lineHeight: '1.6', fontSize: '15px' }}>{comment.text}</p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p style={{ color: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>NO COMMENTS YET. BE THE FIRST!</p>
                    )}
                </div>
            </div>
        </section>
    )
})

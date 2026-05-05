import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, X, Bot, User, Sparkles } from 'lucide-react'
import { chatService } from '@/services/chat.service'
import { Link } from '@tanstack/react-router'

interface Message {
    id: string
    text: string
    sender: 'user' | 'bot'
    timestamp: Date
    movies?: any[]
}

export function AIChat() {
    const [isOpen, setIsOpen] = useState(false)
    const [message, setMessage] = useState('')
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            text: 'Hello! I am your FilmAddict AI assistant. Ask me anything about movies!',
            sender: 'bot',
            timestamp: new Date(),
        },
    ])
    const [isLoading, setIsLoading] = useState(false)
    const messagesEndRef = useRef<HTMLDivElement>(null)

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }

    useEffect(() => {
        if (isOpen) scrollToBottom()
    }, [messages, isOpen])

    const handleSend = async () => {
        if (!message.trim() || isLoading) return

        const userMsg: Message = {
            id: Date.now().toString(),
            text: message,
            sender: 'user',
            timestamp: new Date(),
        }

        setMessages((prev) => [...prev, userMsg])
        setMessage('')
        setIsLoading(true)

        try {
            const data = await chatService.sendMessage(userMsg.text)
            
            const botMsg: Message = {
                id: (Date.now() + 1).toString(),
                text: data.response,
                sender: 'bot',
                timestamp: new Date(),
                movies: data.movies
            }

            setMessages((prev) => [...prev, botMsg])
        } catch (error) {
            console.error('Chat error:', error)
            const errorMsg: Message = {
                id: (Date.now() + 1).toString(),
                text: "Sorry, I'm having trouble connecting right now. Please try again later.",
                sender: 'bot',
                timestamp: new Date(),
            }
            setMessages((prev) => [...prev, errorMsg])
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <>
            {/* Floating Trigger Button */}
            {!isOpen && (
                <motion.button
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsOpen(true)}
                    className="fixed bottom-8 right-8 w-14 h-14 rounded-full bg-[var(--color-accent)] flex items-center justify-center shadow-[0_8px_32px_rgba(229,9,20,0.3)] z-[9999] cursor-pointer border-none"
                >
                    <Sparkles size={24} color="white" />
                </motion.button>
            )}

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        className="fixed bottom-8 right-8 w-[420px] h-[650px] max-h-[calc(100vh-4rem)] bg-[rgba(10,10,10,0.98)] backdrop-blur-2xl rounded-3xl border border-white/10 shadow-[0_32px_128px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden z-[9999] max-sm:w-[calc(100vw-2rem)] max-sm:right-4 max-sm:bottom-4"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/[0.01]">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--color-accent)] to-red-700 flex items-center justify-center shadow-lg shadow-red-900/20">
                                    <Bot size={22} color="#fff" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-black tracking-widest uppercase m-0 text-white">FilmAddict AI</h3>
                                    <div className="flex items-center gap-1.5 mt-0.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                        <span className="text-[10px] text-green-500 uppercase font-bold tracking-tight">Active Intelligence</span>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="w-10 h-10 rounded-full flex items-center justify-center text-white/40 hover:bg-white/10 hover:text-white transition-all border-none bg-transparent cursor-pointer"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-8 scrollbar-hide">
                            {messages.map((msg) => (
                                <motion.div
                                    key={msg.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                                >
                                    <div className={`flex items-center gap-2 mb-2 px-1 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                                        <div className={`w-7 h-7 rounded-full flex items-center justify-center shadow-sm ${msg.sender === 'user' ? 'bg-white/10' : 'bg-red-600'}`}>
                                            {msg.sender === 'user' ? <User size={14} /> : <Bot size={14} />}
                                        </div>
                                        <span className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-black">
                                            {msg.sender === 'user' ? 'You' : 'AI Agent'}
                                        </span>
                                    </div>
                                    
                                    <div
                                        className={`max-w-[90%] p-4 text-sm leading-relaxed shadow-xl ${
                                            msg.sender === 'user'
                                                ? 'bg-white/5 text-white rounded-2xl rounded-tr-none border border-white/10'
                                                : 'bg-gradient-to-br from-zinc-900 to-black text-white/90 rounded-2xl rounded-tl-none border border-white/5'
                                        }`}
                                    >
                                        {msg.text}

                                        {/* Movie Results inside Chat */}
                                        {msg.movies && msg.movies.length > 0 && (
                                            <div className="mt-4 flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                                                {msg.movies.slice(0, 5).map((movie: any) => (
                                                    <Link
                                                        key={movie.id}
                                                        to="/movie/$id"
                                                        params={{ id: String(movie.id) }}
                                                        className="flex-shrink-0 w-28 group"
                                                    >
                                                        <div className="aspect-[2/3] rounded-lg overflow-hidden border border-white/10 mb-2 relative">
                                                            <img 
                                                                src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`} 
                                                                alt={movie.title}
                                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                            />
                                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                                <span className="text-[8px] font-bold uppercase tracking-widest bg-red-600 px-2 py-1 rounded">View</span>
                                                            </div>
                                                        </div>
                                                        <h5 className="text-[10px] font-bold truncate text-white/80">{movie.title}</h5>
                                                        <p className="text-[8px] text-white/40">{movie.release_date?.split('-')[0]}</p>
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    <span className="text-[9px] text-white/10 mt-2 mx-2 font-mono uppercase tracking-widest">
                                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                </motion.div>
                            ))}
                            {isLoading && (
                                <div className="flex flex-col items-start">
                                    <div className="flex items-center gap-2 mb-2 px-1">
                                        <div className="w-7 h-7 rounded-full bg-red-600 flex items-center justify-center animate-pulse">
                                            <Bot size={14} />
                                        </div>
                                        <span className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-black animate-pulse">Scanning Archive...</span>
                                    </div>
                                    <div className="bg-white/5 p-5 rounded-2xl rounded-tl-none border border-white/5 flex gap-1.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-red-500/40 animate-bounce" />
                                        <span className="w-1.5 h-1.5 rounded-full bg-red-500/40 animate-bounce [animation-delay:0.2s]" />
                                        <span className="w-1.5 h-1.5 rounded-full bg-red-500/40 animate-bounce [animation-delay:0.4s]" />
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-6 bg-white/[0.02] border-t border-white/5">
                            <div className="flex gap-3 bg-white/5 border border-white/10 rounded-2xl p-2 transition-all focus-within:border-[var(--color-accent)] focus-within:bg-white/[0.08] shadow-inner">
                                <input
                                    type="text"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Search movies with AI..."
                                    className="flex-1 bg-transparent border-none outline-none text-sm text-white placeholder:text-white/20 px-3 py-1"
                                />
                                <button
                                    onClick={handleSend}
                                    disabled={!message.trim() || isLoading}
                                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all border-none ${
                                        message.trim() ? 'bg-[var(--color-accent)] text-white shadow-lg shadow-red-900/20 cursor-pointer' : 'bg-white/5 text-white/20 cursor-default'
                                    }`}
                                >
                                    <Send size={18} />
                                </button>
                            </div>
                            <div className="flex justify-between items-center mt-4">
                                <p className="text-[9px] text-white/10 uppercase tracking-widest font-black">
                                    Gemini 1.5 Flash System
                                </p>
                                <div className="flex gap-2">
                                    <div className="w-1 h-1 rounded-full bg-white/20" />
                                    <div className="w-1 h-1 rounded-full bg-white/20" />
                                    <div className="w-1 h-1 rounded-full bg-white/20" />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}

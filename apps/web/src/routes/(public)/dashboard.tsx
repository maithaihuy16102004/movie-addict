import { createFileRoute } from '@tanstack/react-router'
import { useTrendingFilms, useFilms } from '@/queries/film.queries'
import { motion } from 'framer-motion'
import { 
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
    AreaChart, Area, Cell
} from 'recharts'

export const Route = createFileRoute('/(public)/dashboard')({
    component: DashboardPage,
})

function DashboardPage() {
    const { data: trendingFilms = [] } = useTrendingFilms()
    const { data: filmsData } = useFilms()
    const films = filmsData?.films || []

    // 1. Tính toán Stats
    const averageRating = films.reduce((acc, f) => acc + Number(f.voteAverage), 0) / (films.length || 1)
    const totalRuntime = films.reduce((acc, f) => acc + f.runtime, 0)

    // 2. Dữ liệu cho Biểu đồ Phân bổ Rating (Rating Distribution)
    const ratingDistData = [
        { range: '0-2', count: 0 },
        { range: '2-4', count: 0 },
        { range: '4-6', count: 0 },
        { range: '6-8', count: 0 },
        { range: '8-10', count: 0 },
    ]
    films.forEach(f => {
        const idx = Math.min(Math.floor(Number(f.voteAverage) / 2), 4)
        ratingDistData[idx].count++
    })

    // 3. Dữ liệu cho Top Performers
    const topPerformers = trendingFilms.slice(0, 6).map(f => ({
        name: f.title.length > 15 ? f.title.substring(0, 15) + '...' : f.title,
        rating: Number(f.voteAverage)
    }))

    const stats = [
        { label: 'TOTAL FILMS', value: films.length, color: 'text-white' },
        { label: 'AVG RATING', value: averageRating.toFixed(1), color: 'text-[var(--color-accent)]' },
        { label: 'WATCHABLE TIME', value: `${(totalRuntime / 60).toFixed(0)}h`, color: 'text-white' },
        { label: 'TRENDING', value: trendingFilms.length, color: 'text-white' }
    ]

    return (
        <div className="pt-32 px-6 md:px-12 pb-20 max-w-[1600px] mx-auto bg-[#080808] min-h-screen">
            {/* Header */}
            <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="mb-12"
            >
                <p className="text-[10px] font-mono tracking-[0.4em] text-white/40 uppercase mb-4">Internal Metadata</p>
                <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white">SYSTEM INSIGHTS</h1>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {stats.map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/[0.08] transition-all group"
                    >
                        <p className="text-[10px] font-mono text-white/30 tracking-widest group-hover:text-white/50 transition-colors">{stat.label}</p>
                        <h2 className={`text-5xl font-black mt-4 mb-2 ${stat.color} tracking-tighter`}>{stat.value}</h2>
                    </motion.div>
                ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                
                {/* Rating Distribution (BarChart) */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-zinc-900/50 border border-white/5 p-8 rounded-3xl"
                >
                    <h3 className="text-xs font-bold tracking-widest text-white/60 uppercase mb-10">Rating Distribution</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={ratingDistData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                                <XAxis dataKey="range" stroke="#444" fontSize={10} tickLine={false} axisLine={false} />
                                <YAxis stroke="#444" fontSize={10} tickLine={false} axisLine={false} />
                                <Tooltip 
                                    contentStyle={{ background: '#111', border: '1px solid #333', borderRadius: '8px', fontSize: '12px' }}
                                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                />
                                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                                    {ratingDistData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={index === 4 ? 'var(--color-accent)' : '#333'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Top Performers (AreaChart) */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="bg-zinc-900/50 border border-white/5 p-8 rounded-3xl"
                >
                    <h3 className="text-xs font-bold tracking-widest text-white/60 uppercase mb-10">Popularity Curve</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={topPerformers}>
                                <defs>
                                    <linearGradient id="colorRating" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--color-accent)" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="var(--color-accent)" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="name" stroke="#444" fontSize={8} tickLine={false} axisLine={false} />
                                <YAxis hide domain={[0, 10]} />
                                <Tooltip contentStyle={{ background: '#111', border: '1px solid #333', borderRadius: '8px', fontSize: '12px' }} />
                                <Area 
                                    type="monotone" 
                                    dataKey="rating" 
                                    stroke="var(--color-accent)" 
                                    fillOpacity={1} 
                                    fill="url(#colorRating)" 
                                    strokeWidth={3}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

            </div>
        </div>
    )
}

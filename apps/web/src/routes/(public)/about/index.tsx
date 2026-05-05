import { createFileRoute, Link } from '@tanstack/react-router'
import {
    Film,
    Clapperboard,
    Sparkles,
} from 'lucide-react'
import './about.css'

export const Route = createFileRoute('/(public)/about/')({
    component: AboutPage,
})

interface MissionCardProps {
    icon: React.ReactNode
    title: string
    description: string
    stagger: number
}

interface FeatureItemProps {
    number: number
    title: string
    description: string
    stagger: number
}

interface StatItemProps {
    number: string
    label: string
    stagger: number
}

function MissionCard({ icon, title, description, stagger }: MissionCardProps) {
    return (
        <article className={`mission-card reveal stagger-${stagger}`}>
            <div className="mission-icon" aria-hidden="true">
                {icon}
            </div>
            <h3 className="mission-card-title">{title}</h3>
            <p className="mission-card-desc">{description}</p>
        </article>
    )
}

function FeatureItem({ number, title, description, stagger }: FeatureItemProps) {
    return (
        <div className={`feature-item reveal stagger-${stagger}`}>
            <div className="feature-number" aria-hidden="true">
                {String(number).padStart(2, '0')}
            </div>
            <div className="feature-content">
                <h3 className="feature-title">{title}</h3>
                <p className="feature-desc">{description}</p>
            </div>
        </div>
    )
}

function StatItem({ number, label, stagger }: StatItemProps) {
    return (
        <div className={`stat-item reveal stagger-${stagger}`}>
            <div className="stat-number">{number}</div>
            <div className="stat-label">{label}</div>
        </div>
    )
}

function AboutPage() {
    const missionCards: MissionCardProps[] = [
        {
            icon: <Film size={24} />,
            title: 'CURATED CINEMA',
            description:
                'Chúng tôi tuyển chọn những bộ phim xuất sắc nhất từ khắp nơi trên thế giới, từ những kiệt tác kinh điển đến những tác phẩm đương đại đột phá.',
            stagger: 1,
        },
        {
            icon: <Clapperboard size={24} />,
            title: 'PURE EXPERIENCE',
            description:
                'Trải nghiệm xem phim không giới hạn với chất lượng cao nhất. Không quảng cáo, không gián đoạn, chỉ có điện ảnh thuần túy.',
            stagger: 2,
        },
        {
            icon: <Sparkles size={24} />,
            title: 'PERSONALIZED',
            description:
                'Thuật toán thông minh hiểu rõ gu phim của bạn, gợi ý những tác phẩm phù hợp nhất dựa trên sở thích và lịch sử xem.',
            stagger: 3,
        },
    ]

    const features: FeatureItemProps[] = [
        {
            number: 1,
            title: 'DISCOVER',
            description:
                'Khám phá hàng ngàn bộ phim từ mọi thể loại, quốc gia và thời đại. Tìm kiếm dễ dàng với bộ lọc thông minh.',
            stagger: 1,
        },
        {
            number: 2,
            title: 'COLLECT',
            description:
                'Tạo danh sách xem cá nhân, đánh dấu phim yêu thích và xây dựng bộ sưu tập điện ảnh độc đáo của riêng bạn.',
            stagger: 2,
        },
        {
            number: 3,
            title: 'TRACK',
            description:
                'Theo dõi tiến độ xem, đánh giá phim và viết review. Xem lại lịch sử xem để không bao giờ quên một cảnh quay nào.',
            stagger: 3,
        },
        {
            number: 4,
            title: 'CONNECT',
            description:
                'Kết nối với cộng đồng yêu phim, chia sẻ đánh giá và khám phá những bộ phim mới qua gợi ý từ những người cùng gu.',
            stagger: 4,
        },
    ]

    const stats: StatItemProps[] = [
        { number: '10K+', label: 'Films', stagger: 1 },
        { number: '50+', label: 'Genres', stagger: 2 },
        { number: '100K+', label: 'Members', stagger: 3 },
        { number: '1M+', label: 'Reviews', stagger: 4 },
    ]

    return (
        <main>
            {/* Hero Section */}
            <section className="about-hero" aria-label="Hero">
                <div className="about-hero-content">
                    <h1 className="about-hero-title reveal">
                        Film<span>Addict</span>
                    </h1>
                    <p className="about-hero-tagline reveal stagger-2">
                        Every frame tells a story.
                    </p>
                    <p className="about-hero-desc reveal stagger-3">
                        Nơi những người yêu điện ảnh hội tụ. Chúng tôi xây dựng nền tảng xem phim
                        hiện đại, tinh tế và đẳng cấp — mang đến trải nghiệm điện ảnh thuần khiết
                        nhất cho mọi khung hình.
                    </p>
                </div>
            </section>

            {/* Mission Section */}
            <section className="mission-section" aria-label="Our Mission">
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <p className="about-section-label reveal">What Drives Us</p>
                    <h2 className="about-section-title reveal stagger-2">Our Mission</h2>
                    <div className="about-divider reveal stagger-3" />
                </div>
                <div className="mission-grid">
                    {missionCards.map((card, index) => (
                        <MissionCard key={index} {...card} />
                    ))}
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section" aria-label="What We Offer">
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <p className="about-section-label reveal">Features</p>
                    <h2 className="about-section-title reveal stagger-2">What We Offer</h2>
                    <div className="about-divider reveal stagger-3" />
                </div>
                <div className="features-grid">
                    {features.map((feature, index) => (
                        <FeatureItem key={index} {...feature} />
                    ))}
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section" aria-label="Statistics">
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <p className="about-section-label reveal">By The Numbers</p>
                    <h2 className="about-section-title reveal stagger-2">FilmAddict in Figures</h2>
                    <div className="about-divider reveal stagger-3" />
                </div>
                <div className="stats-grid">
                    {stats.map((stat, index) => (
                        <StatItem key={index} {...stat} />
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section" aria-label="Call to Action">
                <div className="cta-content">
                    <h2 className="cta-title reveal">
                        Start Your Cinematic Journey
                    </h2>
                    <p className="cta-desc reveal stagger-2">
                        Tham gia cộng đồng FilmAddict ngay hôm nay. Khám phá, trải nghiệm và sống
                        trọn vẹn với từng khung hình điện ảnh.
                    </p>
                    <div className="cta-actions reveal stagger-3">
                        <Link to="/movies" className="btn-primary">
                            EXPLORE FILMS
                        </Link>
                        <Link to="/" className="btn-outline">
                            CREATE ACCOUNT
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    )
}

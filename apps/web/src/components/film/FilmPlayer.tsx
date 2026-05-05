import { useState, useEffect, useRef, useCallback, useId } from 'react'
import { motion } from 'framer-motion'

export interface FilmPlayerProps {
    trailerKey: string
    title: string
    posterPath?: string
    className?: string
    autoPlay?: boolean
}

type PlayerState = 'unstarted' | 'ended' | 'playing' | 'paused' | 'buffering' | 'cued'

const YT_PLAYER_STATE = {
    UNSTARTED: -1,
    ENDED: 0,
    PLAYING: 1,
    PAUSED: 2,
    BUFFERING: 3,
    CUED: 5,
} as const

function formatTime(seconds: number): string {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
}

// ─── Icons ────────────────────────────────────────────
function PlayIcon({ size = 20 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
        </svg>
    )
}

function PauseIcon({ size = 20 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
        </svg>
    )
}

function VolumeHighIcon({ size = 20 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
        </svg>
    )
}

function VolumeMuteIcon({ size = 20 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
        </svg>
    )
}

function FullscreenIcon({ size = 20 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" />
        </svg>
    )
}

function FullscreenExitIcon({ size = 20 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z" />
        </svg>
    )
}

// ─── Skeleton Loading ──────────────────────────────────────────
function PlayerSkeleton() {
    return (
        <div
            className="film-player-skeleton"
            style={{
                position: 'relative',
                width: '100%',
                aspectRatio: '16/9',
                background: 'var(--color-surface)',
                borderRadius: 'var(--radius-sm)',
                overflow: 'hidden',
            }}
            aria-label="Loading video player"
            role="status"
        >
            <motion.div
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(90deg, transparent, rgba(200,169,110,0.08), transparent)',
                }}
            />
            <div
                style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '60px',
                    background: 'linear-gradient(to top, var(--color-surface), transparent)',
                }}
            />
        </div>
    )
}

export function FilmPlayer({ trailerKey, className = '', autoPlay = false }: FilmPlayerProps) {
    const [isReady, setIsReady] = useState(false)
    const [playerState, setPlayerState] = useState<PlayerState>('unstarted')
    const [currentTime, setCurrentTime] = useState(0)
    const [duration, setDuration] = useState(0)
    const [isMuted, setIsMuted] = useState(false)
    const [isFullscreen, setIsFullscreen] = useState(false)
    const playerId = useId().replace(/:/g, '-')

    const containerRef = useRef<HTMLDivElement>(null)
    const playerRef = useRef<YTPlayer | null>(null)
    const apiLoaded = useRef(false)

    interface YTPlayer {
        playVideo: () => void
        pauseVideo: () => void
        mute: () => void
        unmute: () => void
        isMuted: () => boolean
        setVolume: (volume: number) => void
        getVolume: () => number
        getCurrentTime: () => number
        getDuration: () => number
        seekTo: (seconds: number, allowSeekAhead: boolean) => void
        getPlayerState: () => number
        destroy: () => void
        addEventListener: (event: string, listener: () => void) => void
        removeEventListener: (event: string, listener: () => void) => void
    }

    // Load YouTube API
    useEffect(() => {
        if (apiLoaded.current) return

        if (!(window as unknown as Window & { YT?: unknown }).YT) {
            const tag = document.createElement('script')
            tag.src = 'https://www.youtube.com/iframe_api'
            const firstScriptTag = document.getElementsByTagName('script')[0]
            firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag)

                ; (window as unknown as Window & { onYouTubeIframeAPIReady?: () => void }).onYouTubeIframeAPIReady = () => {
                    apiLoaded.current = true
                    initializePlayer()
                }
        } else {
            apiLoaded.current = true
            initializePlayer()
        }

        return () => {
            if (playerRef.current) {
                playerRef.current.destroy()
                playerRef.current = null
            }
        }
    }, [trailerKey])

    const initializePlayer = useCallback(() => {
        if (!trailerKey || !containerRef.current) return
        if (!(window as unknown as Window & { YT?: { Player: new (...args: unknown[]) => YTPlayer } }).YT?.Player) return

        const YT = (window as unknown as Window & { YT: { Player: new (...args: unknown[]) => YTPlayer } }).YT
        
        // Find the placeholder element inside this component's container
        const playerElement = containerRef.current.querySelector('[id^="yt-player-"]')
        if (!playerElement) return

        playerRef.current = new YT.Player(playerElement.id, {
            width: '100%',
            height: '100%',
            videoId: trailerKey,
            playerVars: {
                autoplay: autoPlay ? 1 : 0,
                modestbranding: 1,
                rel: 0,
                controls: 0,
                disablekb: 0,
                fs: 1,
            },
            events: {
                onReady: () => {
                    setIsReady(true)
                    setDuration(playerRef.current?.getDuration() ?? 0)
                },
                onStateChange: (event: { data: number }) => {
                    const stateMap: Record<number, PlayerState> = {
                        [YT_PLAYER_STATE.UNSTARTED]: 'unstarted',
                        [YT_PLAYER_STATE.ENDED]: 'ended',
                        [YT_PLAYER_STATE.PLAYING]: 'playing',
                        [YT_PLAYER_STATE.PAUSED]: 'paused',
                        [YT_PLAYER_STATE.BUFFERING]: 'buffering',
                        [YT_PLAYER_STATE.CUED]: 'cued',
                    }
                    setPlayerState(stateMap[event.data] ?? 'unstarted')

                    if (event.data === YT_PLAYER_STATE.PLAYING) {
                        const updateTime = () => {
                            if (playerRef.current) {
                                setCurrentTime(playerRef.current.getCurrentTime())
                            }
                        }
                        const interval = setInterval(updateTime, 1000)
                        return () => clearInterval(interval)
                    }
                },
                onError: () => {
                    console.error('YouTube player error')
                },
            },
        })
    }, [trailerKey, autoPlay])

    // Update time while playing
    useEffect(() => {
        if (playerState !== 'playing') return

        const interval = setInterval(() => {
            if (playerRef.current) {
                setCurrentTime(playerRef.current.getCurrentTime())
            }
        }, 1000)

        return () => clearInterval(interval)
    }, [playerState])

    const togglePlay = useCallback(() => {
        if (!playerRef.current) return
        if (playerState === 'playing') {
            playerRef.current.pauseVideo()
        } else {
            playerRef.current.playVideo()
        }
    }, [playerState])

    const toggleMute = useCallback(() => {
        if (!playerRef.current) return
        if (isMuted) {
            playerRef.current.unmute()
            setIsMuted(false)
        } else {
            playerRef.current.mute()
            setIsMuted(true)
        }
    }, [isMuted])

    const handleSeek = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const time = Number(e.target.value)
        if (playerRef.current) {
            playerRef.current.seekTo(time, true)
            setCurrentTime(time)
        }
    }, [])

    const toggleFullscreen = useCallback(() => {
        if (!containerRef.current) return
        if (!document.fullscreenElement) {
            containerRef.current.requestFullscreen()
            setIsFullscreen(true)
        } else {
            document.exitFullscreen()
            setIsFullscreen(false)
        }
    }, [])

    const progress = duration > 0 ? (currentTime / duration) * 100 : 0

    return (
        <div
            ref={containerRef}
            className={`trailer-container ${className}`}
            style={{
                position: 'relative',
                width: '100%',
                aspectRatio: '16/9',
                background: 'var(--color-surface)',
                borderRadius: 'var(--radius-sm)',
                overflow: 'hidden',
            }}
        >
            {!isReady && <PlayerSkeleton />}

            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    opacity: isReady ? 1 : 0,
                    transition: 'opacity 0.3s ease',
                    pointerEvents: isReady ? 'auto' : 'none',
                }}
            >
                <div id={`yt-player-${playerId}`} />
            </div>

            {/* Custom Controls */}
            {isReady && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        padding: '16px',
                        background: 'linear-gradient(to top, rgba(8,8,8,0.9), transparent)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                        zIndex: 10,
                    }}
                >
                    {/* Progress bar */}
                    <input
                        type="range"
                        min={0}
                        max={duration}
                        value={currentTime}
                        onChange={handleSeek}
                        style={{
                            width: '100%',
                            height: '4px',
                            appearance: 'none',
                            background: `linear-gradient(to right, var(--color-accent) ${progress}%, var(--color-border) ${progress}%)`,
                            borderRadius: '2px',
                            cursor: 'pointer',
                            outline: 'none',
                        }}
                        aria-label={`Video progress: ${formatTime(currentTime)} of ${formatTime(duration)}`}
                    />

                    {/* Controls row */}
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <button
                                onClick={togglePlay}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: 'var(--color-text)',
                                    cursor: 'pointer',
                                    padding: '8px',
                                    minHeight: '44px',
                                    minWidth: '44px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                                aria-label={playerState === 'playing' ? 'Pause' : 'Play'}
                            >
                                {playerState === 'playing' ? <PauseIcon /> : <PlayIcon />}
                            </button>

                            <button
                                onClick={toggleMute}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: 'var(--color-text)',
                                    cursor: 'pointer',
                                    padding: '8px',
                                    minHeight: '44px',
                                    minWidth: '44px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                                aria-label={isMuted ? 'Unmute' : 'Mute'}
                            >
                                {isMuted ? <VolumeMuteIcon /> : <VolumeHighIcon />}
                            </button>

                            <span
                                style={{
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '12px',
                                    color: 'var(--color-text-muted)',
                                }}
                            >
                                {formatTime(currentTime)} / {formatTime(duration)}
                            </span>
                        </div>

                        <button
                            onClick={toggleFullscreen}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: 'var(--color-text)',
                                cursor: 'pointer',
                                padding: '8px',
                                minHeight: '44px',
                                minWidth: '44px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                        >
                            {isFullscreen ? <FullscreenExitIcon /> : <FullscreenIcon />}
                        </button>
                    </div>
                </motion.div>
            )}
        </div>
    )
}

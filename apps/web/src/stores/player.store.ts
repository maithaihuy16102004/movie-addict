import { create } from 'zustand'

export type PlayerState = 'unstarted' | 'ended' | 'playing' | 'paused' | 'buffering' | 'cued'

interface PlayerStore {
    playerState: PlayerState
    currentTime: number
    duration: number
    volume: number
    isMuted: boolean
    isFullscreen: boolean

    setPlayerState: (state: PlayerState) => void
    setCurrentTime: (time: number) => void
    setDuration: (duration: number) => void
    setVolume: (volume: number) => void
    toggleMute: () => void
    setFullscreen: (fullscreen: boolean) => void
    reset: () => void
}

const initialState = {
    playerState: 'unstarted' as PlayerState,
    currentTime: 0,
    duration: 0,
    volume: 70,
    isMuted: false,
    isFullscreen: false,
}

export const usePlayerStore = create<PlayerStore>((set) => ({
    ...initialState,

    setPlayerState: (playerState: PlayerState) => set({ playerState }),
    setCurrentTime: (currentTime: number) => set({ currentTime }),
    setDuration: (duration: number) => set({ duration }),
    setVolume: (volume: number) => set({ volume }),
    toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
    setFullscreen: (isFullscreen: boolean) => set({ isFullscreen }),
    reset: () => set(initialState),
}))

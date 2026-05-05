import { useLiveClock } from '@/hooks/useLiveClock'
import { memo } from 'react'

export const LiveClock = memo(function LiveClock() {
    const { time } = useLiveClock()
    return <span className="navbar-clock" style={{ marginRight: '16px' }}>{time}</span>
})

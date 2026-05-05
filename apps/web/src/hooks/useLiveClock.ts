import { useState, useEffect, useCallback } from 'react'

interface UseLiveClockOptions {
    format?: '24h' | '12h'
    interval?: number
}

interface FormattedTime {
    time: string
    date: string
    hours: number
    minutes: number
    seconds: number
}

export function useLiveClock(options: UseLiveClockOptions = {}): FormattedTime {
    const { format = '24h', interval = 1000 } = options

    const [timeData, setTimeData] = useState<FormattedTime>(() => getTimeData(new Date(), format))

    const updateTime = useCallback(() => {
        setTimeData(getTimeData(new Date(), format))
    }, [format])

    useEffect(() => {
        const id = setInterval(updateTime, interval)
        return () => clearInterval(id)
    }, [updateTime, interval])

    return timeData
}

function getTimeData(date: Date, timeFormat: '24h' | '12h'): FormattedTime {
    const hours = date.getHours()
    const minutes = date.getMinutes()
    const seconds = date.getSeconds()

    const time =
        timeFormat === '12h'
            ? `${hours === 0 ? 12 : hours > 12 ? hours - 12 : hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')} ${hours >= 12 ? 'PM' : 'AM'}`
            : `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`

    const dateStr = date.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    })

    return {
        time,
        date: dateStr,
        hours,
        minutes,
        seconds,
    }
}

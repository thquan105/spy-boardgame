import { useCallback, useEffect, useRef, useState } from "react"

export function useTimer(seconds: number, onEnd: () => void, paused = false) {
    const [time, setTime] = useState(seconds)
    const onEndRef = useRef(onEnd)

    // Always keep the ref up-to-date to avoid stale closure
    useEffect(() => {
        onEndRef.current = onEnd
    }, [onEnd])

    useEffect(() => {
        if (paused) return

        if (time <= 0) {
            onEndRef.current()
            return
        }

        const t = setTimeout(() => setTime((s) => s - 1), 1000)
        return () => clearTimeout(t)
    }, [time, paused])

    const reset = useCallback(() => setTime(seconds), [seconds])

    return { time, reset }
}
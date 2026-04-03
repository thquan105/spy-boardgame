import { useEffect, useRef, useState } from "react"
import { useGameStore } from "../store/gameStore"
import { motion } from "framer-motion"

const TRACKS: Record<string, string> = {
    setup: "/audio/The_Unmarked_Door.mp3",
    deal: "/audio/Behind_The_Locked_Gate.mp3",
    vote: "/audio/vote.mp3",
    end: "/audio/Win.mp3",
}

export default function AudioManager() {
    const phase = useGameStore((s) => s.phase)
    const isDescribeTimerActive = useGameStore((s) => s.isDescribeTimerActive)
    const [isMuted, setIsMuted] = useState(false)
    const audioRef = useRef<HTMLAudioElement | null>(null)

    // Handle track changes based on phase
    useEffect(() => {
        if (!audioRef.current) return

        let targetSrc = TRACKS[phase] || ""
        if (phase === "describe") {
            targetSrc = isDescribeTimerActive 
                ? "/audio/describe.mp3" 
                : "/audio/Behind_The_Locked_Gate.mp3"
        }

        const currentSrc = audioRef.current.src || ""

        // Prevent unnecessary reloading if it's the exact same track
        const isSame = currentSrc.includes(targetSrc)

        if (!isSame) {
            audioRef.current.src = targetSrc
            if (!isMuted) {
                audioRef.current.play().catch((err) => {
                    // Browsers strictly block autoplay without user interaction.
                    // If blocked, automatically mute so icon reflects reality.
                    if (err.name === "NotAllowedError") {
                        setIsMuted(true)
                    }
                })
            }
        }
    }, [phase, isDescribeTimerActive, isMuted])

    // Handle mute toggling
    useEffect(() => {
        if (!audioRef.current) return

        audioRef.current.muted = isMuted
        if (!isMuted && audioRef.current.paused) {
            audioRef.current.play().catch((err) => {
                if (err.name === "NotAllowedError") {
                    setIsMuted(true)
                }
            })
        }
    }, [isMuted])

    const toggleMute = () => {
        setIsMuted(!isMuted)
    }

    return (
        <>
            <audio ref={audioRef} loop />
            <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleMute}
                className="fixed bottom-6 right-6 z-[200] w-[52px] h-[52px] rounded-full bg-slate-800/80 backdrop-blur-md border border-white/10 shadow-xl shadow-black/80 flex items-center justify-center text-2xl transition-all hover:bg-slate-700/80 hover:border-white/20 hover:scale-110 active:scale-95"
            >
                {isMuted ? "🔇" : "🎵"}
            </motion.button>
        </>
    )
}

import { useCallback, useRef, useState, useEffect } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { useGameStore } from "../store/gameStore"
import { useTimer } from "../hooks/useTimer"
import GameTopBar from "../components/GameTopBar"

type Stage = "pass" | "describe"

/** Minimum ms between taps to prevent accidental double-tap */
const TAP_LOCK_MS = 400

export default function DescribeScreen() {
    const players = useGameStore((s) => s.players)
    const index = useGameStore((s) => s.currentPlayerIndex)
    const next = useGameStore((s) => s.nextPlayer)
    const resetTurn = useGameStore((s) => s.resetTurn)
    const setPhase = useGameStore((s) => s.setPhase)
    const totalTime = useGameStore((s) => s.describeTime)

    const [stage, setStage] = useState<Stage>("pass")
    const setIsDescribeTimerActive = useGameStore((s) => s.setIsDescribeTimerActive)
    
    useEffect(() => {
        setIsDescribeTimerActive(stage === "describe")
        return () => setIsDescribeTimerActive(false)
    }, [stage, setIsDescribeTimerActive])

    const locked = useRef(false)

    // Only alive players participate
    const alivePlayers = players.filter((p) => !p.eliminated)
    const player = alivePlayers[index]

    /** Lock taps for TAP_LOCK_MS to prevent rapid double-tap */
    const withLock = useCallback((action: () => void) => {
        if (locked.current) return
        locked.current = true
        action()
        setTimeout(() => {
            locked.current = false
        }, TAP_LOCK_MS)
    }, [])

    const handleEndTurn = useCallback(() => {
        if (index + 1 >= alivePlayers.length) {
            resetTurn()
            setPhase("vote")
        } else {
            next()
            setStage("pass") // reset to pass stage for next player
        }
    }, [index, alivePlayers.length, resetTurn, setPhase, next])

    // Timer is paused during the "pass" stage
    const { time, reset } = useTimer(totalTime, handleEndTurn, stage === "pass")

    if (!player) return null

    const isDanger = time <= 3
    const progress = `${index + 1} / ${alivePlayers.length}`

    /** Stage 1 → Stage 2: player ready, start timer */
    const handlePassTap = () => {
        withLock(() => {
            reset()
            setStage("describe")
        })
    }

    /** Skip current player's turn */
    const handleSkip = () => {
        withLock(() => {
            handleEndTurn()
            reset()
        })
    }

    // Circular timer SVG values
    const radius = 54
    const circumference = 2 * Math.PI * radius
    const timerFraction = time / totalTime
    const strokeDashoffset = circumference * (1 - timerFraction)

    return (
        <div className="h-screen w-screen flex flex-col items-center justify-center select-none overflow-hidden relative">
            <GameTopBar progressText={progress} />
            {/* Progress bar */}
            <div className="absolute top-0 left-0 w-full h-1 bg-white/5">
                <motion.div
                    className="h-full bg-indigo-500"
                    initial={{ width: 0 }}
                    animate={{
                        width: `${((index + 1) / alivePlayers.length) * 100}%`,
                    }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                />
            </div>
            <AnimatePresence mode="wait">
                {stage === "pass" ? (
                    /* ── STAGE 1: PASS DEVICE ── */
                    <motion.div
                        key={`pass-${index}`}
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -30 }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                        onClick={handlePassTap}
                        className="flex flex-col items-center justify-center gap-8 px-8
                                   cursor-pointer w-full h-full"
                    >
                        {/* Icon */}
                        <motion.div
                            initial={{ scale: 0, rotate: -30 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{
                                type: "spring",
                                stiffness: 200,
                                damping: 15,
                                delay: 0.1,
                            }}
                            className="text-6xl"
                        >
                            🎤
                        </motion.div>

                        {/* Title */}
                        <div className="text-center space-y-2">
                            <p className="text-white/50 text-sm uppercase tracking-widest">
                                Lượt mô tả của
                            </p>
                            <motion.h2
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.15, duration: 0.3 }}
                                className="text-3xl font-bold text-white"
                            >
                                {player.name}
                            </motion.h2>
                        </div>

                        {/* Tap hint with pulse */}
                        <motion.div
                            animate={{ opacity: [0.3, 0.7, 0.3] }}
                            transition={{
                                repeat: Infinity,
                                duration: 2,
                                ease: "easeInOut",
                            }}
                            className="mt-8 text-white/50 text-sm flex flex-col items-center gap-2"
                        >
                            <span className="text-2xl">👆</span>
                            <span>Chạm để bắt đầu đếm giờ</span>
                        </motion.div>
                    </motion.div>
                ) : (
                    /* ── STAGE 2: DESCRIBE WITH TIMER ── */
                    <motion.div
                        key={`describe-${index}`}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="flex flex-col items-center justify-center gap-8 px-8"
                    >
                        {/* Player Name */}
                        <motion.h2
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-xl text-white/70"
                        >
                            🎤 {player.name}
                        </motion.h2>

                        {/* Circular Timer */}
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{
                                type: "spring",
                                stiffness: 150,
                                damping: 15,
                                delay: 0.15,
                            }}
                            className="relative flex items-center justify-center"
                        >
                            <svg
                                width="160"
                                height="160"
                                viewBox="0 0 120 120"
                                className="-rotate-90"
                            >
                                {/* Background ring */}
                                <circle
                                    cx="60"
                                    cy="60"
                                    r={radius}
                                    fill="none"
                                    stroke="rgba(255,255,255,0.08)"
                                    strokeWidth="8"
                                />
                                {/* Progress ring */}
                                <motion.circle
                                    cx="60"
                                    cy="60"
                                    r={radius}
                                    fill="none"
                                    stroke={isDanger ? "#ef4444" : "#6366f1"}
                                    strokeWidth="8"
                                    strokeLinecap="round"
                                    strokeDasharray={circumference}
                                    animate={{
                                        strokeDashoffset,
                                    }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                />
                            </svg>

                            {/* Timer number */}
                            <motion.span
                                key={time}
                                initial={{ scale: 1.3, opacity: 0 }}
                                animate={{
                                    scale: isDanger ? 1.1 : 1,
                                    opacity: 1,
                                }}
                                transition={{ duration: 0.25 }}
                                className={`absolute text-6xl font-bold ${
                                    isDanger
                                        ? "text-red-500 animate-pulse"
                                        : "text-white"
                                }`}
                            >
                                {time}
                            </motion.span>
                        </motion.div>

                        {/* Hint */}
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.5 }}
                            transition={{ delay: 0.3 }}
                            className="text-sm text-white/50"
                        >
                            Diễn tả từ khóa của bạn
                        </motion.p>

                        {/* Skip Button */}
                        <motion.button
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleSkip}
                            className="mt-2 px-8 py-3 rounded-xl bg-white/10 text-white/70
                                       text-sm active:bg-white/20 transition-colors"
                        >
                            Bỏ qua ⏭️
                        </motion.button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
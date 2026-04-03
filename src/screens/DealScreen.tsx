import { useCallback, useEffect, useRef, useState } from "react"
import { useGameStore } from "../store/gameStore"
import FlipCard from "../components/FlipCard"
import { AnimatePresence, motion } from "framer-motion"
import GameTopBar from "../components/GameTopBar"

type Stage = "pass" | "reveal"

/** Minimum ms between taps to prevent accidental double-tap */
const TAP_LOCK_MS = 400

export default function DealScreen() {
    const players = useGameStore((s) => s.players)
    const index = useGameStore((s) => s.currentPlayerIndex)
    const next = useGameStore((s) => s.nextPlayer)
    const setPhase = useGameStore((s) => s.setPhase)
    const resetTurn = useGameStore((s) => s.resetTurn)
    const hideRole = useGameStore((s) => s.hideRole)

    const [stage, setStage] = useState<Stage>("pass")
    const [flipped, setFlipped] = useState(false)
    const locked = useRef(false)

    // Reset index on mount to ensure we start from player 0
    useEffect(() => {
        resetTurn()
    }, [resetTurn])

    // Transition to describe phase when all players dealt
    useEffect(() => {
        if (players.length > 0 && index >= players.length) {
            resetTurn()
            setPhase("describe")
        }
    }, [index, players.length, setPhase, resetTurn])

    const player = players[index]

    /** Lock taps for TAP_LOCK_MS to prevent rapid double-tap */
    const withLock = useCallback((action: () => void) => {
        if (locked.current) return
        locked.current = true
        action()
        setTimeout(() => {
            locked.current = false
        }, TAP_LOCK_MS)
    }, [])

    /** Stage 1 → Stage 2: player ready, show card */
    const handlePassTap = () => {
        withLock(() => {
            setStage("reveal")
        })
    }

    /** Stage 2: flip → then advance */
    const handleCardTap = () => {
        withLock(() => {
            if (!flipped) {
                // First tap: reveal the card
                setFlipped(true)
            } else {
                // Second tap: hide card and move to next player
                setFlipped(false)

                // Small delay for flip-back animation before switching to pass stage
                setTimeout(() => {
                    next()
                    setStage("pass")
                }, 350)
            }
        })
    }

    if (!player) return null

    const progress = `${index + 1} / ${players.length}`

    return (
        <div className="h-screen w-screen flex flex-col items-center justify-center select-none overflow-hidden relative">
            <GameTopBar progressText={progress} showPeek={false} />
            {/* Progress bar */}
            <div className="absolute top-0 left-0 w-full h-1 bg-white/5">
                <motion.div
                    className="h-full bg-indigo-500"
                    initial={{ width: 0 }}
                    animate={{
                        width: `${((index + 1) / players.length) * 100}%`,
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
                            📱
                        </motion.div>

                        {/* Title */}
                        <div className="text-center space-y-2">
                            <p className="text-white/50 text-sm uppercase tracking-widest">
                                Đưa máy cho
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
                            <span>Chạm để tiếp tục</span>
                        </motion.div>
                    </motion.div>
                ) : (
                    /* ── STAGE 2: REVEAL CARD ── */
                    <motion.div
                        key={`reveal-${index}`}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="flex flex-col items-center justify-center gap-6 px-8"
                    >
                        {/* Player name */}
                        <motion.h2
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-xl text-white/70"
                        >
                            🃏 {player.name}
                        </motion.h2>

                        {/* Card */}
                        <div onClick={handleCardTap}>
                            <FlipCard flipped={flipped}>
                                <div className="text-center space-y-2">
                                    {!hideRole && (
                                        <p className="text-sm opacity-80 uppercase tracking-wide">
                                            {player.role === "spy"
                                                ? "🕵️ GIÁN ĐIỆP"
                                                : "👨‍🌾 DÂN LÀNG"}
                                        </p>
                                    )}
                                    <p className="text-xl">{player.keyword}</p>
                                </div>
                            </FlipCard>
                        </div>

                        {/* Instruction */}
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.5 }}
                            transition={{ delay: 0.3 }}
                            className="text-sm text-white/50 text-center"
                        >
                            {!flipped
                                ? "Chạm thẻ để xem vai trò"
                                : "Chạm thẻ để chuyển người tiếp"}
                        </motion.p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
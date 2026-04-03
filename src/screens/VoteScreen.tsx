import { useCallback, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { useGameStore, type Player } from "../store/gameStore"
import GameTopBar from "../components/GameTopBar"

type VoteStage = "select" | "confirming" | "revealing" | "result"

/** Minimum ms between actions to prevent spam */
const TAP_LOCK_MS = 400
/** Delay before showing the role reveal */
const REVEAL_DELAY_MS = 1500
/** How long result stays on screen before advancing */
const RESULT_LINGER_MS = 2000

export default function VoteScreen() {
    const players = useGameStore((s) => s.players)
    const eliminatePlayer = useGameStore((s) => s.eliminatePlayer)
    const setPhase = useGameStore((s) => s.setPhase)
    const setWinner = useGameStore((s) => s.setWinner)
    const resetTurn = useGameStore((s) => s.resetTurn)

    const [selectedId, setSelectedId] = useState<number | null>(null)
    const [stage, setStage] = useState<VoteStage>("select")
    const [result, setResult] = useState<Player | null>(null)
    const locked = useRef(false)

    const alivePlayers = players.filter((p) => !p.eliminated)
    const selectedPlayer = alivePlayers.find((p) => p.id === selectedId)

    /** Lock taps for TAP_LOCK_MS to prevent rapid spam */
    const withLock = useCallback((action: () => void) => {
        if (locked.current) return
        locked.current = true
        action()
        setTimeout(() => {
            locked.current = false
        }, TAP_LOCK_MS)
    }, [])

    /** Select a player to eliminate */
    const handleSelect = (id: number) => {
        if (stage !== "select") return
        withLock(() => {
            setSelectedId((prev) => (prev === id ? null : id))
        })
    }

    /** Confirm elimination — triggers the reveal sequence */
    const handleConfirm = () => {
        if (selectedId == null || stage !== "select") return

        withLock(() => {
            const player = alivePlayers.find((p) => p.id === selectedId)
            if (!player) return

            setStage("confirming")

            // Phase 1: dramatic pause
            setTimeout(() => {
                setResult(player)
                setStage("revealing")

                // Phase 2: show role, then process game logic
                setTimeout(() => {
                    setStage("result")
                    eliminatePlayer(player.id)

                    // Win condition check with projected state
                    const updated = players.map((p) =>
                        p.id === player.id ? { ...p, eliminated: true } : p
                    )
                    const spies = updated.filter(
                        (p) => p.role === "spy" && !p.eliminated
                    )
                    const villagers = updated.filter(
                        (p) => p.role === "villager" && !p.eliminated
                    )

                    // Linger on result, then advance
                    setTimeout(() => {
                        if (spies.length === 0) {
                            setWinner("villager")
                            setPhase("end")
                        } else if (spies.length >= villagers.length) {
                            setWinner("spy")
                            setPhase("end")
                        } else {
                            // Game continues
                            resetTurn()
                            setSelectedId(null)
                            setResult(null)
                            setStage("select")
                            setPhase("describe")
                        }
                    }, RESULT_LINGER_MS)
                }, REVEAL_DELAY_MS)
            }, 600)
        })
    }

    /** Cancel selection */
    const handleCancel = () => {
        if (stage !== "select") return
        setSelectedId(null)
    }

    const isInteractive = stage === "select"

    return (
        <div className="h-screen w-screen flex flex-col items-center justify-center select-none overflow-hidden relative">
            <GameTopBar progressText="Bầu cử" />
            {/* Background pulse when confirming */}
            <AnimatePresence>
                {stage === "confirming" && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-red-900/20"
                    />
                )}
            </AnimatePresence>

            <AnimatePresence mode="wait">
                {(stage === "select" || stage === "confirming") && (
                    <motion.div
                        key="vote-select"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="flex flex-col items-center gap-6 px-6 w-full max-w-lg"
                    >
                        {/* Title */}
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center space-y-1"
                        >
                            <h1 className="text-2xl font-bold text-white">
                                🗳️ Bỏ phiếu
                            </h1>
                            <p className="text-sm text-white/40">
                                Chọn người bạn nghi ngờ là gián điệp
                            </p>
                        </motion.div>

                        {/* Alive count */}
                        <div className="flex items-center gap-2 text-xs text-white/30 font-mono">
                            <span>👥 {alivePlayers.length} người còn lại</span>
                        </div>

                        {/* Player grid */}
                        <div className="grid grid-cols-2 gap-3 w-full">
                            {alivePlayers.map((p, i) => {
                                const isSelected = selectedId === p.id
                                return (
                                    <motion.div
                                        key={p.id}
                                        initial={{ opacity: 0, y: 15 }}
                                        animate={{
                                            opacity:
                                                stage === "confirming" && !isSelected
                                                    ? 0.3
                                                    : 1,
                                            y: 0,
                                            scale:
                                                stage === "confirming" && isSelected
                                                    ? 1.05
                                                    : 1,
                                        }}
                                        transition={{
                                            delay: i * 0.05,
                                            duration: 0.3,
                                        }}
                                        whileTap={
                                            isInteractive
                                                ? { scale: 0.95 }
                                                : undefined
                                        }
                                        onClick={() => handleSelect(p.id)}
                                        className={`
                                            relative p-5 rounded-2xl text-center font-medium
                                            transition-all duration-200 cursor-pointer
                                            ${
                                                isSelected
                                                    ? "bg-red-500/90 text-white shadow-lg shadow-red-500/30 ring-2 ring-red-400/50"
                                                    : "bg-white/[0.07] text-white/80 hover:bg-white/[0.12]"
                                            }
                                            ${!isInteractive ? "pointer-events-none" : ""}
                                        `}
                                    >
                                        {/* Selection indicator */}
                                        <AnimatePresence>
                                            {isSelected && (
                                                <motion.div
                                                    initial={{
                                                        scale: 0,
                                                        opacity: 0,
                                                    }}
                                                    animate={{
                                                        scale: 1,
                                                        opacity: 1,
                                                    }}
                                                    exit={{
                                                        scale: 0,
                                                        opacity: 0,
                                                    }}
                                                    className="absolute -top-1.5 -right-1.5 w-6 h-6
                                                               bg-red-400 rounded-full flex items-center
                                                               justify-center text-xs shadow-md"
                                                >
                                                    ✕
                                                </motion.div>
                                            )}
                                        </AnimatePresence>

                                        <span className="text-base">{p.name}</span>
                                    </motion.div>
                                )
                            })}
                        </div>

                        {/* Floating confirm bar */}
                        <AnimatePresence>
                            {selectedId != null && stage === "select" && (
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 30 }}
                                    transition={{
                                        type: "spring",
                                        stiffness: 300,
                                        damping: 25,
                                    }}
                                    className="fixed bottom-8 left-4 right-4 max-w-lg mx-auto
                                               flex gap-3"
                                >
                                    {/* Cancel */}
                                    <motion.button
                                        whileTap={{ scale: 0.95 }}
                                        onClick={handleCancel}
                                        className="px-5 py-4 rounded-2xl bg-white/10 text-white/60
                                                   text-sm font-medium"
                                    >
                                        Hủy
                                    </motion.button>

                                    {/* Confirm */}
                                    <motion.button
                                        whileTap={{ scale: 0.97 }}
                                        onClick={handleConfirm}
                                        className="flex-1 py-4 rounded-2xl bg-red-500 text-white
                                                   font-semibold text-base shadow-lg shadow-red-500/30
                                                   active:bg-red-600 transition-colors"
                                    >
                                        Loại{" "}
                                        <span className="font-bold">
                                            {selectedPlayer?.name}
                                        </span>
                                    </motion.button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                )}

                {/* ── REVEAL SEQUENCE ── */}
                {(stage === "revealing" || stage === "result") && result && (
                    <motion.div
                        key="vote-reveal"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center justify-center gap-6 px-8 text-center"
                    >
                        {/* Name */}
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-lg text-white/60"
                        >
                            {result.name} là...
                        </motion.p>

                        {/* Role reveal card */}
                        <motion.div
                            initial={{ scale: 0, rotate: -10, opacity: 0 }}
                            animate={{
                                scale: stage === "result" ? 1 : [0, 1.2, 0.9, 1],
                                rotate: 0,
                                opacity: 1,
                            }}
                            transition={{
                                type: "spring",
                                stiffness: 200,
                                damping: 12,
                                delay: stage === "revealing" ? 0.4 : 0,
                            }}
                            className={`
                                w-56 h-72 rounded-3xl flex flex-col items-center justify-center gap-4
                                shadow-2xl
                                ${
                                    result.role === "spy"
                                        ? "bg-gradient-to-br from-red-500 to-red-700 shadow-red-500/40"
                                        : "bg-gradient-to-br from-emerald-500 to-emerald-700 shadow-emerald-500/40"
                                }
                            `}
                        >
                            <motion.span
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{
                                    delay: stage === "revealing" ? 0.8 : 0.2,
                                    type: "spring",
                                    stiffness: 300,
                                }}
                                className="text-6xl"
                            >
                                {result.role === "spy" ? "🕵️" : "👨‍🌾"}
                            </motion.span>

                            <motion.span
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    delay: stage === "revealing" ? 1.0 : 0.3,
                                }}
                                className="text-xl font-bold text-white uppercase tracking-wider"
                            >
                                {result.role === "spy"
                                    ? "Gián Điệp"
                                    : "Dân Làng"}
                            </motion.span>
                        </motion.div>

                        {/* Eliminated badge */}
                        <AnimatePresence>
                            {stage === "result" && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="px-4 py-2 rounded-full bg-white/10 text-white/50 text-sm"
                                >
                                    Đã bị loại khỏi trò chơi
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
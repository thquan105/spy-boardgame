import { useEffect, useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { useGameStore } from "../store/gameStore"
import { generateGame } from "../utils/game"

/* ── Confetti particle system ── */
type Particle = {
    id: number
    x: number
    size: number
    color: string
    delay: number
    duration: number
    drift: number
}

const SPY_COLORS = ["#ef4444", "#f87171", "#fca5a5", "#dc2626", "#fbbf24", "#f59e0b"]
const VILLAGER_COLORS = ["#10b981", "#34d399", "#6ee7b7", "#059669", "#fbbf24", "#38bdf8"]

function useConfetti(winner: "spy" | "villager" | null, count = 50): Particle[] {
    return useMemo(() => {
        const colors = winner === "spy" ? SPY_COLORS : VILLAGER_COLORS
        return Array.from({ length: count }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            size: Math.random() * 8 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            delay: Math.random() * 2,
            duration: Math.random() * 2 + 2,
            drift: (Math.random() - 0.5) * 60,
        }))
    }, [winner, count])
}

/* ── Confetti component ── */
function Confetti({ particles }: { particles: Particle[] }) {
    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    initial={{
                        x: `${p.x}vw`,
                        y: "-5vh",
                        rotate: 0,
                        opacity: 1,
                    }}
                    animate={{
                        x: `${p.x + p.drift}vw`,
                        y: "110vh",
                        rotate: Math.random() * 720 - 360,
                        opacity: [1, 1, 0.8, 0],
                    }}
                    transition={{
                        duration: p.duration,
                        delay: p.delay,
                        ease: "easeIn",
                    }}
                    style={{
                        position: "absolute",
                        width: p.size,
                        height: p.size * 1.4,
                        borderRadius: p.size > 8 ? "50%" : "2px",
                        backgroundColor: p.color,
                    }}
                />
            ))}
        </div>
    )
}

/* ── Main EndScreen ── */
export default function EndScreen() {
    const players = useGameStore((s) => s.players)
    const winner = useGameStore((s) => s.winner)
    const resetGame = useGameStore((s) => s.resetGame)
    const setPlayers = useGameStore((s) => s.setPlayers)
    const setPhase = useGameStore((s) => s.setPhase)
    const resetTurn = useGameStore((s) => s.resetTurn)
    const usedKeywordIds = useGameStore((s) => s.usedKeywordIds)
    const addUsedKeywordId = useGameStore((s) => s.addUsedKeywordId)
    const selectedCategory = useGameStore((s) => s.selectedCategory)
    const lastCategory = useGameStore((s) => s.lastCategory)

    const [showDetails, setShowDetails] = useState(false)
    const confettiParticles = useConfetti(winner)

    const isSpy = winner === "spy"

    // Stagger reveal: show player list after a delay
    useEffect(() => {
        const t = setTimeout(() => setShowDetails(true), 1200)
        return () => clearTimeout(t)
    }, [])

    const handlePlayAgain = () => {
        const spyCount = players.filter((p) => p.role === "spy").length
        const freshPlayers = players.map((p) => ({
            ...p,
            eliminated: false,
            role: "villager" as const,
            keyword: "",
        }))
        const result = generateGame(freshPlayers, spyCount, usedKeywordIds, lastCategory, selectedCategory)
        setPlayers(result.players)
        addUsedKeywordId(result.pairId)
        useGameStore.getState().setLastCategory(result.pairCategory)
        resetTurn()
        setPhase("deal")
    }

    const handleResetSetup = () => {
        resetGame()
    }

    return (
        <div className="h-screen w-screen flex flex-col items-center justify-center select-none overflow-hidden relative">
            {/* Confetti */}
            <Confetti particles={confettiParticles} />

            {/* Themed background glow */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5 }}
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: isSpy
                        ? "radial-gradient(ellipse at center top, rgba(239,68,68,0.15) 0%, transparent 60%)"
                        : "radial-gradient(ellipse at center top, rgba(16,185,129,0.15) 0%, transparent 60%)",
                }}
            />

            <div className="relative z-10 flex flex-col items-center gap-6 px-6 w-full max-w-lg">
                {/* ── Winner announcement ── */}
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                        type: "spring",
                        stiffness: 180,
                        damping: 12,
                        delay: 0.2,
                    }}
                    className="text-center space-y-3"
                >
                    {/* Trophy / Icon */}
                    <motion.div
                        initial={{ y: -30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                        className="text-7xl"
                    >
                        {isSpy ? "🕵️" : "🏆"}
                    </motion.div>

                    {/* Winner text */}
                    <motion.h1
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.7, duration: 0.4 }}
                        className={`text-3xl font-extrabold tracking-tight ${
                            isSpy ? "text-red-400" : "text-emerald-400"
                        }`}
                    >
                        {isSpy ? "Gián điệp thắng!" : "Dân làng thắng!"}
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.5 }}
                        transition={{ delay: 1.0 }}
                        className="text-sm text-white/50"
                    >
                        {isSpy
                            ? "Gián điệp đã qua mặt tất cả mọi người"
                            : "Dân làng đã tìm ra tất cả gián điệp"}
                    </motion.p>
                </motion.div>

                {/* ── Player results ── */}
                <AnimatePresence>
                    {showDetails && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                            className="w-full space-y-2 mt-2"
                        >
                            <p className="text-xs text-white/30 uppercase tracking-widest text-center mb-3">
                                Kết quả
                            </p>

                            {players.map((p, i) => (
                                <motion.div
                                    key={p.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{
                                        delay: i * 0.08,
                                        duration: 0.3,
                                    }}
                                    className={`
                                        flex items-center justify-between p-3.5 rounded-2xl
                                        ${
                                            p.eliminated
                                                ? "bg-white/[0.03] opacity-40"
                                                : p.role === "spy"
                                                  ? "bg-red-500/10 ring-1 ring-red-500/20"
                                                  : "bg-white/[0.06]"
                                        }
                                    `}
                                >
                                    {/* Left: name + role */}
                                    <div className="flex items-center gap-3">
                                        <span className="text-xl">
                                            {p.role === "spy" ? "🕵️" : "👨‍🌾"}
                                        </span>
                                        <div>
                                            <p
                                                className={`font-medium text-sm ${
                                                    p.eliminated
                                                        ? "line-through text-white/40"
                                                        : "text-white/90"
                                                }`}
                                            >
                                                {p.name}
                                            </p>
                                            <p
                                                className={`text-xs ${
                                                    p.role === "spy"
                                                        ? "text-red-400/70"
                                                        : "text-white/30"
                                                }`}
                                            >
                                                {p.role === "spy"
                                                    ? "Gián điệp"
                                                    : "Dân làng"}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Right: keyword + status */}
                                    <div className="text-right">
                                        <p
                                            className={`text-sm font-mono ${
                                                p.eliminated
                                                    ? "text-white/25"
                                                    : "text-white/60"
                                            }`}
                                        >
                                            {p.keyword}
                                        </p>
                                        {p.eliminated && (
                                            <p className="text-[10px] text-red-400/50 uppercase">
                                                Bị loại
                                            </p>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* ── Action buttons ── */}
                <AnimatePresence>
                    {showDetails && (
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.3 }}
                            className="flex gap-3 mt-4 w-full"
                        >
                            <motion.button
                                whileTap={{ scale: 0.95 }}
                                onClick={handleResetSetup}
                                className="flex-1 py-4 rounded-2xl bg-white/[0.07] text-white/60
                                           font-medium text-sm hover:bg-white/[0.12] transition-colors"
                            >
                                ⚙️ Setup lại
                            </motion.button>

                            <motion.button
                                whileTap={{ scale: 0.95 }}
                                onClick={handlePlayAgain}
                                className={`flex-1 py-4 rounded-2xl font-semibold text-white text-sm
                                           shadow-lg transition-colors ${
                                               isSpy
                                                   ? "bg-red-500 hover:bg-red-600 shadow-red-500/25"
                                                   : "bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/25"
                                           }`}
                            >
                                🔁 Chơi lại
                            </motion.button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    )
}
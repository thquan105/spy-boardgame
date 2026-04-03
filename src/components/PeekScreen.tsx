import { useCallback, useRef, useState, useEffect } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { useGameStore, type Player } from "../store/gameStore"

type PeekStage = "select" | "confirm" | "revealed"

const TAP_LOCK_MS = 350
const SLIDE_X = 50

export default function PeekScreen() {
    const isOpen = useGameStore((s) => s.isPeekOpen)
    const closePeek = useGameStore((s) => s.closePeek)
    const players = useGameStore((s) => s.players)
    const hideRole = useGameStore((s) => s.hideRole)

    const [stage, setStage] = useState<PeekStage>("select")
    const [selected, setSelected] = useState<Player | null>(null)
    const locked = useRef(false)

    // Reset state whenever screen is opened
    useEffect(() => {
        if (isOpen) {
            setStage("select")
            setSelected(null)
            locked.current = false
        }
    }, [isOpen])

    const alivePlayers = players.filter((p) => !p.eliminated)

    const withLock = useCallback((action: () => void) => {
        if (locked.current) return
        locked.current = true
        action()
        setTimeout(() => {
            locked.current = false
        }, TAP_LOCK_MS)
    }, [])

    const handleSelectPlayer = (player: Player) => {
        withLock(() => {
            setSelected(player)
            setStage("confirm")
        })
    }

    const handleReveal = () => {
        withLock(() => setStage("revealed"))
    }

    const handleBack = () => {
        withLock(() => {
            if (stage === "revealed" || stage === "confirm") {
                setStage("select")
                setSelected(null)
            } else {
                closePeek()
            }
        })
    }

    return (
        <AnimatePresence mode="wait">
            {isOpen && (
                <motion.div
                    key="peek-screen-root"
                    initial={{ opacity: 0, x: SLIDE_X }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: SLIDE_X }}
                    transition={{
                        duration: 0.28,
                        ease: [0.25, 0.1, 0.25, 1],
                    }}
                    className="fixed inset-0 z-[200] bg-slate-900 flex flex-col pointer-events-auto overflow-hidden"
                >
                    {/* Top Bar for Peek Screen */}
                    <div className="absolute top-0 left-0 w-full px-4 pt-12 pb-4 sm:pt-6 flex justify-start z-10">
                        <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={() => withLock(closePeek)}
                            className="px-3 py-2 rounded-xl bg-white/[0.06] text-white/60 text-[11px] font-medium uppercase tracking-wider hover:bg-white/[0.12] active:bg-white/[0.15] transition-all"
                        >
                            ❮ Trở lại
                        </motion.button>
                    </div>

                    <div className="flex-1 flex flex-col items-center justify-center p-6 w-full">
                        <div className="w-full max-w-sm">
                            <AnimatePresence mode="wait">
                                {/* ── Stage: Select player ── */}
                                {stage === "select" && (
                                    <motion.div
                                        key="peek-select"
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        transition={{ duration: 0.2 }}
                                        className="space-y-6"
                                    >
                                        <div className="text-center space-y-2">
                                            <h2 className="text-2xl font-bold text-white">Bạn là ai?</h2>
                                            <p className="text-sm text-white/40">
                                                Chọn tên của bạn để xem từ khóa một cách bí mật
                                            </p>
                                        </div>

                                        <div className="space-y-3">
                                            {alivePlayers.map((p, i) => (
                                                <motion.button
                                                    key={p.id}
                                                    initial={{ opacity: 0, x: -20 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: i * 0.05 }}
                                                    whileTap={{ scale: 0.97 }}
                                                    onClick={() => handleSelectPlayer(p)}
                                                    className="w-full py-4 rounded-2xl bg-white/[0.05] border border-white/5
                                                               text-white/80 font-medium text-base shadow-sm
                                                               hover:bg-white/[0.08] transition-colors"
                                                >
                                                    {p.name}
                                                </motion.button>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                {/* ── Stage: Confirm (tap to reveal) ── */}
                                {stage === "confirm" && selected && (
                                    <motion.div
                                        key="peek-confirm"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ duration: 0.25 }}
                                        onClick={handleReveal}
                                        className="bg-white/[0.03] rounded-3xl p-10 text-center
                                                   cursor-pointer border border-white/[0.05] hover:border-white/[0.1]
                                                   space-y-8 shadow-2xl transition-colors"
                                    >
                                        <h3 className="text-lg font-medium text-white/70">
                                            {selected.name}
                                        </h3>

                                        <motion.div
                                            animate={{ opacity: [0.3, 0.8, 0.3] }}
                                            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                                            className="space-y-4"
                                        >
                                            <div className="text-5xl drop-shadow-md">🔒</div>
                                            <p className="text-white/50 text-sm tracking-widest uppercase">
                                                Chạm để xem
                                            </p>
                                        </motion.div>

                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                handleBack()
                                            }}
                                            className="text-white/30 text-xs hover:text-white/60 transition-colors py-2 px-4"
                                        >
                                            CHỌN LẠI
                                        </button>
                                    </motion.div>
                                )}

                                {/* ── Stage: Revealed ── */}
                                {stage === "revealed" && selected && (
                                    <motion.div
                                        key="peek-revealed"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                        onClick={() => withLock(closePeek)}
                                        className="bg-indigo-500/10 rounded-3xl p-10 text-center
                                                   cursor-pointer border border-indigo-500/20 shadow-xl shadow-indigo-500/5
                                                   space-y-6"
                                    >
                                        <h3 className="text-lg font-medium text-white/50">
                                            {selected.name}
                                        </h3>

                                        {!hideRole && (
                                            <p
                                                className={`text-xs font-bold uppercase tracking-widest ${
                                                    selected.role === "spy"
                                                        ? "text-red-400"
                                                        : "text-emerald-400"
                                                }`}
                                            >
                                                {selected.role === "spy" ? "🕵️ Gián điệp" : "👨‍🌾 Dân làng"}
                                            </p>
                                        )}

                                        <motion.div
                                            initial={{ opacity: 0, y: 15, filter: "blur(12px)" }}
                                            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                            transition={{ delay: 0.1, duration: 0.5 }}
                                            className="py-4"
                                        >
                                            <p className="text-4xl font-bold text-white tracking-tight drop-shadow-lg">
                                                {selected.keyword}
                                            </p>
                                        </motion.div>

                                        <motion.p
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 0.4 }}
                                            transition={{ delay: 0.5 }}
                                            className="text-xs text-white/50 uppercase tracking-widest pt-2"
                                        >
                                            Chạm để đóng
                                        </motion.p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

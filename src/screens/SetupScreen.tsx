import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useGameStore, type Player, type Role } from "../store/gameStore"
import { generateGame } from "../utils/game"
import { CATEGORY_LABELS, KEYWORDS } from "../data/keywords"

function validateNames(names: string[]) {
    const cleaned = names.map((n) => n.trim().toLowerCase())
    const set = new Set(cleaned)

    if (cleaned.some((n) => n === "")) {
        return "Tên không được để trống"
    }
    if (set.size !== cleaned.length) {
        return "Tên người chơi phải khác nhau"
    }
    return null
}

export default function SetupScreen() {
    const setPlayers = useGameStore((s) => s.setPlayers)
    const setPhase = useGameStore((s) => s.setPhase)
    const setHideRole = useGameStore((s) => s.setHideRole)
    const resetTurn = useGameStore((s) => s.resetTurn)
    const usedKeywordIds = useGameStore((s) => s.usedKeywordIds)
    const addUsedKeywordId = useGameStore((s) => s.addUsedKeywordId)
    const selectedCategory = useGameStore((s) => s.selectedCategory)
    const openCategoryModal = useGameStore((s) => s.openCategoryModal)
    const lastCategory = useGameStore((s) => s.lastCategory)
    const setStoreDescribeTime = useGameStore((s) => s.setDescribeTime)
    const initialDescribeTime = useGameStore((s) => s.describeTime)

    const [playerCount, setPlayerCount] = useState(5)
    const [spyCount, setSpyCount] = useState(1)
    const [describeTime, setDescribeTime] = useState(initialDescribeTime)
    const [names, setNames] = useState<string[]>(Array(5).fill(""))
    const [hideRole, setHide] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const handlePlayerCountChange = (count: number) => {
        setPlayerCount(count)
        setNames((prev) => {
            if (count > prev.length) {
                return prev.concat(Array(count - prev.length).fill(""))
            }
            return prev.slice(0, count)
        })
        setSpyCount((prev) => Math.min(prev, Math.floor(count / 2)))
    }

    const startGame = () => {
        setError(null)

        if (spyCount >= playerCount) {
            setError("Gián điệp phải ít hơn người chơi")
            return
        }
        const validationError = validateNames(names)
        if (validationError) {
            setError(validationError)
            return
        }

        const players: Player[] = names.map((n, i) => ({
            id: i,
            name: n || `Player ${i + 1}`,
            role: "villager" as Role,
            keyword: "",
            eliminated: false,
        }))

        const result = generateGame(players, spyCount, usedKeywordIds, lastCategory, selectedCategory)
        setPlayers(result.players)
        addUsedKeywordId(result.pairId)
        useGameStore.getState().setLastCategory(result.pairCategory)
        setHideRole(hideRole)
        setStoreDescribeTime(describeTime)
        resetTurn()
        setPhase("deal")
    }

    const maxSpy = Math.max(1, Math.floor(playerCount / 2))

    const availableCount =
        selectedCategory === "all"
            ? KEYWORDS.length
            : KEYWORDS.filter((k) => k.category === selectedCategory).length

    return (
        <div className="h-screen w-screen flex flex-col items-center select-none overflow-y-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="w-full max-w-md px-6 py-8 space-y-6"
            >
                {/* ── Header ── */}
                <div className="text-center space-y-2 pt-4">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{
                            type: "spring",
                            stiffness: 200,
                            damping: 12,
                            delay: 0.1,
                        }}
                        className="text-5xl"
                    >
                        🕵️
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-2xl font-bold text-white tracking-tight"
                    >
                        Spy Card Game
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.4 }}
                        transition={{ delay: 0.35 }}
                        className="text-sm text-white/40"
                    >
                        Thiết lập trò chơi của bạn
                    </motion.p>
                </div>

                {/* ── Player Count ── */}
                <motion.div
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white/[0.05] rounded-2xl p-4 space-y-3"
                >
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-white/60">
                            👥 Số người chơi
                        </span>
                        <span className="text-lg font-bold text-indigo-400 tabular-nums">
                            {playerCount}
                        </span>
                    </div>
                    <input
                        type="range"
                        min={3}
                        max={10}
                        value={playerCount}
                        onChange={(e) =>
                            handlePlayerCountChange(Number(e.target.value))
                        }
                        className="w-full accent-indigo-500 h-2 bg-white/10 rounded-full
                                   appearance-none cursor-pointer
                                   [&::-webkit-slider-thumb]:appearance-none
                                   [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5
                                   [&::-webkit-slider-thumb]:rounded-full
                                   [&::-webkit-slider-thumb]:bg-indigo-500
                                   [&::-webkit-slider-thumb]:shadow-lg
                                   [&::-webkit-slider-thumb]:shadow-indigo-500/30"
                    />
                    <div className="flex justify-between text-[10px] text-white/20 px-0.5">
                        <span>3</span>
                        <span>10</span>
                    </div>
                </motion.div>

                {/* ── Spy Count ── */}
                <motion.div
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white/[0.05] rounded-2xl p-4 space-y-3"
                >
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-white/60">
                            🕵️ Số gián điệp
                        </span>
                        <span className="text-lg font-bold text-red-400 tabular-nums">
                            {spyCount}
                        </span>
                    </div>
                    <input
                        type="range"
                        min={1}
                        max={maxSpy}
                        value={spyCount}
                        onChange={(e) => setSpyCount(Number(e.target.value))}
                        className="w-full accent-red-500 h-2 bg-white/10 rounded-full
                                   appearance-none cursor-pointer
                                   [&::-webkit-slider-thumb]:appearance-none
                                   [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5
                                   [&::-webkit-slider-thumb]:rounded-full
                                   [&::-webkit-slider-thumb]:bg-red-500
                                   [&::-webkit-slider-thumb]:shadow-lg
                                   [&::-webkit-slider-thumb]:shadow-red-500/30"
                    />
                    <div className="flex justify-between text-[10px] text-white/20 px-0.5">
                        <span>1</span>
                        <span>{maxSpy}</span>
                    </div>

                    {/* Ratio badge */}
                    <div className="flex justify-center">
                        <div className="text-xs text-white/30 bg-white/[0.05] rounded-full px-3 py-1">
                            Tỷ lệ: {spyCount} Gián điệp / {playerCount - spyCount}{" "}
                            dân làng
                        </div>
                    </div>
                </motion.div>

                {/* ── Describe Time ── */}
                <motion.div
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.32 }}
                    className="bg-white/[0.05] rounded-2xl p-4 space-y-3"
                >
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-white/60">
                            ⏱️ Thời gian mô tả
                        </span>
                        <span className="text-lg font-bold text-blue-400 tabular-nums">
                            {describeTime}s
                        </span>
                    </div>
                    <input
                        type="range"
                        min={30}
                        max={120}
                        step={15}
                        value={describeTime}
                        onChange={(e) => setDescribeTime(Number(e.target.value))}
                        className="w-full accent-blue-500 h-2 bg-white/10 rounded-full
                                   appearance-none cursor-pointer
                                   [&::-webkit-slider-thumb]:appearance-none
                                   [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5
                                   [&::-webkit-slider-thumb]:rounded-full
                                   [&::-webkit-slider-thumb]:bg-blue-500
                                   [&::-webkit-slider-thumb]:shadow-lg
                                   [&::-webkit-slider-thumb]:shadow-blue-500/30"
                    />
                    <div className="flex justify-between text-[10px] text-white/20 px-0.5">
                        <span>30s</span>
                        <span>120s</span>
                    </div>
                </motion.div>

                {/* ── Category Selection ── */}
                <motion.div
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.35 }}
                    className="space-y-2"
                >
                    <div className="flex items-center justify-between px-1">
                        <span className="text-xs text-white/30 uppercase tracking-widest">
                            Chủ đề
                        </span>
                        <span className="text-[10px] text-white/20">
                            {availableCount} cặp từ
                        </span>
                    </div>

                    <button
                        onClick={openCategoryModal}
                        className="w-full flex items-center justify-between px-5 py-4 rounded-xl
                                   bg-white/[0.06] hover:bg-white/[0.08] active:scale-[0.98]
                                   border border-white/5 transition-all duration-200"
                    >
                        <span className="text-white/80 font-medium">
                            {selectedCategory === "all"
                                ? "🎲 Ngẫu nhiên"
                                : CATEGORY_LABELS[selectedCategory] || selectedCategory}
                        </span>
                        <span className="text-white/30 opacity-60">❯</span>
                    </button>
                </motion.div>

                {/* ── Player Names ── */}
                <motion.div
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="space-y-2"
                >
                    <p className="text-xs text-white/30 uppercase tracking-widest px-1">
                        Tên người chơi
                    </p>
                    <div className="space-y-2">
                        <AnimatePresence mode="popLayout">
                            {names.map((n, i) => (
                                <motion.div
                                    key={`player-${i}`}
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20 text-xs font-mono">
                                            {String(i + 1).padStart(2, "0")}
                                        </span>
                                        <input
                                            className="w-full pl-10 pr-4 py-3 bg-white/[0.06] rounded-xl
                                                       text-sm text-white placeholder:text-white/20
                                                       border border-transparent
                                                       focus:border-indigo-500/40 focus:bg-white/[0.08]
                                                       focus:outline-none transition-all duration-200"
                                            placeholder={`Player ${i + 1}`}
                                            value={n}
                                            onChange={(e) => {
                                                const copy = [...names]
                                                copy[i] = e.target.value
                                                setNames(copy)
                                            }}
                                        />
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </motion.div>

                {/* ── Options ── */}
                <motion.div
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                    className="flex items-center justify-between bg-white/[0.05] rounded-2xl p-4"
                >
                    <div>
                        <p className="text-sm text-white/70">🙈 Ẩn vai trò</p>
                        <p className="text-xs text-white/30 mt-0.5">
                            Chỉ hiện từ khóa khi chia bài
                        </p>
                    </div>
                    {/* Custom toggle */}
                    <button
                        onClick={() => setHide(!hideRole)}
                        className={`
                            relative w-12 h-7 rounded-full transition-colors duration-200
                            ${hideRole ? "bg-indigo-500" : "bg-white/10"}
                        `}
                    >
                        <motion.div
                            animate={{ x: hideRole ? 20 : 2 }}
                            transition={{
                                type: "spring",
                                stiffness: 500,
                                damping: 30,
                            }}
                            className="absolute top-1 w-5 h-5 bg-white rounded-full shadow-md"
                        />
                    </button>
                </motion.div>

                {/* ── Error message ── */}
                <AnimatePresence>
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -5, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: "auto" }}
                            exit={{ opacity: 0, y: -5, height: 0 }}
                            className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3
                                       text-red-400 text-sm text-center"
                        >
                            ⚠️ {error}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* ── Start button ── */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="pb-8"
                >
                    <motion.button
                        whileTap={{ scale: 0.97 }}
                        onClick={startGame}
                        className="w-full py-4 rounded-2xl bg-indigo-500 text-white font-semibold
                                   text-base shadow-lg shadow-indigo-500/25
                                   hover:bg-indigo-600 active:bg-indigo-700
                                   transition-colors"
                    >
                        🎮 Bắt đầu trò chơi
                    </motion.button>
                </motion.div>
            </motion.div>
        </div>
    )
}
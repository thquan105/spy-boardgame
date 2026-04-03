import { AnimatePresence, motion } from "framer-motion"
import { useGameStore } from "../store/gameStore"
import { CATEGORIES, CATEGORY_LABELS, KEYWORDS } from "../data/keywords"

export default function CategoryModal() {
    const isOpen = useGameStore((s) => s.isCategoryModalOpen)
    const close = useGameStore((s) => s.closeCategoryModal)
    const selectedCategory = useGameStore((s) => s.selectedCategory)
    const setSelectedCategory = useGameStore((s) => s.setSelectedCategory)

    // Calculate pair counts per category
    const getCount = (cat: string | "all") => {
        if (cat === "all") return KEYWORDS.length
        return KEYWORDS.filter((k) => k.category === cat).length
    }

    // Prepare list of categories, sorted alphabetically by label
    const sortedCategories = [...CATEGORIES].sort((a, b) => {
        const labelA = CATEGORY_LABELS[a] || a
        const labelB = CATEGORY_LABELS[b] || b
        // Strip emojis for sorting using regex if needed, or simply sort by raw string
        return labelA.localeCompare(labelB)
    })

    const handleSelect = (cat: string | "all") => {
        setSelectedCategory(cat)
        close()
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        key="cat-backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={close}
                        className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
                    />

                    {/* Modal bottom sheet */}
                    <motion.div
                        key="cat-modal"
                        initial={{ opacity: 0, y: "100%" }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: "100%" }}
                        transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 30,
                        }}
                        className="fixed inset-0 z-[101] flex flex-col justify-end pointer-events-none sm:items-center sm:justify-center sm:p-6"
                    >
                        <div
                            className="bg-slate-800 w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl shadow-2xl shadow-black/50
                                       pointer-events-auto flex flex-col max-h-[85vh]"
                        >
                            {/* Drag handle (visual only) */}
                            <div className="w-full flex justify-center pt-4 pb-2 sm:hidden">
                                <div className="w-12 h-1.5 rounded-full bg-white/20" />
                            </div>

                            {/* Header */}
                            <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between">
                                <h2 className="text-lg font-bold text-white">
                                    Chọn chủ đề
                                </h2>
                                <button
                                    onClick={close}
                                    className="p-2 -mr-2 text-white/40 hover:text-white/80 transition-colors"
                                >
                                    ✕
                                </button>
                            </div>

                            {/* Scrollable List */}
                            <div className="overflow-y-auto px-4 py-2 custom-scrollbar">
                                <div className="space-y-1">
                                    {/* Option: ALL */}
                                    <button
                                        onClick={() => handleSelect("all")}
                                        className={`w-full flex items-center justify-between p-4 rounded-2xl transition-colors
                                            ${
                                                selectedCategory === "all"
                                                    ? "bg-indigo-500/20 text-indigo-300"
                                                    : "hover:bg-white/[0.06] text-white/80"
                                            }
                                        `}
                                    >
                                        <div className="flex items-center gap-3">
                                            <span className="text-xl">🎲</span>
                                            <span className="font-medium text-base">
                                                Ngẫu nhiên
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="text-xs opacity-50">
                                                {getCount("all")} cặp
                                            </span>
                                            {selectedCategory === "all" && (
                                                <span className="text-indigo-400">✓</span>
                                            )}
                                        </div>
                                    </button>

                                    {/* Categorized Options */}
                                    {sortedCategories.map((cat) => {
                                        const isSelected = selectedCategory === cat
                                        return (
                                            <button
                                                key={cat}
                                                onClick={() => handleSelect(cat)}
                                                className={`w-full flex items-center justify-between p-4 rounded-2xl transition-colors
                                                    ${
                                                        isSelected
                                                            ? "bg-indigo-500/20 text-indigo-300"
                                                            : "hover:bg-white/[0.06] text-white/80"
                                                    }
                                                `}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <span className="font-medium text-base">
                                                        {CATEGORY_LABELS[cat] || cat}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <span className="text-xs opacity-50">
                                                        {getCount(cat)} cặp
                                                    </span>
                                                    {isSelected && (
                                                        <span className="text-indigo-400">✓</span>
                                                    )}
                                                </div>
                                            </button>
                                        )
                                    })}
                                </div>
                            </div>
                            
                            {/* Bottom padding for mobile screens */}
                            <div className="h-6 sm:h-2 shrink-0" />
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}

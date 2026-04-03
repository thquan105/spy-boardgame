import { AnimatePresence, motion } from "framer-motion"
import { useGameStore } from "../store/gameStore"

export default function AbortModal() {
    const isOpen = useGameStore((s) => s.isAbortOpen)
    const close = useGameStore((s) => s.closeAbortModal)
    const reset = useGameStore((s) => s.resetGame)

    const handleConfirm = () => {
        close()
        reset()
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        key="abort-backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={close}
                        className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
                    />

                    {/* Modal */}
                    <motion.div
                        key="abort-modal"
                        initial={{ opacity: 0, scale: 0.85, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 10 }}
                        transition={{
                            type: "spring",
                            stiffness: 350,
                            damping: 25,
                        }}
                        className="fixed inset-0 z-[101] flex items-center justify-center p-6
                                   pointer-events-none"
                    >
                        <div
                            className="bg-slate-800 border border-white/10 rounded-3xl p-6
                                       w-full max-w-sm shadow-2xl shadow-black/40
                                       pointer-events-auto space-y-5"
                        >
                            {/* Icon */}
                            <div className="text-center text-4xl">⚠️</div>

                            {/* Title */}
                            <div className="text-center space-y-2">
                                <h2 className="text-lg font-bold text-white">
                                    Hủy ván chơi?
                                </h2>
                                <p className="text-sm text-white/40 leading-relaxed">
                                    Bạn có chắc muốn hủy ván này?
                                    <br />
                                    Mọi tiến trình sẽ bị mất.
                                </p>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-3">
                                <motion.button
                                    whileTap={{ scale: 0.95 }}
                                    onClick={close}
                                    className="flex-1 py-3.5 rounded-2xl bg-white/[0.07]
                                               text-white/60 font-medium text-sm
                                               hover:bg-white/[0.12] transition-colors"
                                >
                                    Tiếp tục chơi
                                </motion.button>

                                <motion.button
                                    whileTap={{ scale: 0.95 }}
                                    onClick={handleConfirm}
                                    className="flex-1 py-3.5 rounded-2xl bg-red-500
                                               text-white font-semibold text-sm
                                               shadow-lg shadow-red-500/25
                                               hover:bg-red-600 transition-colors"
                                >
                                    Hủy ván
                                </motion.button>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}

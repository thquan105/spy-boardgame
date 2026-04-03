import { motion } from "framer-motion"
import { useGameStore } from "../store/gameStore"

/**
 * Reusable abort button for in-game screens.
 */
export default function AbortButton() {
    const openAbortModal = useGameStore((s) => s.openAbortModal)

    return (
        <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            whileTap={{ scale: 0.9 }}
            onClick={openAbortModal}
            className="px-3 py-2 rounded-xl
                       bg-white/[0.06] text-white/40 text-[11px] font-medium uppercase tracking-wider
                       hover:bg-white/[0.12] hover:text-white/60
                       active:bg-white/[0.15] transition-all duration-200"
        >
            ✕ Hủy ván
        </motion.button>
    )
}

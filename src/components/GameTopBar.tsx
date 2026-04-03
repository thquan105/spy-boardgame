import { useGameStore } from "../store/gameStore"
import AbortButton from "./AbortButton"

type GameTopBarProps = {
    progressText?: string
    showPeek?: boolean
}

export default function GameTopBar({ progressText, showPeek = true }: GameTopBarProps) {
    const openPeek = useGameStore((s) => s.openPeek)

    return (
        <div className="absolute top-0 left-0 w-full px-4 pt-12 pb-4 sm:pt-6 flex items-start justify-between z-40 pointer-events-none">
            {/* Left: Peek Keyword Conditional */}
            <div className="pointer-events-auto flex-1 flex justify-start">
                {showPeek && (
                    <button
                        onClick={openPeek}
                        className="px-3 py-2 rounded-xl bg-white/[0.06] text-white/50 text-[11px] font-medium uppercase tracking-wider
                                   hover:bg-white/[0.12] hover:text-white/70 active:bg-white/[0.15] transition-all duration-200"
                    >
                        👁️ Xem lại
                    </button>
                )}
            </div>

            {/* Center: Progress or empty */}
            <div className="flex-1 flex justify-center mt-2 pointer-events-auto">
                {progressText && (
                    <span className="text-[11px] text-white/40 font-mono tracking-widest uppercase">
                        {progressText}
                    </span>
                )}
            </div>

            {/* Right: Abort Button */}
            <div className="pointer-events-auto flex-1 flex justify-end">
                <AbortButton />
            </div>
        </div>
    )
}

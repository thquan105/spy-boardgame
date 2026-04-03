import { useRef } from "react"
import { useGameStore, type Phase } from "./store/gameStore"
import SetupScreen from "./screens/SetupScreen"
import DealScreen from "./screens/DealScreen"
import DescribeScreen from "./screens/DescribeScreen"
import VoteScreen from "./screens/VoteScreen"
import EndScreen from "./screens/EndScreen"
import { AnimatePresence, motion } from "framer-motion"
import AbortModal from "./components/AbortModal"
import CategoryModal from "./components/CategoryModal"
import PeekScreen from "./components/PeekScreen"
import AudioManager from "./components/AudioManager"

const SCREENS: Record<Phase, React.FC> = {
  setup: SetupScreen,
  deal: DealScreen,
  describe: DescribeScreen,
  vote: VoteScreen,
  end: EndScreen,
}

/**
 * Ordered phase indices for direction-aware transitions.
 * Higher index = "forward" in the game flow.
 */
const PHASE_ORDER: Record<Phase, number> = {
  setup: 0,
  deal: 1,
  describe: 2,
  vote: 3,
  end: 4,
}

/** Slide distance in pixels — keep small for a subtle effect */
const SLIDE_X = 60

export default function App() {
  const phase = useGameStore((s) => s.phase)
  const prevPhaseRef = useRef<Phase>(phase)

  // Determine direction: forward (left-to-right flow) or backward
  const direction =
    PHASE_ORDER[phase] >= PHASE_ORDER[prevPhaseRef.current] ? 1 : -1

  // Update ref AFTER computing direction
  prevPhaseRef.current = phase

  const Screen = SCREENS[phase]

  return (
    <div className="h-screen w-screen overflow-hidden bg-slate-900">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={phase}
          initial={{
            opacity: 0,
            x: direction * SLIDE_X,
            scale: 0.97,
          }}
          animate={{
            opacity: 1,
            x: 0,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            x: direction * -SLIDE_X,
            scale: 0.97,
          }}
          transition={{
            duration: 0.28,
            ease: [0.25, 0.1, 0.25, 1],
          }}
          className="h-full w-full"
        >
          <Screen />
        </motion.div>
      </AnimatePresence>

      {/* Global components — mounted at root, above all screens */}
      <AudioManager />
      <AbortModal />
      <CategoryModal />
      <PeekScreen />
    </div>
  )
}
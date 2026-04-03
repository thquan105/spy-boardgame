import { motion, useAnimation } from "framer-motion"
import { type ReactNode, useEffect } from "react"

type Props = {
  flipped: boolean
  children: ReactNode
}

export default function FlipCard({ flipped, children }: Props) {
  const controls = useAnimation()

  useEffect(() => {
    controls.start({
      rotateY: flipped ? 180 : 0,
      transition: {
        duration: 0.7,
        ease: [0.23, 1, 0.32, 1], // custom cubic-bezier for premium feel
      },
    })
  }, [flipped, controls])

  return (
    <motion.div
      className="w-72 h-96 cursor-pointer"
      style={{ perspective: 1200 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      <motion.div
        className="relative w-full h-full"
        animate={controls}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* ── FRONT FACE ── */}
        <div
          className="absolute inset-0 rounded-3xl flex flex-col items-center justify-center gap-4"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            background:
              "linear-gradient(145deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 100%)",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: `
              0 4px 24px rgba(0,0,0,0.3),
              0 1px 0 rgba(255,255,255,0.05) inset,
              0 -1px 0 rgba(0,0,0,0.2) inset
            `,
          }}
        >
          {/* Decorative pattern */}
          <div
            className="absolute inset-0 rounded-3xl opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
              backgroundSize: "24px 24px",
            }}
          />

          {/* Icon */}
          <motion.div
            animate={{
              y: [0, -6, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 2.5,
              ease: "easeInOut",
            }}
            className="text-4xl opacity-60"
          >
            🃏
          </motion.div>

          {/* Label */}
          <div className="text-center space-y-1">
            <p className="text-white/50 text-sm font-medium tracking-wide">
              Chạm để xem
            </p>
            <motion.div
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{
                repeat: Infinity,
                duration: 2,
                ease: "easeInOut",
              }}
              className="text-xs text-white/25"
            >
              tap to reveal
            </motion.div>
          </div>

          {/* Bottom accent line */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-white/10" />
        </div>

        {/* ── BACK FACE ── */}
        <div
          className="absolute inset-0 rounded-3xl flex items-center justify-center"
          style={{
            transform: "rotateY(180deg)",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            background:
              "linear-gradient(145deg, #6366f1 0%, #4f46e5 50%, #4338ca 100%)",
            border: "1px solid rgba(255,255,255,0.1)",
            boxShadow: `
              0 8px 32px rgba(99,102,241,0.3),
              0 2px 0 rgba(255,255,255,0.1) inset,
              0 -2px 0 rgba(0,0,0,0.15) inset
            `,
          }}
        >
          {/* Shine overlay */}
          <div
            className="absolute inset-0 rounded-3xl pointer-events-none"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 50%, rgba(0,0,0,0.1) 100%)",
            }}
          />

          {/* Content */}
          <div className="relative z-10 text-2xl font-bold text-white">
            {children}
          </div>

          {/* Corner accent */}
          <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-white/20" />
          <div className="absolute bottom-4 left-4 w-2 h-2 rounded-full bg-white/20" />
        </div>
      </motion.div>
    </motion.div>
  )
}
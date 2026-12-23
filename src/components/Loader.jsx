import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

const GREETINGS = [
  'WELCOME TO MY DIGITAL SPACE',
  'WHERE TECHNOLOGY MEETS CREATIVITY',
  'IDEAS. INNOVATION. DIGITAL EXPERIENCES.',
]

const STATUS_MESSAGES = {
  init: 'Initializing experience...',
  env: 'Preparing digital environment...',
  creative: 'Loading creative elements...',
  connect: 'Connecting technology...',
  online: 'System online.',
}

export default function Loader({ scene, greetingIndex, statusKey, assetsReady, onSkip }) {
  const prefersReduced = useReducedMotion()
  const isOnline = scene === 4

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="GK Welcome Experience"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: prefersReduced ? 1 : 1.03,
        transition: { duration: prefersReduced ? 0.2 : 0.7, ease: [0.22, 1, 0.36, 1] },
      }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 select-none overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 75% 65% at 50% 45%, rgba(16, 10, 35, 0.76) 0%, rgba(3, 15, 27, 0.86) 55%, rgba(2, 7, 17, 0.94) 100%)',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
      }}
    >
      {/* Subtle Concentric Energy Waves */}
      {!prefersReduced && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
          <motion.div
            animate={{ scale: [0.95, 1.12, 0.95], opacity: [0.18, 0.34, 0.18] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] rounded-full border border-[#4169E1]/25"
          />
          <motion.div
            animate={{ scale: [1.06, 0.92, 1.06], opacity: [0.12, 0.26, 0.12] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute w-[440px] h-[440px] sm:w-[600px] sm:h-[600px] rounded-full border border-[#8B7CFF]/20"
          />
        </div>
      )}

      {/* Main Center Stage */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl w-full">
        {/* Scene 1: Circular Geometric Structure -> Scene 2+: GK Identity + Circular Portrait */}
        <div className="relative w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center mb-8">
          {/* Atmospheric Glow */}
          <motion.div
            animate={
              isOnline
                ? { scale: 1.18, opacity: 0.95 }
                : { scale: 1, opacity: scene >= 2 ? 0.7 : 0.45 }
            }
            transition={{ duration: 0.7 }}
            className="absolute -inset-6 rounded-full pointer-events-none"
            style={{
              background: isOnline
                ? 'radial-gradient(circle, rgba(53,213,232,0.38) 0%, rgba(139,124,255,0.28) 48%, transparent 72%)'
                : 'radial-gradient(circle, rgba(65,105,225,0.26) 0%, rgba(139,124,255,0.18) 48%, transparent 72%)',
            }}
            aria-hidden="true"
          />

          {/* Rotating Cyan/Violet Border */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute -inset-1.5 rounded-full pointer-events-none ${
              prefersReduced ? '' : 'portrait-ring-spin'
            }`}
            style={{
              background:
                'conic-gradient(from 0deg, rgba(53,213,232,0.95) 0deg, transparent 90deg, rgba(139,124,255,0.88) 180deg, transparent 270deg, rgba(65,105,225,0.95) 360deg)',
              mask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 1px))',
              WebkitMask:
                'radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 1px))',
            }}
            aria-hidden="true"
          />

          {/* Inner Circular Frame */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.82 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className={`relative w-full h-full rounded-full overflow-hidden border transition-shadow duration-700 flex items-center justify-center bg-[#020711]/90 ${
              isOnline
                ? 'border-[#35D5E8] shadow-[0_0_45px_rgba(53,213,232,0.45)]'
                : 'border-[#202D43] shadow-[0_18px_50px_-12px_rgba(65,105,225,0.45)]'
            }`}
          >
            {scene >= 2 ? (
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full h-full flex items-center justify-center"
              >
                <img
                  src="/assets/GK.jpg"
                  alt="Gokul Raja G"
                  className="absolute inset-0 w-full h-full object-cover object-[50%_18%] opacity-45"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(2,7,17,0.3) 0%, rgba(16,10,35,0.68) 100%)',
                  }}
                  aria-hidden="true"
                />
                <span className="relative z-10 text-4xl sm:text-5xl font-bold tracking-[0.2em] text-[#F4F6FC] pl-[0.2em] drop-shadow-[0_4px_18px_rgba(53,213,232,0.5)]">
                  GK
                </span>
              </motion.div>
            ) : (
              <div className="w-14 h-14 rounded-full border border-[#35D5E8]/50 flex items-center justify-center">
                <span className="w-2.5 h-2.5 rounded-full bg-[#35D5E8] animate-ping" />
              </div>
            )}
          </motion.div>
        </div>

        {/* Dynamic Scene Text Stage */}
        <div className="min-h-[116px] flex flex-col items-center justify-center mb-8">
          <AnimatePresence mode="wait">
            {scene === 1 && (
              <motion.div
                key="scene-1"
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.45 }}
                className="space-y-2"
              >
                <p className="text-sm sm:text-base tracking-[0.24em] text-[#35D5E8] uppercase pl-[0.24em]">
                  INITIALIZING GK EXPERIENCE...
                </p>
              </motion.div>
            )}

            {scene === 2 && (
              <motion.div
                key="scene-2"
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.5 }}
                className="space-y-2.5"
              >
                <h2 className="text-3xl sm:text-4xl font-bold tracking-[0.24em] text-[#F4F6FC] pl-[0.24em]">
                  GOKUL
                </h2>
                <p className="text-xs sm:text-sm tracking-[0.22em] text-[#A6B0C3] uppercase pl-[0.22em]">
                  DEVELOPER | DESIGNER | INNOVATOR
                </p>
              </motion.div>
            )}

            {scene === 3 && (
              <motion.div
                key={`scene-3-${greetingIndex}`}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.45 }}
                className="space-y-2"
              >
                <p className="text-lg sm:text-2xl font-semibold tracking-[0.16em] text-[#F4F6FC] uppercase pl-[0.16em]">
                  {GREETINGS[greetingIndex]}
                </p>
                <p className="text-xs tracking-[0.2em] text-[#8B7CFF] uppercase">
                  GOKUL // DIGITAL ENVIRONMENT
                </p>
              </motion.div>
            )}

            {scene === 4 && (
              <motion.div
                key="scene-4"
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
                className="space-y-2.5"
              >
                <p className="text-base sm:text-lg font-semibold tracking-[0.24em] text-[#35D5E8] pl-[0.24em]">
                  SYSTEM.ONLINE()
                </p>
                <p className="text-xl sm:text-2xl font-bold tracking-[0.2em] text-[#F4F6FC] pl-[0.2em]">
                  WELCOME ABOARD.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Horizontal Progress Indicator */}
        <div className="w-64 sm:w-80 flex flex-col items-center gap-3">
          <div className="relative w-full h-[2px] rounded-full bg-[#202D43]/85 overflow-hidden">
            {isOnline && assetsReady ? (
              <motion.div
                initial={{ width: '75%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="h-full rounded-full"
                style={{
                  background: 'linear-gradient(90deg, #35D5E8 0%, #4169E1 60%, #8B7CFF 100%)',
                  boxShadow: '0 0 14px rgba(53, 213, 232, 0.75)',
                }}
              />
            ) : (
              <div
                className={`h-full w-1/2 rounded-full ${prefersReduced ? 'mx-auto' : 'loader-sweep'}`}
                style={{
                  background: 'linear-gradient(90deg, transparent 0%, #35D5E8 45%, #4169E1 100%)',
                  boxShadow: '0 0 12px rgba(53, 213, 232, 0.6)',
                }}
              />
            )}
          </div>

          <span className="text-xs tracking-[0.14em] text-[#A6B0C3]">
            {STATUS_MESSAGES[statusKey]}
          </span>
        </div>
      </div>

      {/* Subtle Skip Intro Control */}
      <button
        type="button"
        onClick={onSkip}
        className="fixed bottom-6 right-6 z-20 px-3.5 py-1.5 rounded-lg border border-[#202D43] bg-[#020711]/75 text-[11px] tracking-[0.16em] text-[#A6B0C3] hover:text-[#F4F6FC] hover:border-[#35D5E8]/60 transition-colors cursor-pointer"
      >
        SKIP INTRO →
      </button>
    </motion.div>
  )
}

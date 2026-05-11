import { motion, useTransform } from 'framer-motion'

/* ── Animated Waveform ── */
function VoiceWaveform() {
  const bars = [3, 5, 8, 12, 16, 12, 8, 14, 10, 6, 9, 13, 7, 4, 11, 15, 9, 5]
  return (
    <div className="flex items-end justify-center gap-[3px] h-10">
      {bars.map((h, i) => (
        <motion.div
          key={i}
          className="w-[3px] rounded-full bg-primary"
          animate={{ height: [`${h}px`, `${h * 2.2}px`, `${h}px`] }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            delay: i * 0.07,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

/* ── Card data ── */
const cardsData = [
  {
    text: '"I\'d like to book a follow-up with Dr. Sharma..."',
    label: 'Patient Voice',
  },
  {
    text: '"Scheduling confirmed for Tuesday at 3:00 PM."',
    label: 'AI Response',
  },
  {
    text: '"Please update my prescription for Metformin."',
    label: 'EHR Sync',
  },
]

/* ── Single animated card ── */
function AnimatedCard({ data, index, scrollYProgress, total }) {
  const segment = 1 / total
  const start = index * segment
  const end = start + segment

  // Card opacity: fully visible during its segment, then fades out
  const opacity = useTransform(
    scrollYProgress,
    [start, Math.min(end - segment * 0.15, end), end],
    [1, 1, 0]
  )

  // Card flies up and rotates as it exits
  const translateY = useTransform(scrollYProgress, [start, end], [0, -180])
  const scale = useTransform(scrollYProgress, [start, end], [1, 0.8])
  const exitRotate = useTransform(scrollYProgress, [start, end], [0, -8])

  // Stacking offsets: bottom card is slightly shifted & rotated behind the top
  const baseRotation = (index - 1) * 4       // -4°, 0°, 4°
  const baseTranslateY = (total - 1 - index) * 14
  const baseTranslateX = (index - 1) * 6     // slight horizontal offset

  return (
    <motion.div
      style={{
        opacity,
        y: translateY,
        scale,
        rotate: exitRotate,
        zIndex: total - index,
      }}
      className="absolute inset-0 flex items-center justify-center"
    >
      <div
        className="bg-white w-[360px] sm:w-[400px] h-[200px] sm:h-[220px] rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-center gap-4 shadow-[0_4px_24px_rgba(15,23,42,0.08)] border border-slate-100"
        style={{
          transform: `rotate(${baseRotation}deg) translateY(${baseTranslateY}px) translateX(${baseTranslateX}px)`,
        }}
      >
        {/* Voice waveform */}
        <VoiceWaveform />

        {/* Transcription text */}
        <p className="text-sm text-medical-navy font-medium text-center italic leading-relaxed">
          {data.text}
        </p>

        {/* Label chip */}
        <div className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
          <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
            {data.label}
          </span>
        </div>
      </div>
    </motion.div>
  )
}

/* ── Main StackedCards component ── */
export function StackedCards({ scrollYProgress }) {
  return (
    <div className="relative w-[420px] h-[280px]">
      {cardsData.map((card, i) => (
        <AnimatedCard
          key={i}
          data={card}
          index={i}
          scrollYProgress={scrollYProgress}
          total={cardsData.length}
        />
      ))}
    </div>
  )
}

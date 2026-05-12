import { motion, useMotionValueEvent } from 'framer-motion'
import { useState } from 'react'

/* ── Animated Waveform ── */
function VoiceWaveform() {
  const bars = [3, 5, 8, 12, 16, 12, 8, 14, 10, 6, 9, 13, 7, 4, 11, 15, 9, 5]
  return (
    <div className="flex items-end justify-center gap-[3px] h-12">
      {bars.map((h, i) => (
        <motion.div
          key={i}
          className="w-[3.5px] rounded-full bg-primary"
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
function AnimatedCard({ data, index, activeIndex }) {
  const isActive = index === activeIndex
  const isPast = index < activeIndex
  const isUpcoming = index > activeIndex

  const dist = Math.abs(index - activeIndex)

  let y = 0
  let scale = 1
  let opacity = 1
  let zIndex = 0
  let rotate = 0

  if (isActive) {
    y = 0
    scale = 1
    opacity = 1
    zIndex = 50
    rotate = 0
  } else if (isPast) {
    y = -100 - dist * 25 // move upward
    scale = 1 - dist * 0.06 // slightly reduce scale
    opacity = 1 // past cards stay fully opaque
    zIndex = 40 - dist // behind the active card
    rotate = index % 2 === 0 ? -4 : 4 // slight messy stack rotation
  } else if (isUpcoming) {
    y = dist * 50 // positioned lower
    scale = 1 - dist * 0.08 // scaled down
    opacity = Math.max(0, 1 - dist * 0.4) // lower opacity
    zIndex = 30 - dist // lowest in stack
    rotate = dist * 2
  }

  return (
    <motion.div
      animate={{ y, scale, opacity, rotate, zIndex }}
      transition={{ type: "spring", stiffness: 220, damping: 25, mass: 0.8 }}
      className="absolute inset-0 flex items-center justify-center origin-center"
    >
      <div className="bg-white/95 backdrop-blur-xl w-[440px] sm:w-[480px] h-[240px] sm:h-[270px] rounded-2xl p-8 sm:p-10 flex flex-col items-center justify-center gap-5 shadow-[0_8px_32px_rgba(15,23,42,0.12)] border border-slate-200/60">
        {/* Voice waveform */}
        <VoiceWaveform />

        {/* Transcription text */}
        <p className="text-base text-medical-navy font-medium text-center italic leading-relaxed">
          {data.text}
        </p>

        {/* Label chip */}
        <div className="px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20">
          <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
            {data.label}
          </span>
        </div>
      </div>
    </motion.div>
  )
}

/* ── Main StackedCards component ── */
export function StackedCards({ scrollYProgress }) {
  const [activeIndex, setActiveIndex] = useState(0)

  // Derive discrete state from scroll progress
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // We have 3 cards. 
    // progress 0 to 0.33 -> card 0
    // progress 0.33 to 0.66 -> card 1
    // progress 0.66 to 1.0 -> card 2
    let index = Math.floor(latest * cardsData.length)
    if (index >= cardsData.length) index = cardsData.length - 1
    
    // Adding a slight buffer so it doesn't switch too eagerly at the exact boundaries
    if (latest === 1) index = cardsData.length - 1
    
    setActiveIndex(index)
  })

  return (
    <div className="relative w-[500px] h-[320px]">
      {cardsData.map((card, i) => (
        <AnimatedCard
          key={i}
          data={card}
          index={i}
          activeIndex={activeIndex}
        />
      ))}
    </div>
  )
}


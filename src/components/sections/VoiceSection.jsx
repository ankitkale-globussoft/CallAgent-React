import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Play, Pause } from 'lucide-react'
import sampleAudio from '@/assets/sample-audio.mp3'

/* ── Particle Canvas ── */
function ParticleCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Generate particles
    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.8 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.4 + 0.1,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(99,179,237,${p.alpha})`
        ctx.fill()
      })

      // Faint connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 90) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(99,179,237,${0.04 * (1 - dist / 90)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }

      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
}

/* ── Audio Waveform Canvas ── */
function WaveformCanvas({ analyser, isPlaying }) {
  const canvasRef = useRef(null)
  const animRef = useRef(null)
  const timeRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const draw = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)

      timeRef.current += 0.02

      let freqData = null
      if (analyser && isPlaying) {
        freqData = new Uint8Array(analyser.frequencyBinCount)
        analyser.getByteFrequencyData(freqData)
      }

      // Draw waveform
      const gradient = ctx.createLinearGradient(0, 0, w, 0)
      gradient.addColorStop(0, 'rgba(16,185,129,0.9)')    // emerald
      gradient.addColorStop(0.5, 'rgba(59,130,246,0.9)')  // blue
      gradient.addColorStop(1, 'rgba(139,92,246,0.9)')    // violet

      ctx.beginPath()
      ctx.strokeStyle = gradient
      ctx.lineWidth = 2.5
      ctx.shadowColor = 'rgba(59,130,246,0.5)'
      ctx.shadowBlur = 8

      const slices = 120
      for (let i = 0; i <= slices; i++) {
        const x = (i / slices) * w
        let amp = 12

        if (freqData) {
          // Map frequency bins to wave position
          const bin = Math.floor((i / slices) * (freqData.length * 0.5))
          amp = 8 + (freqData[bin] / 255) * 55
        }

        const y = h / 2 + Math.sin(i * 0.18 + timeRef.current) * amp * 0.6
                        + Math.sin(i * 0.07 + timeRef.current * 1.3) * amp * 0.4

        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
      }
      ctx.stroke()
      ctx.shadowBlur = 0

      animRef.current = requestAnimationFrame(draw)
    }

    draw()
    return () => cancelAnimationFrame(animRef.current)
  }, [analyser, isPlaying])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
}

/* ── Animated Counter ── */
function Counter({ target, suffix = '', duration = 2000 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    const isFloat = String(target).includes('.')
    const start = performance.now()
    const tick = (now) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // ease-out cubic
      const value = isFloat
        ? (eased * target).toFixed(1)
        : Math.floor(eased * target)
      setCount(value)
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [inView, target, duration])

  return (
    <span ref={ref} className="tabular-nums">{count}{suffix}</span>
  )
}

const STATS = [
  { value: 99.2, suffix: '%', label: 'Accuracy' },
  { value: 4.2,  suffix: 's', label: 'Avg. Handle Time' },
  { value: 0,    suffix: '%', label: 'Dropped Calls' },
  { value: 24,   suffix: '/7', label: 'Availability' },
]

/* ── Main Section ── */
export function VoiceSection() {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef(null)
  const analyserRef = useRef(null)
  const audioCtxRef = useRef(null)
  const sourceRef = useRef(null)

  const initAudio = () => {
    if (audioCtxRef.current) return // already initialised

    const audio = audioRef.current
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    const analyser = ctx.createAnalyser()
    analyser.fftSize = 256
    analyser.smoothingTimeConstant = 0.8

    const source = ctx.createMediaElementSource(audio)
    source.connect(analyser)
    analyser.connect(ctx.destination)

    audioCtxRef.current = ctx
    analyserRef.current = analyser
    sourceRef.current = source
  }

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return

    initAudio()
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume()
    }

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      audio.play()
      setIsPlaying(true)
    }
  }

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const onEnd = () => setIsPlaying(false)
    audio.addEventListener('ended', onEnd)
    return () => audio.removeEventListener('ended', onEnd)
  }, [])

  return (
    <section className="relative py-24 bg-[#0d1b2e] overflow-hidden">
      {/* Particle background */}
      <ParticleCanvas />

      {/* Radial center glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[300px] rounded-full bg-blue-500/5 blur-[80px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-bold text-white mb-14"
        >
          The Voice of Modern Care
        </motion.h2>

        {/* Waveform Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md overflow-hidden"
          style={{ height: '220px' }}
        >
          <WaveformCanvas analyser={analyserRef.current} isPlaying={isPlaying} />

          {/* Play Button */}
          <div className="absolute bottom-6 left-8 flex items-center gap-4 z-10">
            <button
              onClick={togglePlay}
              className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-transform"
            >
              {isPlaying
                ? <Pause className="w-5 h-5 text-primary" fill="currentColor" />
                : <Play className="w-5 h-5 text-primary ml-0.5" fill="currentColor" />
              }
            </button>
            <span className="text-xs font-bold tracking-[0.2em] text-white/40 uppercase">
              {isPlaying ? 'Playing…' : 'Click to hear live interaction'}
            </span>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-14">
          {STATS.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.08 }}
            >
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                <Counter target={s.value} suffix={s.suffix} />
              </div>
              <div className="text-sm text-white/40">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Hidden audio element */}
      <audio ref={audioRef} src={sampleAudio} preload="metadata" />
    </section>
  )
}

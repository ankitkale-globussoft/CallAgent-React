import { motion, useSpring, useMotionValue, useTransform } from 'framer-motion'
import { Languages, BarChart3, ShieldCheck, CalendarCheck2, ArrowUpRight, Clock, UserCheck, Shield } from 'lucide-react'
import { useState, useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

const INDIAN_LANGUAGES = [
  { name: 'English', native: 'English' },
  { name: 'Hindi', native: 'हिंदी' },
  { name: 'Bengali', native: 'বাংলা' },
  { name: 'Marathi', native: 'मराठी' },
  { name: 'Telugu', native: 'తెలుగు' },
  { name: 'Tamil', native: 'தமிழ்' },
  { name: 'Gujarati', native: 'ગુજરાતી' },
  { name: 'Kannada', native: 'ಕನ್ನಡ' },
  { name: 'Malayalam', native: 'മലയാളം' },
  { name: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
]

function LanguageCycler() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % INDIAN_LANGUAGES.length)
    }, 2000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="h-20 flex flex-col items-center justify-center overflow-hidden">
      <motion.div
        key={index}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -20, opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <span className="text-2xl font-bold text-primary block">{INDIAN_LANGUAGES[index].native}</span>
        <span className="text-sm text-slate-400">({INDIAN_LANGUAGES[index].name})</span>
      </motion.div>
    </div>
  )
}

function LiveGraph() {
  return (
    <div className="flex items-end justify-between h-24 gap-1.5 px-2">
      {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
        <motion.div
          key={i}
          className="w-full bg-primary/30 rounded-t-lg relative group overflow-hidden"
          initial={{ height: 0 }}
          whileInView={{ height: `${h}%` }}
          animate={{ 
            height: [`${h}%`, `${Math.min(100, h + 15)}%`, `${h}%`],
          }}
          transition={{ 
            duration: 3 + i * 0.4, 
            repeat: Infinity, 
            ease: "linear" // Linear transition over time for "flowing" feel
          }}
        >
          <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="absolute top-0 left-0 right-0 h-1 bg-white/20" />
        </motion.div>
      ))}
    </div>
  )
}

/**
 * Enhanced 3D Tilt Card (Levitating)
 */
function TiltCard({ children, className, containerClassName }) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const [isHovered, setIsHovered] = useState(false)

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), { stiffness: 100, damping: 20 })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), { stiffness: 100, damping: 20 })
  
  const y = useSpring(isHovered ? -15 : 0, { stiffness: 100, damping: 25 })
  const scale = useSpring(isHovered ? 1.02 : 1, { stiffness: 100, damping: 25 })

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const yVal = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(x)
    mouseY.set(yVal)
    setIsHovered(true)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
    setIsHovered(false)
  }

  return (
    <div className={containerClassName} style={{ perspective: '1200px' }}>
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ 
          rotateX, 
          rotateY, 
          y,
          scale,
          transformStyle: 'preserve-3d' 
        }}
        className={cn(
          className,
          "transition-shadow duration-500",
          isHovered ? "shadow-[0_30px_60px_rgba(15,23,42,0.12)]" : "shadow-sm"
        )}
      >
        <motion.div 
          initial={{ x: '-100%', opacity: 0 }}
          whileHover={{ x: '100%', opacity: [0, 1, 0] }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="absolute top-0 bottom-0 w-full bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 z-40 pointer-events-none"
        />

        <div style={{ transform: 'translateZ(40px)' }}>
          {children}
        </div>
      </motion.div>
    </div>
  )
}

export function ReliabilitySection() {
  return (
    <section className="py-24 bg-slate-50/50 relative overflow-hidden" data-hex-block>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-medical-navy mb-4">
            Clinical Grade Reliability
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(280px,auto)]">
          
          {/* Languages Card */}
          <TiltCard 
            className="group relative bg-white rounded-3xl p-8 border border-slate-100 h-full flex flex-col justify-between overflow-hidden"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Languages className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-medical-navy mb-2">40+ Languages</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Seamlessly switch between global and regional dialects with medical-term accuracy.
              </p>
            </div>
            <div className="mt-8 pt-8 border-t border-slate-50 bg-gradient-to-b from-transparent to-primary/5 rounded-b-2xl">
              <LanguageCycler />
            </div>
          </TiltCard>

          {/* Smart Scheduling Card */}
          <TiltCard 
            containerClassName="md:col-span-2"
            className="group relative bg-white rounded-3xl p-8 border border-slate-100 h-full flex flex-col overflow-hidden"
          >
            {/* Background Calendar Detail */}
            <div className="absolute top-0 right-0 w-[55%] h-full pointer-events-none overflow-hidden select-none">
              <div className="absolute inset-0 flex items-center justify-end pr-4">
                {/* Decorative calendar card */}
                <div className="w-52 h-56 rounded-2xl border border-primary/20 bg-primary/5 flex flex-col overflow-hidden shadow-sm opacity-60 group-hover:opacity-90 transition-opacity duration-500">
                  {/* Calendar header */}
                  <div className="bg-primary/15 px-4 py-2 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-primary/70 uppercase tracking-wider">May 2025</span>
                    <CalendarCheck2 className="w-4 h-4 text-primary/50" />
                  </div>
                  {/* Day labels */}
                  <div className="grid grid-cols-7 gap-px px-2 pt-2">
                    {['M','T','W','T','F','S','S'].map((d,i) => (
                      <span key={i} className="text-[8px] font-bold text-center text-slate-400">{d}</span>
                    ))}
                  </div>
                  {/* Date grid */}
                  <div className="grid grid-cols-7 gap-px px-2 pt-1 flex-1">
                    {[...Array(35)].map((_, i) => {
                      const day = i - 2 // offset
                      const isBooked = [3,7,12,18,22,27].includes(day)
                      const isToday = day === 13
                      return (
                        <div key={i} className={`rounded-sm flex items-center justify-center h-5 text-[8px] font-medium ${
                          day < 1 || day > 31 ? 'opacity-0' :
                          isToday ? 'bg-primary text-white rounded-full' :
                          isBooked ? 'bg-primary/20 text-primary' :
                          'text-slate-400'
                        }`}>
                          {day >= 1 && day <= 31 ? day : ''}
                        </div>
                      )
                    })}
                  </div>
                  {/* Footer with booked slot indicator */}
                  <div className="px-4 py-2 border-t border-primary/10 flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                    <span className="text-[9px] text-primary/60 font-medium">2:00 PM — Confirmed</span>
                  </div>
                </div>
              </div>
              {/* Left gradient fade */}
              <div className="absolute inset-0 bg-gradient-to-r from-white via-white/60 to-transparent" />
            </div>

            <div className="relative z-10 flex-1 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-bold uppercase tracking-wider mb-6">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Optimization
                </div>
                <h3 className="text-3xl font-bold text-medical-navy mb-4">Smart Scheduling</h3>
                <p className="text-slate-600 leading-relaxed mb-6 max-w-lg">
                  AI-driven coordination that optimizes doctor availability and patient urgency in real-time. Automatically handles rescheduling and cancellations.
                </p>
              </div>

              <div className="flex flex-wrap gap-6 items-center">
                <div className="flex items-center gap-2 text-primary font-bold text-sm cursor-pointer group/link">
                  Learn how it works <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[
                      { initials: 'AK', bg: 'bg-blue-100 text-blue-600' },
                      { initials: 'SR', bg: 'bg-emerald-100 text-emerald-600' },
                      { initials: 'PM', bg: 'bg-violet-100 text-violet-600' },
                    ].map((a, i) => (
                      <div
                        key={i}
                        className={`w-8 h-8 rounded-full ring-2 ring-white flex items-center justify-center text-[10px] font-bold ${a.bg}`}
                      >
                        {a.initials}
                      </div>
                    ))}
                  </div>
                  <span className="text-xs text-slate-400 font-medium">+12 clinics</span>
                </div>
              </div>
            </div>
          </TiltCard>

          {/* Live Analytics Card */}
          <TiltCard 
            className="group relative bg-white rounded-3xl p-8 border border-slate-100 h-full flex flex-col overflow-hidden"
          >
            <div className="mb-6 flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-medical-navy mb-1">Live Analytics</h3>
                <p className="text-xs text-slate-400">Real-time dashboarding of call volume.</p>
              </div>
              <div className="px-2 py-1 bg-primary/10 rounded text-[10px] font-bold text-primary flex items-center gap-1">
                <Clock className="w-3 h-3" /> LIVE
              </div>
            </div>
            <div className="mt-auto">
              <LiveGraph />
            </div>
          </TiltCard>

          {/* Enterprise Secure Card */}
          <TiltCard 
            className="group relative bg-white rounded-3xl p-8 border border-slate-100 h-full flex flex-col overflow-hidden"
          >
            {/* Green gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-white via-emerald-50/30 to-emerald-100/50 pointer-events-none rounded-3xl" />
            {/* Radial green glow from center */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-48 h-48 rounded-full bg-emerald-300/10 blur-3xl" />
            </div>
            {/* Big faded shield background */}
            <div className="absolute -bottom-6 -right-6 opacity-[0.08] group-hover:opacity-[0.15] transition-opacity duration-500 pointer-events-none select-none">
              <Shield className="w-52 h-52 text-emerald-500" strokeWidth={0.5} />
            </div>
            {/* Smaller layered shield */}
            <div className="absolute bottom-4 right-4 opacity-[0.12] group-hover:opacity-[0.2] transition-opacity duration-500 pointer-events-none select-none">
              <ShieldCheck className="w-28 h-28 text-emerald-400" strokeWidth={0.7} />
            </div>

            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center">
              {/* Glowing shield icon */}
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-emerald-300/30 blur-xl rounded-full scale-150" />
                <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-200">
                  <ShieldCheck className="w-8 h-8 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-medical-navy mb-2">Enterprise Secure</h3>
              <p className="text-sm text-slate-500 max-w-[200px]">
                SOC2 Type II & HIPAA compliant. Encrypted at rest and in transit.
              </p>
              <div className="mt-4 flex gap-2">
                <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-emerald-100 text-emerald-700">SOC2</span>
                <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-emerald-100 text-emerald-700">HIPAA</span>
              </div>
            </div>
          </TiltCard>

          {/* Final Call to Action Box */}
          <TiltCard 
            className="group relative bg-primary rounded-3xl p-8 h-full flex flex-col justify-between text-white overflow-hidden shadow-xl"
          >
            <div className="text-2xl font-bold leading-tight relative z-10">
              Ready to automate your medical front desk?
            </div>
            <div className="absolute top-0 right-0 p-4 opacity-10">
                <ArrowUpRight className="w-24 h-24" strokeWidth={1} />
            </div>
            <button className="relative z-10 mt-8 bg-white text-primary px-6 py-3 rounded-xl font-bold text-sm hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
              Book a free trial <ArrowUpRight className="w-4 h-4" />
            </button>
          </TiltCard>

        </div>
      </div>
    </section>
  )
}

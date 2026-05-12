import { motion } from 'framer-motion'
import { CalendarCheck2, Mail } from 'lucide-react'

import { Globe } from '@/components/ui/globe'

export function CTASection() {
  return (
    <section className="relative bg-[#0f172a] overflow-hidden pt-24 pb-48">
      {/* Background Glow */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(37,99,235,0.08) 0%, transparent 70%)',
        }}
      />

      {/* Globe Background (Bottom) */}
      <div className="absolute inset-x-0 -bottom-[300px] z-0 flex justify-center pointer-events-none opacity-60">
        <div className="w-[800px] h-[800px] md:w-[1000px] md:h-[1000px] relative">
          <Globe />
          {/* Gradient to blend globe into background */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/60 to-transparent pointer-events-none" />
        </div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-bold mb-6 uppercase tracking-wider"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
          </span>
          Join 150+ hospitals already live
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6"
        >
          Ready to Modernize
          <br />
          <span className="bg-gradient-to-r from-primary via-blue-400 to-indigo-400 bg-clip-text text-transparent">
            Your Front Office?
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-slate-400 text-lg max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Join 150+ hospitals already using CallAgent AI to streamline their patient journeys, reduce wait times, and cut operational costs by 40%.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button className="flex items-center justify-center gap-2 px-8 py-3.5 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-primary/30 text-sm">
            <CalendarCheck2 className="w-4 h-4" />
            Schedule Demo
          </button>
          <button className="flex items-center justify-center gap-2 px-8 py-3.5 bg-white/10 hover:bg-white/15 text-white font-bold rounded-xl border border-white/20 transition-all duration-200 hover:scale-105 text-sm backdrop-blur-sm">
            <Mail className="w-4 h-4" />
            Contact Sales
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-6 mt-12 text-slate-500 text-xs"
        >
          {['No credit card required', 'Setup in 48 hours', 'HIPAA compliant', '24/7 support'].map((t) => (
            <span key={t} className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary/50 inline-block" />
              {t}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

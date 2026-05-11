import { useRef } from 'react'
import { motion, useMotionValue, useTransform, useSpring, useScroll } from 'framer-motion'
import { SmoothScroll } from '@/components/layout/SmoothScroll'
import { Navbar } from '@/components/layout/Navbar'
import { HexagonPattern } from '@/components/magicui/hexagon-pattern'
import { StackedCards } from '@/components/hero/StackedCards'
import { Button } from '@/components/ui/button'
import { ChevronRight } from 'lucide-react'

const APP_NAME = import.meta.env.VITE_APP_NAME || 'CallAgent'

function App() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x)
  const mouseYSpring = useSpring(y)

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"])

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  /* Scroll ref for the hero scroll container */
  const heroScrollRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroScrollRef,
    offset: ['start start', 'end end'],
  })

  return (
    <SmoothScroll>
      <div 
        className="medical-gradient relative"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Background Pattern */}
        <div className="fixed inset-0 z-0 pointer-events-none [perspective:1000px]">
          <motion.div
            style={{
              rotateX,
              rotateY,
            }}
            className="absolute inset-0"
          >
            <HexagonPattern 
              className="opacity-[0.3] [mask-image:radial-gradient(900px_circle_at_center,white,transparent)]" 
              strokeDasharray="4 2"
            />
          </motion.div>
        </div>

        <Navbar />

        {/* ──────── Hero Scroll Section ──────── */}
        <section ref={heroScrollRef} className="relative h-[300vh]">
          <div className="sticky top-0 h-screen overflow-hidden">
            <div className="max-w-7xl mx-auto h-full grid lg:grid-cols-2 gap-12 items-center px-6 pt-20">
              
              {/* Left — Text Content */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="z-10"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  NEXT GENERATION MED-TECH
                </div>
                
                <h1 className="text-5xl md:text-7xl font-bold text-medical-navy leading-[1.1] mb-6">
                  The Future of <br />
                  <span className="text-primary">Clinical Intelligence</span>
                </h1>
                
                <p className="text-lg text-slate-600 mb-8 max-w-xl leading-relaxed">
                  Empower your clinical practice with AI-driven voice agents that understand the nuances of medical dialogue. Secure, precise, and effortlessly integrated.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="rounded-xl gap-2">
                    Request Demo <ChevronRight className="w-4 h-4" />
                  </Button>
                  <Button variant="glass" size="lg" className="rounded-xl">
                    View Case Studies
                  </Button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-8 mt-12 pt-12 border-t border-slate-200">
                  <div>
                    <div className="text-3xl font-bold text-medical-navy">99.9%</div>
                    <div className="text-sm text-slate-500">Accuracy Rate</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-medical-navy">HIPAA</div>
                    <div className="text-sm text-slate-500">Compliant</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-medical-navy">24/7</div>
                    <div className="text-sm text-slate-500">Active Support</div>
                  </div>
                </div>
              </motion.div>

              {/* Right — Stacked Cards */}
              <div className="relative z-10 flex items-center justify-center">
                <StackedCards scrollYProgress={scrollYProgress} />
              </div>
            </div>
          </div>
        </section>

        {/* ──────── Next Section (scrolls in after cards vanish) ──────── */}
        <section className="relative z-10 py-20 bg-medical-navy text-white text-center">
          <h2 className="text-3xl font-bold mb-4 italic opacity-50">Understanding the Style & Theme</h2>
          <p className="text-slate-400">Ready to build the landing page in the next phase.</p>
        </section>
      </div>
    </SmoothScroll>
  )
}

export default App

import { useRef } from 'react'
import { motion, useMotionValue, useTransform, useSpring, useScroll } from 'framer-motion'
import { SmoothScroll } from '@/components/layout/SmoothScroll'
import { Navbar } from '@/components/layout/Navbar'
import { HexagonPattern } from '@/components/magicui/hexagon-pattern'
import { StackedCards } from '@/components/hero/StackedCards'
import { VideoSection } from '@/components/sections/VideoSection'
import { ConversationSection } from '@/components/sections/ConversationSection'
import { ReliabilitySection } from '@/components/sections/ReliabilitySection'
import { VoiceSection } from '@/components/sections/VoiceSection'
import { ERPSection } from '@/components/sections/ERPSection'
import { CTASection } from '@/components/sections/CTASection'
import { Button } from '@/components/ui/button'
import { ChevronRight } from 'lucide-react'

const APP_NAME = import.meta.env.VITE_APP_NAME || 'CallAgent'

function App() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x)
  const mouseYSpring = useSpring(y)

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["8deg", "-8deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-8deg", "8deg"])

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    x.set(mouseX / rect.width - 0.5)
    y.set(mouseY / rect.height - 0.5)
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

        {/* Background Pattern with 3D tilt */}
        <div className="fixed inset-0 z-0 [perspective:1200px]">
          <motion.div
            style={{ rotateX, rotateY }}
            className="absolute -inset-20"
          >
            <HexagonPattern 
              radius={28}
              gap={6}
              hoverRadius={160}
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
                data-hex-block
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
              <div className="relative z-10 flex items-center justify-center" data-hex-block>
                <StackedCards scrollYProgress={scrollYProgress} />
              </div>
            </div>
          </div>
        </section>

        {/* ──────── Video Section ──────── */}
        <VideoSection />

        {/* ──────── Conversation Section ──────── */}
        <ConversationSection />

        {/* ──────── Reliability Section ──────── */}
        <ReliabilitySection />

        {/* ──────── Voice Section ──────── */}
        <VoiceSection />

        {/* ──────── ERP Section ──────── */}
        <ERPSection />

        {/* ──────── CTA Section ──────── */}
        <CTASection />
      </div>
    </SmoothScroll>
  )
}

export default App

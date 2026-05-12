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
import { cn } from '@/lib/utils'
import { AnimatedGradientText } from '@/components/ui/animated-gradient-text'
import Text3DFlip from '@/components/ui/text-3d-flip'
import { SmoothCursor } from '@/components/ui/smooth-cursor'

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
        <SmoothCursor />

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
        <section ref={heroScrollRef} className="relative h-[200vh] lg:h-[300vh]">
          <div className="sticky top-0 h-screen overflow-hidden">
            <div className="max-w-7xl mx-auto h-full flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-12 items-center px-6 pt-24 sm:pt-32 lg:pt-20">
              
              {/* Left — Text Content */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="z-10 text-center lg:text-left pt-8 lg:pt-0"
                data-hex-block
              >
                <div className="group relative inline-flex items-center justify-center rounded-full px-4 py-1.5 shadow-[inset_0_-8px_10px_#8fdfff1f] transition-shadow duration-500 ease-out hover:shadow-[inset_0_-5px_10px_#8fdfff3f] mb-6">
                  <span
                    className={cn(
                      "animate-gradient absolute inset-0 block h-full w-full rounded-[inherit] bg-gradient-to-r from-primary/50 via-indigo-400/50 to-primary/50 bg-[length:300%_100%] p-[1px]"
                    )}
                    style={{
                      WebkitMask:
                        "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                      WebkitMaskComposite: "destination-out",
                      mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                      maskComposite: "subtract",
                      WebkitClipPath: "padding-box",
                    }}
                  />
                  <span className="relative flex h-2 w-2 mr-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  <hr className="mx-2 h-4 w-px shrink-0 bg-primary/20" />
                  <AnimatedGradientText className="text-xs font-bold tracking-wider">
                    NEXT GENERATION MED-TECH
                  </AnimatedGradientText>
                  <ChevronRight className="ml-1 size-4 stroke-primary/50 transition-transform duration-300 ease-in-out group-hover:translate-x-0.5" />
                </div>
                
                <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-medical-navy leading-[1.1] mb-6 flex flex-col items-center lg:items-start gap-2">
                  <span>The Future of</span>
                  <Text3DFlip
                    className="text-primary tracking-tight font-bold"
                    textClassName="text-primary"
                    flipTextClassName="text-primary"
                    rotateDirection="top"
                    staggerDuration={0.03}
                    staggerFrom="center"
                  >
                    Clinical Intelligence
                  </Text3DFlip>
                </h1>
                
                <p className="text-base sm:text-lg text-slate-600 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  Empower your clinical practice with AI-driven voice agents that understand the nuances of medical dialogue. Secure, precise, and effortlessly integrated.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Button size="lg" className="rounded-xl gap-2 w-full sm:w-auto">
                    Request Demo <ChevronRight className="w-4 h-4" />
                  </Button>
                  <Button variant="glass" size="lg" className="rounded-xl w-full sm:w-auto">
                    View Case Studies
                  </Button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 sm:gap-8 mt-12 pt-8 sm:pt-12 border-t border-slate-200">
                  <div>
                    <div className="text-xl sm:text-3xl font-bold text-medical-navy">99.9%</div>
                    <div className="text-[10px] sm:text-sm text-slate-500">Accuracy Rate</div>
                  </div>
                  <div>
                    <div className="text-xl sm:text-3xl font-bold text-medical-navy">HIPAA</div>
                    <div className="text-[10px] sm:text-sm text-slate-500">Compliant</div>
                  </div>
                  <div>
                    <div className="text-xl sm:text-3xl font-bold text-medical-navy">24/7</div>
                    <div className="text-[10px] sm:text-sm text-slate-500">Support</div>
                  </div>
                </div>
              </motion.div>

              {/* Right — Stacked Cards */}
              <div className="relative z-10 flex items-center justify-center w-full max-w-[500px] mx-auto lg:mx-0" data-hex-block>
                <div className="scale-75 sm:scale-90 lg:scale-100 transform-gpu">
                  <StackedCards scrollYProgress={scrollYProgress} />
                </div>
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

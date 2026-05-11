import { motion } from 'framer-motion'
import { SmoothScroll } from '@/components/layout/SmoothScroll'
import { Button } from '@/components/ui/button'
import { Activity, Shield, Zap, ChevronRight } from 'lucide-react'

const APP_NAME = import.meta.env.VITE_APP_NAME || 'CallAgent'

function App() {
  return (
    <SmoothScroll>
      <div className="min-h-screen medical-gradient overflow-hidden">
        {/* Navigation */}
        <nav className="fixed top-0 w-full z-50 px-6 py-4">
          <div className="max-w-7xl mx-auto glass-card rounded-2xl px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Activity className="text-white w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-tight text-medical-navy">
                {APP_NAME}
              </span>
            </div>
            
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
              <a href="#" className="hover:text-primary transition-colors">Platform</a>
              <a href="#" className="hover:text-primary transition-colors">Solutions</a>
              <a href="#" className="hover:text-primary transition-colors">Research</a>
              <a href="#" className="hover:text-primary transition-colors">Security</a>
            </div>

            <div className="flex items-center gap-4">
              <Button variant="ghost" className="text-slate-600">Login</Button>
              <Button className="rounded-xl px-6">Get Started</Button>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <main className="pt-32 pb-20 px-6">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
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

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative"
            >
              <div className="aspect-square glass-card rounded-[2.5rem] p-8 flex items-center justify-center relative overflow-hidden">
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-medical-emerald/5 rounded-full blur-3xl -ml-32 -mb-32"></div>
                
                <div className="relative z-10 w-full space-y-6">
                  {/* Mock UI Element */}
                  <motion.div 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="glass-card p-6 rounded-2xl border-white/60 shadow-xl"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-primary">
                          <Activity className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-medical-navy">Clinical Agent Beta</div>
                          <div className="text-[10px] text-emerald-500 font-bold uppercase tracking-wider">Active Call</div>
                        </div>
                      </div>
                      <div className="px-2 py-1 rounded bg-slate-50 border border-slate-200 text-[10px] font-mono">
                        04:21:05
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <motion.div 
                          animate={{ width: ["30%", "70%", "50%"] }}
                          transition={{ duration: 3, repeat: Infinity }}
                          className="h-full bg-primary"
                        ></motion.div>
                      </div>
                      <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                        <span>Transcription Confidence</span>
                        <span>98.2%</span>
                      </div>
                    </div>
                  </motion.div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="glass-card p-4 rounded-2xl border-white/60">
                      <Shield className="w-6 h-6 text-primary mb-2" />
                      <div className="text-xs font-bold text-medical-navy">Secure Data</div>
                      <div className="text-[10px] text-slate-500">End-to-end encryption</div>
                    </div>
                    <div className="glass-card p-4 rounded-2xl border-white/60">
                      <Zap className="w-6 h-6 text-medical-emerald mb-2" />
                      <div className="text-xs font-bold text-medical-navy">Instant Sync</div>
                      <div className="text-[10px] text-slate-500">Real-time EHR update</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </main>

        {/* Footer Placeholder */}
        <section className="py-20 bg-medical-navy text-white text-center">
          <h2 className="text-3xl font-bold mb-4 italic opacity-50">Understanding the Style & Theme</h2>
          <p className="text-slate-400">Ready to build the landing page in the next phase.</p>
        </section>
      </div>
    </SmoothScroll>
  )
}

export default App

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Settings, Maximize } from 'lucide-react'

export function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <section className="relative z-10 py-32 bg-slate-50/40 backdrop-blur-md border-t border-white/50" data-hex-block>
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-medical-navy mb-4">
            Experience the Future of Patient Care
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-base">
            See how CallAgent transforms the clinical front desk experience through intelligent orchestration and empathetic AI interaction.
          </p>
        </div>

        {/* Video Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Animated Backlit Glow */}
          <motion.div 
            className="absolute -inset-10 bg-gradient-to-r from-primary/20 via-indigo-400/20 to-sky-400/20 rounded-[3rem] blur-3xl -z-10"
            animate={{
              opacity: [0.4, 0.7, 0.4],
              scale: [0.95, 1.05, 0.95],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          {/* Video Player Box */}
          <div className="relative aspect-video glass-card rounded-2xl overflow-hidden border border-white/60 shadow-2xl bg-gradient-to-br from-slate-100 to-slate-200">
            {!isPlaying ? (
              <div 
                className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer group"
                onClick={() => setIsPlaying(true)}
              >
                {/* Play Button */}
                <button className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.12)] group-hover:scale-105 group-hover:shadow-[0_8px_40px_rgb(37,99,235,0.2)] transition-all duration-300 mb-6">
                  <Play className="w-8 h-8 text-primary ml-1.5" fill="currentColor" />
                </button>
                
                {/* Product Tour Pill */}
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 backdrop-blur-md text-white/90 text-xs font-medium">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                  </span>
                  Watch Product Tour
                </div>

                {/* Fake Video Controls (for aesthetic match to image) */}
                <div className="absolute bottom-6 left-6 right-6 flex items-center gap-4 opacity-50 group-hover:opacity-100 transition-opacity">
                   <div className="h-1 flex-1 bg-white/40 rounded-full overflow-hidden">
                     <div className="h-full w-1/4 bg-primary rounded-full"></div>
                   </div>
                   <div className="flex gap-4 text-white">
                     <Settings className="w-4 h-4 text-slate-400 hover:text-white transition-colors" />
                     <Maximize className="w-4 h-4 text-slate-400 hover:text-white transition-colors" />
                   </div>
                </div>
              </div>
            ) : (
              <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" 
                title="Product Tour" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
                className="w-full h-full object-cover"
              ></iframe>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

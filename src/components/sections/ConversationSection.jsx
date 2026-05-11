import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bot, User, Calendar, PhoneCall, ShieldCheck, Zap } from 'lucide-react'

// Dummy conversation data
const INITIAL_MESSAGES = [
  { id: 1, type: 'ai', text: 'Hello! You have reached Aetheris Clinic. How can I help you today?' },
]

const UPCOMING_MESSAGES = [
  { type: 'user', text: "Hi, I need to schedule a follow-up appointment with Dr. Sharma." },
  { type: 'ai', text: "I can help with that. Are you an existing patient?" },
  { type: 'user', text: "Yes, my name is John Doe, DOB is 05/12/1985." },
  { type: 'ai', text: "Thanks, John. I see your records. Dr. Sharma has availability next Tuesday at 2:00 PM or Thursday at 10:00 AM. Which works best for you?" },
  { type: 'user', text: "Tuesday at 2:00 PM sounds good." },
  { type: 'ai', text: "Great! Your appointment with Dr. Sharma is confirmed for next Tuesday at 2:00 PM. We'll send a reminder text a day before." },
  { type: 'user', text: "Can you also refill my Lisinopril prescription?" },
  { type: 'ai', text: "I have securely routed your prescription refill request to Dr. Sharma for approval. The pharmacy will notify you once it's ready." },
  { type: 'user', text: "Thank you, that's all." },
  { type: 'ai', text: "You're welcome, John. Have a great day!" }
]

export function ConversationSection() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [isTyping, setIsTyping] = useState(false)
  const chatEndRef = useRef(null)
  const scrollContainerRef = useRef(null)

  // Auto-scroll to bottom when new messages are added
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight
    }
  }, [messages, isTyping])

  // Simulate conversation
  useEffect(() => {
    let currentIndex = 0;
    
    const nextMessage = () => {
      if (currentIndex >= UPCOMING_MESSAGES.length) {
        // Reset after a delay to loop
        setTimeout(() => {
          setMessages(INITIAL_MESSAGES)
          currentIndex = 0;
          nextMessage();
        }, 5000);
        return;
      }

      const msg = UPCOMING_MESSAGES[currentIndex];
      
      if (msg.type === 'ai') {
        setIsTyping(true);
        setTimeout(() => {
          setIsTyping(false);
          setMessages(prev => [...prev, { id: Date.now(), ...msg }]);
          currentIndex++;
          setTimeout(nextMessage, 1500); // Wait before user replies
        }, 1200); // Simulate typing delay
      } else {
        setMessages(prev => [...prev, { id: Date.now(), ...msg }]);
        currentIndex++;
        setTimeout(nextMessage, 800); // AI replies quickly
      }
    };

    const initialDelay = setTimeout(nextMessage, 2000);
    return () => clearTimeout(initialDelay);
  }, []);

  const features = [
    {
      icon: <Calendar className="w-6 h-6 text-primary" />,
      title: "Intelligent Scheduling",
      description: "Seamlessly integrate with your EHR to find available slots and book appointments in real-time."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-medical-emerald" />,
      title: "HIPAA Compliant Routing",
      description: "Securely handle PHI, refill requests, and patient triage with bank-grade encryption."
    },
    {
      icon: <Zap className="w-6 h-6 text-amber-500" />,
      title: "Zero Wait Times",
      description: "Handle hundreds of concurrent calls without ever putting a patient on hold."
    }
  ]

  return (
    <section className="relative z-10 py-24 bg-white" data-hex-block>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Chat Preview */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Decorative background glow */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/10 to-medical-emerald/10 rounded-3xl blur-2xl -z-10"></div>
            
            <div className="glass-card rounded-[2rem] border border-slate-100 shadow-xl overflow-hidden bg-white/80">
              {/* Chat Header */}
              <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-4 bg-white/50">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Bot className="w-5 h-5 text-primary" />
                  </div>
                  <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500 border-2 border-white"></div>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-medical-navy">Aetheris AI Agent</h3>
                  <p className="text-xs text-slate-500">Always Active</p>
                </div>
              </div>

              {/* Chat Messages Area */}
              <div 
                ref={scrollContainerRef}
                className="p-6 h-[400px] overflow-y-auto flex flex-col gap-4 scroll-smooth custom-scrollbar"
                style={{ scrollbarWidth: 'thin', scrollbarColor: '#CBD5E1 transparent' }}
              >
                <AnimatePresence initial={false}>
                  {messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      className={`flex w-full ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`flex gap-3 max-w-[80%] ${msg.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                        {/* Avatar */}
                        <div className="flex-shrink-0 mt-auto">
                          {msg.type === 'ai' ? (
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                              <Bot className="w-4 h-4 text-primary" />
                            </div>
                          ) : (
                            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                              <User className="w-4 h-4 text-slate-500" />
                            </div>
                          )}
                        </div>
                        
                        {/* Message Bubble */}
                        <div 
                          className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                            msg.type === 'user' 
                              ? 'bg-primary text-white rounded-br-sm' 
                              : 'bg-slate-50 text-medical-navy border border-slate-100 rounded-bl-sm'
                          }`}
                        >
                          {msg.text}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
                
                {/* Typing Indicator */}
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex justify-start w-full"
                  >
                    <div className="flex gap-3 max-w-[80%]">
                      <div className="flex-shrink-0 mt-auto">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <Bot className="w-4 h-4 text-primary" />
                        </div>
                      </div>
                      <div className="px-4 py-3 rounded-2xl bg-slate-50 border border-slate-100 rounded-bl-sm flex items-center gap-1">
                        <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
                        <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
                        <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
                      </div>
                    </div>
                  </motion.div>
                )}
                <div ref={chatEndRef} />
              </div>
            </div>
          </motion.div>

          {/* Right Column: Features with hover effects */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-medical-navy mb-4 leading-tight">
                Natural Conversations.<br/>
                <span className="text-primary">Actionable Outcomes.</span>
              </h2>
              <p className="text-slate-500 text-lg">
                Our agent doesn't just listen—it understands context, manages multi-turn dialogue, and directly executes workflows in your clinical systems.
              </p>
            </div>

            <div className="grid gap-4">
              {features.map((feature, idx) => (
                <div 
                  key={idx}
                  className="group relative p-6 bg-white rounded-2xl border border-slate-100 shadow-[0_4px_20px_rgba(15,23,42,0.03)] hover:shadow-[0_8px_30px_rgba(37,99,235,0.08)] hover:-translate-y-1 transition-all duration-300 cursor-default"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-transparent rounded-2xl transition-colors duration-300 pointer-events-none"></div>
                  <div className="relative z-10 flex gap-5">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center group-hover:scale-110 group-hover:bg-white transition-all duration-300 shadow-sm border border-slate-100">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-medical-navy mb-2 group-hover:text-primary transition-colors">{feature.title}</h4>
                      <p className="text-sm text-slate-500 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  )
}

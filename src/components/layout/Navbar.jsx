import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Menu, X } from 'lucide-react'

const APP_NAME = import.meta.env.VITE_APP_NAME || 'CallAgent'

const navLinks = [
  { name: 'Solutions', href: '#' },
  { name: 'ERP Sync', href: '#' },
  { name: 'AI Assistant', href: '#' },
  { name: 'Compliance', href: '#' },
  { name: 'Pricing', href: '#' },
]

export function Navbar() {
  const [activeTab, setActiveTab] = useState('Solutions')
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full z-50 px-4 py-4 sm:px-6 pointer-events-none">
      <div className="max-w-7xl mx-auto glass-card rounded-2xl px-5 sm:px-6 py-3 flex items-center justify-between pointer-events-auto shadow-sm">
        {/* Logo */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="font-bold text-xl tracking-tight text-primary">
            {APP_NAME}
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                e.preventDefault()
                setActiveTab(link.name)
              }}
              className={cn(
                "relative text-sm font-medium transition-colors py-1",
                activeTab === link.name 
                  ? "text-primary" 
                  : "text-slate-500 hover:text-slate-800"
              )}
            >
              {link.name}
              {activeTab === link.name && (
                <motion.div
                  layoutId="activeUnderline"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <button className="hidden sm:block text-sm font-medium text-slate-600 hover:text-primary transition-colors">
            Login
          </button>
          <Button className="rounded-xl px-4 py-1.5 sm:px-5 sm:py-2 h-9 sm:h-10 text-xs sm:text-sm font-bold bg-primary hover:bg-primary/90">
            Book Demo
          </Button>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-slate-600 hover:text-primary transition-colors focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>


      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-4 right-4 mt-2 lg:hidden glass-card rounded-2xl overflow-hidden shadow-2xl p-4"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault()
                    setActiveTab(link.name)
                    setIsMenuOpen(false)
                  }}
                  className={cn(
                    "px-4 py-3 rounded-xl text-sm font-medium transition-all",
                    activeTab === link.name 
                      ? "bg-primary/10 text-primary" 
                      : "text-slate-600 hover:bg-slate-50"
                  )}
                >
                  {link.name}
                </a>
              ))}
              <div className="h-px bg-slate-100 my-2" />
              <button className="w-full px-4 py-3 text-left text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-xl transition-all">
                Login
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}


import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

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

  return (
    <nav className="fixed top-0 w-full z-50 px-4 py-4 sm:px-6">
      <div className="max-w-7xl mx-auto glass-card rounded-2xl px-6 py-3 flex items-center justify-between transition-all duration-300">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="font-bold text-xl tracking-tight text-primary">
            {APP_NAME}
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6">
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
        <div className="flex items-center gap-4">
          <button className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">
            Login
          </button>
          <Button className="rounded-xl px-5 py-2 h-auto text-sm font-bold bg-primary hover:bg-primary/90">
            Book Demo
          </Button>
        </div>
      </div>
    </nav>
  )
}

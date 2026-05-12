import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Users, BarChart3, Package, FileText, Wallet, Calendar,
  TrendingUp, ArrowUpRight, CheckCircle2, Clock, Bell,
  ShieldCheck, Database, Zap, ChevronRight, Activity
} from 'lucide-react'

/* ── Shared TiltCard (lightweight, no spring) ── */
function BentoCard({ children, className }) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.015 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className={`group relative rounded-3xl border border-slate-100 bg-white overflow-hidden shadow-sm hover:shadow-xl hover:shadow-slate-200/60 transition-shadow duration-300 ${className}`}
    >
      {/* Shine sweep */}
      <motion.div
        initial={{ x: '-100%', opacity: 0 }}
        whileHover={{ x: '160%', opacity: [0, 0.6, 0] }}
        transition={{ duration: 0.9, ease: 'easeInOut' }}
        className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-white/50 to-transparent -skew-x-12 z-30 pointer-events-none"
      />
      {children}
    </motion.div>
  )
}

/* ── Mini Sparkline ── */
function Sparkline({ values, color = '#2563eb' }) {
  const max = Math.max(...values)
  const pts = values
    .map((v, i) => `${(i / (values.length - 1)) * 100},${100 - (v / max) * 100}`)
    .join(' ')
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-12">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="3"
        strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={`0,100 ${pts} 100,100`}
        fill={`${color}18`} stroke="none" />
    </svg>
  )
}

/* ── Animated Employee List ── */
const EMPLOYEES = [
  { name: 'Dr. Priya Sharma', role: 'Cardiologist', status: 'Active', avatar: 'PS' },
  { name: 'Rahul Verma', role: 'HR Manager', status: 'On Leave', avatar: 'RV' },
  { name: 'Anita Mehta', role: 'Finance Lead', status: 'Active', avatar: 'AM' },
  { name: 'Suresh Rao', role: 'Inventory Head', status: 'Active', avatar: 'SR' },
]

/* ── Mini Calendar Widget ── */
function MiniCalendar() {
  const days = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
  const dates = Array.from({ length: 35 }, (_, i) => i - 2)
  const highlighted = [5, 12, 18, 24]
  const today = 14
  return (
    <div className="w-full">
      <div className="grid grid-cols-7 gap-0.5 mb-1">
        {days.map(d => <span key={d} className="text-[9px] text-center text-slate-400 font-semibold">{d}</span>)}
      </div>
      <div className="grid grid-cols-7 gap-0.5">
        {dates.map((d, i) => (
          <div key={i} className={`rounded-md h-5 flex items-center justify-center text-[9px] font-medium transition-colors ${
            d < 1 || d > 31 ? 'opacity-0' :
            d === today ? 'bg-primary text-white' :
            highlighted.includes(d) ? 'bg-primary/10 text-primary' :
            'text-slate-400 hover:bg-slate-50'
          }`}>{d >= 1 && d <= 31 ? d : ''}</div>
        ))}
      </div>
    </div>
  )
}

/* ── Payroll Donut ── */
function DonutChart() {
  const segments = [
    { pct: 52, color: '#2563eb', label: 'Salaries' },
    { pct: 18, color: '#10b981', label: 'Benefits' },
    { pct: 16, color: '#f59e0b', label: 'Taxes' },
    { pct: 14, color: '#8b5cf6', label: 'Misc' },
  ]
  let cumulative = 0
  const r = 36, cx = 50, cy = 50, stroke = 14
  const circumference = 2 * Math.PI * r

  return (
    <div className="flex items-center gap-4">
      <svg viewBox="0 0 100 100" className="w-24 h-24 -rotate-90">
        {segments.map((s, i) => {
          const dashArr = (s.pct / 100) * circumference
          const dashOff = -cumulative / 100 * circumference
          cumulative += s.pct
          return (
            <motion.circle key={i} cx={cx} cy={cy} r={r}
              fill="none" stroke={s.color} strokeWidth={stroke}
              strokeDasharray={`${dashArr} ${circumference}`}
              strokeDashoffset={dashOff}
              initial={{ strokeDasharray: `0 ${circumference}` }}
              whileInView={{ strokeDasharray: `${dashArr} ${circumference}` }}
              transition={{ duration: 1 + i * 0.2, ease: 'easeOut' }}
            />
          )
        })}
      </svg>
      <div className="flex flex-col gap-1.5">
        {segments.map((s) => (
          <div key={s.label} className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: s.color }} />
            <span className="text-[10px] text-slate-500">{s.label} <span className="font-bold text-slate-700">{s.pct}%</span></span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── Stock Bar Chart ── */
function StockBars() {
  const items = [
    { label: 'Syringes', pct: 80, color: 'bg-primary' },
    { label: 'Gloves', pct: 52, color: 'bg-emerald-400' },
    { label: 'Masks', pct: 30, color: 'bg-amber-400' },
    { label: 'IV Bags', pct: 71, color: 'bg-violet-400' },
  ]
  return (
    <div className="space-y-2 w-full">
      {items.map((it) => (
        <div key={it.label}>
          <div className="flex justify-between text-[10px] text-slate-400 mb-0.5">
            <span>{it.label}</span><span>{it.pct}%</span>
          </div>
          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <motion.div
              className={`h-full ${it.color} rounded-full`}
              initial={{ width: 0 }}
              whileInView={{ width: `${it.pct}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

/* ── Notification Feed ── */
const NOTIFS = [
  { icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />, text: 'Leave approved for R. Verma', time: '2m' },
  { icon: <Bell className="w-3.5 h-3.5 text-amber-500" />, text: 'Payroll cycle due in 3 days', time: '15m' },
  { icon: <Package className="w-3.5 h-3.5 text-blue-500" />, text: 'Inventory reorder triggered', time: '1h' },
]

/* ── Main Section ── */
export function ERPSection() {
  const [activeModule, setActiveModule] = useState('HRMS')
  const modules = ['HRMS', 'Finance', 'Inventory', 'Payroll']

  return (
    <section className="py-24 bg-slate-50/80 relative overflow-hidden" data-hex-block>
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/3 via-transparent to-emerald-50/30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold mb-5 uppercase tracking-wider"
          >
            <Zap className="w-3.5 h-3.5" /> Enterprise Suite
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-medical-navy mb-4"
          >
            One Platform. Every Business Function.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-500 max-w-xl mx-auto"
          >
            From HR to Finance, Inventory to Payroll — our integrated ERP modules run every department in your clinic or hospital seamlessly.
          </motion.p>

          {/* Module Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {modules.map(m => (
              <button
                key={m}
                onClick={() => setActiveModule(m)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeModule === m
                    ? 'bg-primary text-white shadow-md shadow-primary/20'
                    : 'bg-white text-slate-500 border border-slate-200 hover:border-primary/30 hover:text-primary'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-12 grid-rows-auto gap-5">

          {/* 1. HRMS Big Card */}
          <BentoCard className="col-span-12 md:col-span-5 row-span-2 p-7 flex flex-col gap-6 bg-gradient-to-br from-white to-primary/3">
            <div className="flex items-start justify-between">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-medical-navy">HRMS</h3>
                <p className="text-slate-500 text-sm mt-1">End-to-end employee lifecycle management</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-medical-navy">248</div>
                <div className="text-xs text-slate-400">Active Staff</div>
              </div>
            </div>

            <div className="space-y-2.5">
              {EMPLOYEES.map((e) => (
                <motion.div
                  key={e.name}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-primary/5 transition-colors cursor-default"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-indigo-500 text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0">
                    {e.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-semibold text-medical-navy truncate">{e.name}</div>
                    <div className="text-[10px] text-slate-400">{e.role}</div>
                  </div>
                  <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold ${
                    e.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                  }`}>{e.status}</span>
                </motion.div>
              ))}
            </div>

            <div className="flex items-center gap-2 text-primary text-xs font-bold cursor-pointer mt-auto group/link">
              Manage Employees <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-transform" />
            </div>
          </BentoCard>

          {/* 2. Revenue Analytics */}
          <BentoCard className="col-span-12 md:col-span-7 p-7">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp className="w-4 h-4 text-emerald-500" />
                  <h3 className="text-lg font-bold text-medical-navy">Revenue Analytics</h3>
                </div>
                <p className="text-slate-400 text-xs">Month-over-month clinic revenue tracking</p>
              </div>
              <div className="text-right">
                <div className="text-xl font-bold text-medical-navy">₹48.2L</div>
                <div className="text-xs text-emerald-500 font-semibold flex items-center gap-1 justify-end">
                  <TrendingUp className="w-3 h-3" /> +12.4%
                </div>
              </div>
            </div>
            <Sparkline values={[28, 35, 30, 42, 38, 50, 46, 55, 48, 62, 58, 70]} color="#2563eb" />
            <div className="flex justify-between text-[10px] text-slate-300 mt-1 px-1">
              {['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].map(m => <span key={m}>{m}</span>)}
            </div>
          </BentoCard>

          {/* 3. Leave & Attendance */}
          <BentoCard className="col-span-12 md:col-span-4 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-bold text-medical-navy">Leave & Attendance</h3>
            </div>
            <MiniCalendar />
            <div className="flex gap-2 mt-3">
              <span className="flex items-center gap-1 text-[9px] text-primary font-semibold"><span className="w-2 h-2 rounded-full bg-primary inline-block" />Today</span>
              <span className="flex items-center gap-1 text-[9px] text-primary/60 font-semibold"><span className="w-2 h-2 rounded-full bg-primary/20 inline-block" />Leave</span>
            </div>
          </BentoCard>

          {/* 4. Payroll */}
          <BentoCard className="col-span-12 md:col-span-3 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Wallet className="w-4 h-4 text-violet-500" />
              <h3 className="text-sm font-bold text-medical-navy">Payroll Split</h3>
            </div>
            <DonutChart />
          </BentoCard>

          {/* 5. Inventory */}
          <BentoCard className="col-span-12 md:col-span-5 p-7 bg-gradient-to-br from-white to-emerald-50/30">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Package className="w-4 h-4 text-emerald-500" />
                <h3 className="text-sm font-bold text-medical-navy">Stock Levels</h3>
              </div>
              <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">3 Low</span>
            </div>
            <StockBars />
          </BentoCard>

          {/* 6. Notifications Feed */}
          <BentoCard className="col-span-12 md:col-span-4 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Bell className="w-4 h-4 text-amber-500" />
              <h3 className="text-sm font-bold text-medical-navy">Smart Alerts</h3>
            </div>
            <div className="space-y-3">
              {NOTIFS.map((n, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50/70 hover:bg-slate-100/60 transition-colors"
                >
                  <div className="mt-0.5 flex-shrink-0">{n.icon}</div>
                  <span className="text-[11px] text-slate-600 flex-1 leading-snug">{n.text}</span>
                  <span className="text-[9px] text-slate-400 flex-shrink-0">{n.time}</span>
                </motion.div>
              ))}
            </div>
          </BentoCard>

          {/* 7. Compliance & Security - Wide */}
          <BentoCard className="col-span-12 md:col-span-8 p-7 flex flex-col md:flex-row gap-6 items-center bg-gradient-to-br from-[#0d1b2e] to-[#1e3a5f] border-0">
            <div className="flex-shrink-0">
              <div className="relative">
                <div className="absolute inset-0 bg-emerald-400/20 blur-2xl rounded-full" />
                <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-xl">
                  <ShieldCheck className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">Compliance & Audit Ready</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Full audit trails, role-based access, GST filing, and labor law compliance baked into every module.</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {['GST Filing', 'ISO 27001', 'HIPAA', 'SOC2 Type II', 'GDPR'].map(tag => (
                  <span key={tag} className="text-[10px] font-bold px-2.5 py-1 rounded-full border border-emerald-500/30 text-emerald-400 bg-emerald-500/5">{tag}</span>
                ))}
              </div>
            </div>
            <div className="flex-shrink-0 hidden md:block">
              <Activity className="w-20 h-20 text-white/5" strokeWidth={0.8} />
            </div>
          </BentoCard>

          {/* 8. CTA Card */}
          <BentoCard className="col-span-12 md:col-span-4 p-7 bg-primary border-0 flex flex-col justify-between">
            <div>
              <Database className="w-7 h-7 text-white/40 mb-4" />
              <h3 className="text-xl font-bold text-white leading-tight">Ready to unify your operations?</h3>
              <p className="text-white/50 text-sm mt-2">Deploy all modules in under 48 hours.</p>
            </div>
            <button className="mt-6 bg-white text-primary font-bold text-sm px-5 py-2.5 rounded-xl hover:bg-slate-50 transition-colors flex items-center gap-2 w-fit">
              Get Started <ChevronRight className="w-4 h-4" />
            </button>
          </BentoCard>

        </div>
      </div>
    </section>
  )
}

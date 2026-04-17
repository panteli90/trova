import { motion } from 'framer-motion'

export default function HowItWorksStep({ number, icon, title, description, isLast = false, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex flex-col items-center text-center"
    >
      {/* Connector line */}
      {!isLast && (
        <div className="hidden md:block absolute top-10 left-[calc(50%+40px)] right-[-calc(50%-40px)] h-px bg-gradient-to-r from-brand-200 to-brand-100 z-0" style={{ width: 'calc(100% - 80px)', left: 'calc(50% + 44px)' }} />
      )}

      {/* Step circle */}
      <div className="relative z-10 mb-6">
        <div className="w-20 h-20 rounded-2xl bg-brand-600 flex items-center justify-center shadow-lg shadow-brand-200">
          <span className="text-3xl" role="img" aria-label={title}>{icon}</span>
        </div>
        <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center">
          <span className="text-white text-xs font-display font-700">{number}</span>
        </div>
      </div>

      <h3 className="font-display font-700 text-xl text-slate-900 mb-2">{title}</h3>
      <p className="font-body text-slate-500 text-sm leading-relaxed max-w-[200px]">{description}</p>
    </motion.div>
  )
}

import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function ServiceCard({ icon, label, description, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        to={`/quote?service=${encodeURIComponent(label)}`}
        className="group block bg-white rounded-2xl p-6 border border-slate-100 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-100/50 transition-all duration-300 cursor-pointer"
      >
        <div className="w-12 h-12 rounded-xl bg-brand-50 group-hover:bg-brand-100 flex items-center justify-center mb-4 transition-colors duration-300">
          <span className="text-2xl" role="img" aria-label={label}>{icon}</span>
        </div>
        <h3 className="font-display font-700 text-slate-900 mb-1 group-hover:text-brand-700 transition-colors">
          {label}
        </h3>
        {description && (
          <p className="text-sm font-body text-slate-500 leading-relaxed">{description}</p>
        )}
        <div className="mt-4 flex items-center gap-1 text-xs font-body font-600 text-brand-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          Get a quote
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 6h8M6.5 2.5L10 6l-3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </Link>
    </motion.div>
  )
}

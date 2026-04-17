import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const services = [
  { icon: '🔧', label: 'Plumbing' },
  { icon: '⚡', label: 'Electrical' },
  { icon: '🏠', label: 'Roofing' },
  { icon: '🎨', label: 'Painting' },
  { icon: '🌿', label: 'Landscaping' },
  { icon: '🪚', label: 'Carpentry' },
  { icon: '🔩', label: 'Fencing' },
  { icon: '🛠️', label: 'General Handyman' },
  { icon: '🪟', label: 'Windows & Doors' },
  { icon: '❓', label: 'Something else' },
]

const timings = [
  'As soon as possible',
  'Within 24 hours',
  'This week',
  'Next week',
  'I\'m flexible',
]

const initialForm = {
  service: '',
  description: '',
  postcode: '',
  address: '',
  timing: '',
  name: '',
  email: '',
  phone: '',
}

const stepVariants = {
  enter: dir => ({ opacity: 0, x: dir > 0 ? 60 : -60 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
  exit:  dir => ({ opacity: 0, x: dir > 0 ? -60 : 60, transition: { duration: 0.2 } }),
}

function ProgressBar({ step, total }) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-3">
        <span className="font-body text-sm font-600 text-slate-500">Step {step} of {total}</span>
        <span className="font-body text-sm text-slate-400">{Math.round((step / total) * 100)}% complete</span>
      </div>
      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-brand-600 rounded-full"
          initial={false}
          animate={{ width: `${(step / total) * 100}%` }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
      <div className="flex justify-between mt-3">
        {['What you need', 'Your location', 'Contact details'].map((label, i) => (
          <div
            key={label}
            className={`flex items-center gap-1.5 ${i + 1 <= step ? 'text-brand-600' : 'text-slate-300'}`}
          >
            <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-700 font-body ${
              i + 1 < step ? 'bg-brand-600 text-white' :
              i + 1 === step ? 'border-2 border-brand-600 text-brand-600' :
              'border-2 border-slate-200 text-slate-300'
            }`}>
              {i + 1 < step ? (
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M2 5l2.5 2.5L8 2.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ) : i + 1}
            </div>
            <span className="hidden sm:block text-xs font-body font-500">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function Step1({ form, update }) {
  return (
    <div>
      <h2 className="font-display font-800 text-2xl sm:text-3xl text-slate-900 mb-2">What do you need?</h2>
      <p className="font-body text-slate-500 mb-8">Choose a category and describe the job. Don't overthink it.</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
        {services.map(({ icon, label }) => (
          <motion.button
            key={label}
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => update('service', label)}
            className={`flex flex-col items-center gap-2 px-3 py-4 rounded-xl border-2 transition-all duration-200 ${
              form.service === label
                ? 'border-brand-600 bg-brand-50 shadow-md shadow-brand-100'
                : 'border-slate-200 bg-white hover:border-brand-200 hover:bg-brand-50/30'
            }`}
          >
            <span className="text-2xl" role="img" aria-label={label}>{icon}</span>
            <span className={`font-body font-600 text-xs text-center ${
              form.service === label ? 'text-brand-700' : 'text-slate-700'
            }`}>{label}</span>
          </motion.button>
        ))}
      </div>

      <div>
        <label className="block font-body font-600 text-sm text-slate-700 mb-2">
          Describe the job <span className="text-slate-400 font-400">(optional but helpful)</span>
        </label>
        <textarea
          value={form.description}
          onChange={e => update('description', e.target.value)}
          placeholder="e.g. Dripping tap in the kitchen, needs a washer replacement. Accessible under the sink..."
          rows={4}
          className="w-full border border-slate-200 rounded-xl px-4 py-3 font-body text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all resize-none"
        />
      </div>
    </div>
  )
}

function Step2({ form, update }) {
  return (
    <div>
      <h2 className="font-display font-800 text-2xl sm:text-3xl text-slate-900 mb-2">Where and when?</h2>
      <p className="font-body text-slate-500 mb-8">We use this to find the right tradesperson in your area.</p>

      <div className="space-y-5">
        <div>
          <label className="block font-body font-600 text-sm text-slate-700 mb-2">Postcode *</label>
          <input
            type="text"
            value={form.postcode}
            onChange={e => update('postcode', e.target.value)}
            placeholder="e.g. 2000"
            maxLength={4}
            className="w-full border border-slate-200 rounded-xl px-4 py-3 font-body text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all"
          />
        </div>

        <div>
          <label className="block font-body font-600 text-sm text-slate-700 mb-2">
            Street address <span className="text-slate-400 font-400">(optional)</span>
          </label>
          <input
            type="text"
            value={form.address}
            onChange={e => update('address', e.target.value)}
            placeholder="e.g. 12 Smith Street, Bondi"
            className="w-full border border-slate-200 rounded-xl px-4 py-3 font-body text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all"
          />
        </div>

        <div>
          <label className="block font-body font-600 text-sm text-slate-700 mb-3">When do you need it? *</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {timings.map(t => (
              <motion.button
                key={t}
                type="button"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => update('timing', t)}
                className={`flex items-center gap-3 px-4 py-3.5 rounded-xl border-2 text-left transition-all duration-200 ${
                  form.timing === t
                    ? 'border-brand-600 bg-brand-50'
                    : 'border-slate-200 bg-white hover:border-brand-200'
                }`}
              >
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                  form.timing === t ? 'border-brand-600 bg-brand-600' : 'border-slate-300'
                }`}>
                  {form.timing === t && (
                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  )}
                </div>
                <span className={`font-body font-500 text-sm ${
                  form.timing === t ? 'text-brand-700' : 'text-slate-700'
                }`}>{t}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function Step3({ form, update }) {
  return (
    <div>
      <h2 className="font-display font-800 text-2xl sm:text-3xl text-slate-900 mb-2">Last step — your details</h2>
      <p className="font-body text-slate-500 mb-8">We'll use these to get back to you with a confirmed quote.</p>

      <div className="space-y-5">
        <div>
          <label className="block font-body font-600 text-sm text-slate-700 mb-2">Full name *</label>
          <input
            type="text"
            value={form.name}
            onChange={e => update('name', e.target.value)}
            placeholder="e.g. Sarah Johnson"
            autoComplete="name"
            className="w-full border border-slate-200 rounded-xl px-4 py-3 font-body text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all"
          />
        </div>

        <div>
          <label className="block font-body font-600 text-sm text-slate-700 mb-2">Email address *</label>
          <input
            type="email"
            value={form.email}
            onChange={e => update('email', e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            className="w-full border border-slate-200 rounded-xl px-4 py-3 font-body text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all"
          />
        </div>

        <div>
          <label className="block font-body font-600 text-sm text-slate-700 mb-2">Phone number *</label>
          <input
            type="tel"
            value={form.phone}
            onChange={e => update('phone', e.target.value)}
            placeholder="04xx xxx xxx"
            autoComplete="tel"
            className="w-full border border-slate-200 rounded-xl px-4 py-3 font-body text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all"
          />
        </div>

        <p className="text-xs font-body text-slate-400 leading-relaxed">
          By submitting this form you agree to our{' '}
          <a href="#" className="text-brand-600 hover:underline">Privacy Policy</a>.
          We'll never share your details or spam you.
        </p>
      </div>
    </div>
  )
}

function Confirmation({ form }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="text-center py-8"
    >
      {/* Success icon */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
        className="w-20 h-20 rounded-full bg-brand-600 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-brand-100"
      >
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <path d="M8 18l7 7 13-14" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </motion.div>

      <h2 className="font-display font-800 text-3xl text-slate-900 mb-3">We're on it!</h2>
      <p className="font-body text-slate-600 text-lg mb-2">
        Expect a call within <span className="font-700 text-brand-600">2 hours</span>
      </p>
      <p className="font-body text-slate-500 text-sm mb-8 max-w-sm mx-auto">
        We'll confirm the job, quote you a price, and schedule your tradesperson — no chasing required.
      </p>

      {/* Summary card */}
      <div className="bg-slate-50 rounded-2xl p-6 text-left max-w-sm mx-auto border border-slate-100">
        <h3 className="font-display font-700 text-slate-700 text-sm mb-4 uppercase tracking-wider">Your request summary</h3>
        <div className="space-y-2.5">
          {[
            { label: 'Service', value: form.service },
            { label: 'Timing', value: form.timing },
            { label: 'Location', value: form.postcode + (form.address ? ` · ${form.address}` : '') },
            { label: 'Name', value: form.name },
            { label: 'Contact', value: form.phone },
          ].filter(r => r.value).map(row => (
            <div key={row.label} className="flex justify-between items-start gap-4">
              <span className="font-body text-xs text-slate-400 font-600 flex-shrink-0">{row.label}</span>
              <span className="font-body text-xs text-slate-700 text-right">{row.value}</span>
            </div>
          ))}
        </div>
      </div>

      <p className="font-body text-slate-400 text-xs mt-6">
        A confirmation has been sent to <span className="text-slate-600">{form.email}</span>
      </p>
    </motion.div>
  )
}

export default function Quote() {
  const [searchParams] = useSearchParams()
  const [step, setStep] = useState(1)
  const [direction, setDirection] = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    ...initialForm,
    service: searchParams.get('service') || '',
  })

  const update = (key, value) => setForm(f => ({ ...f, [key]: value }))

  const canNext = () => {
    if (step === 1) return !!form.service
    if (step === 2) return !!form.postcode && !!form.timing
    if (step === 3) return !!form.name && !!form.email && !!form.phone
    return false
  }

  const next = () => {
    if (!canNext()) return
    if (step === 3) {
      console.log('[Trova] Form submitted:', form)
      setSubmitted(true)
      return
    }
    setDirection(1)
    setStep(s => s + 1)
  }

  const back = () => {
    setDirection(-1)
    setStep(s => s - 1)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pt-24 pb-16">
      <div className="max-w-2xl mx-auto px-5 sm:px-8">
        {/* Header */}
        {!submitted && (
          <div className="text-center mb-10">
            <span className="inline-block text-brand-600 font-body font-600 text-sm uppercase tracking-widest mb-3">Free quote</span>
            <h1 className="font-display font-800 text-4xl text-slate-900">Tell us about your job</h1>
          </div>
        )}

        <div className="bg-white rounded-3xl shadow-xl shadow-slate-100 border border-slate-100 p-8 sm:p-10">
          {submitted ? (
            <Confirmation form={form} />
          ) : (
            <>
              <ProgressBar step={step} total={3} />

              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={step}
                  custom={direction}
                  variants={stepVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                >
                  {step === 1 && <Step1 form={form} update={update} />}
                  {step === 2 && <Step2 form={form} update={update} />}
                  {step === 3 && <Step3 form={form} update={update} />}
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center justify-between mt-10 pt-6 border-t border-slate-100">
                {step > 1 ? (
                  <button
                    onClick={back}
                    className="flex items-center gap-2 text-slate-400 hover:text-slate-600 font-body font-600 text-sm transition-colors"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M11.5 7h-9M6 3l-4 4 4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Back
                  </button>
                ) : (
                  <div />
                )}

                <motion.button
                  onClick={next}
                  disabled={!canNext()}
                  whileHover={canNext() ? { scale: 1.02 } : {}}
                  whileTap={canNext() ? { scale: 0.97 } : {}}
                  className={`inline-flex items-center gap-2 font-body font-700 text-sm px-7 py-3.5 rounded-full transition-all duration-200 ${
                    canNext()
                      ? 'bg-brand-600 hover:bg-brand-700 text-white shadow-md shadow-brand-100'
                      : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                  }`}
                >
                  {step === 3 ? 'Submit Request' : 'Continue'}
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2.5 7h9M7.5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </motion.button>
              </div>
            </>
          )}
        </div>

        {/* Trust signals */}
        {!submitted && (
          <div className="flex flex-wrap items-center justify-center gap-6 mt-8">
            {['100% free quote', 'No obligation', 'We call you within 2 hrs'].map(t => (
              <span key={t} className="flex items-center gap-1.5 text-slate-400 text-xs font-body">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6l3 3 5-5" stroke="#0d9488" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

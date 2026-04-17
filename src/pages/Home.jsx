import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import ServiceCard from '../components/ServiceCard'
import HowItWorksStep from '../components/HowItWorksStep'

// ─── Form data ───────────────────────────────────────────────────────────────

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
  "I'm flexible",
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

// ─── Supporting data ─────────────────────────────────────────────────────────

const serviceCards = [
  { icon: '🔧', label: 'Plumbing',        description: 'Leaks, drains, hot water, full installs.' },
  { icon: '⚡', label: 'Electrical',       description: 'Wiring, power points, switchboards & more.' },
  { icon: '🏠', label: 'Roofing',          description: 'Repairs, restorations, gutters & downpipes.' },
  { icon: '🎨', label: 'Painting',         description: 'Interior and exterior, any size job.' },
  { icon: '🌿', label: 'Landscaping',      description: 'Garden design, lawn care, retaining walls.' },
  { icon: '🪚', label: 'Carpentry',        description: 'Decks, shelving, doors, custom builds.' },
  { icon: '🔩', label: 'Fencing',          description: 'Colorbond, timber, pool & security fencing.' },
  { icon: '🛠️', label: 'General Handyman', description: 'Odd jobs, flat packs, wall mounting & more.' },
  { icon: '🪟', label: 'Windows & Doors',  description: 'Installation, repairs, double glazing.' },
]

const steps = [
  { icon: '📋', title: 'Tell us what you need',    description: 'Fill out the form below. Takes 2 minutes.' },
  { icon: '🎯', title: 'We find the right person', description: 'We match you with a vetted local tradesperson.' },
  { icon: '✅', title: 'Job done. Guaranteed.',     description: 'We handle booking, payment, and follow-up.' },
]

const stats = [
  { value: '4,800+', label: 'Jobs completed' },
  { value: '98%',    label: 'Satisfaction rate' },
  { value: '< 2hrs', label: 'Response time' },
  { value: '350+',   label: 'Vetted tradies' },
]

const testimonials = [
  {
    name: 'Sarah K.',
    location: 'Surry Hills, Sydney',
    text: 'Trova called me back in 45 minutes with someone confirmed for the next morning. Honestly blew me away.',
    rating: 5,
  },
  {
    name: 'Marcus T.',
    location: 'Fitzroy, Melbourne',
    text: "I've used three different apps before and always ended up chasing tradespeople myself. With Trova I didn't have to do a thing.",
    rating: 5,
  },
  {
    name: 'Priya M.',
    location: 'Paddington, Brisbane',
    text: 'One contact, transparent pricing, no surprises. This is how it should always work.',
    rating: 5,
  },
]

// ─── Sub-components ───────────────────────────────────────────────────────────

function StarRating({ count = 5 }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 14 14" fill="#f59e0b">
          <path d="M7 1l1.545 3.13L12 4.635l-2.5 2.435.59 3.44L7 8.885l-3.09 1.625.59-3.44L2 4.635l3.455-.505L7 1z" />
        </svg>
      ))}
    </div>
  )
}

const stepVariants = {
  enter:  dir => ({ opacity: 0, x: dir > 0 ? 50 : -50 }),
  center: {    opacity: 1, x: 0,  transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] } },
  exit:   dir => ({ opacity: 0, x: dir > 0 ? -50 : 50, transition: { duration: 0.18 } }),
}

function ProgressDots({ step, total }) {
  return (
    <div className="flex items-center gap-2 mb-6">
      {Array.from({ length: total }).map((_, i) => (
        <motion.div
          key={i}
          animate={{
            width: i + 1 === step ? 24 : 8,
            backgroundColor: i + 1 <= step ? '#0d9488' : '#e2e8f0',
          }}
          transition={{ duration: 0.3 }}
          className="h-2 rounded-full"
        />
      ))}
      <span className="ml-2 font-body text-xs text-slate-400 font-500">Step {step} of {total}</span>
    </div>
  )
}

// ─── Form steps ───────────────────────────────────────────────────────────────

function Step1({ form, update }) {
  return (
    <div>
      <h3 className="font-display font-800 text-xl text-slate-900 mb-1">What do you need?</h3>
      <p className="font-body text-slate-400 text-sm mb-5">Pick a category — we'll handle the rest.</p>
      <div className="grid grid-cols-2 gap-2 mb-5">
        {services.map(({ icon, label }) => (
          <motion.button
            key={label}
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => update('service', label)}
            className={`flex items-center gap-2.5 px-3 py-3 rounded-xl border-2 text-left transition-all duration-200 ${
              form.service === label
                ? 'border-brand-600 bg-brand-50'
                : 'border-slate-200 bg-white hover:border-brand-200'
            }`}
          >
            <span className="text-lg flex-shrink-0">{icon}</span>
            <span className={`font-body font-600 text-xs ${form.service === label ? 'text-brand-700' : 'text-slate-700'}`}>
              {label}
            </span>
          </motion.button>
        ))}
      </div>
      <textarea
        value={form.description}
        onChange={e => update('description', e.target.value)}
        placeholder="Describe the job in a sentence or two (optional but helpful)…"
        rows={3}
        className="w-full border border-slate-200 rounded-xl px-4 py-3 font-body text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all resize-none"
      />
    </div>
  )
}

function Step2({ form, update }) {
  return (
    <div>
      <h3 className="font-display font-800 text-xl text-slate-900 mb-1">Where and when?</h3>
      <p className="font-body text-slate-400 text-sm mb-5">So we can find someone in your area.</p>
      <div className="space-y-4">
        <div>
          <label className="block font-body font-600 text-xs text-slate-600 mb-1.5 uppercase tracking-wide">Postcode *</label>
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
          <label className="block font-body font-600 text-xs text-slate-600 mb-1.5 uppercase tracking-wide">When do you need it? *</label>
          <div className="grid grid-cols-1 gap-2">
            {timings.map(t => (
              <motion.button
                key={t}
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => update('timing', t)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 text-left transition-all duration-200 ${
                  form.timing === t
                    ? 'border-brand-600 bg-brand-50'
                    : 'border-slate-200 bg-white hover:border-brand-200'
                }`}
              >
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                  form.timing === t ? 'border-brand-600 bg-brand-600' : 'border-slate-300'
                }`}>
                  {form.timing === t && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                </div>
                <span className={`font-body font-500 text-sm ${form.timing === t ? 'text-brand-700' : 'text-slate-700'}`}>{t}</span>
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
      <h3 className="font-display font-800 text-xl text-slate-900 mb-1">Your details</h3>
      <p className="font-body text-slate-400 text-sm mb-5">We'll call you back within 2 hours with a confirmed quote.</p>
      <div className="space-y-4">
        {[
          { key: 'name',  label: 'Full name',     type: 'text',  placeholder: 'e.g. Sarah Johnson',  auto: 'name' },
          { key: 'email', label: 'Email address',  type: 'email', placeholder: 'you@example.com',     auto: 'email' },
          { key: 'phone', label: 'Phone number',   type: 'tel',   placeholder: '04xx xxx xxx',         auto: 'tel' },
        ].map(field => (
          <div key={field.key}>
            <label className="block font-body font-600 text-xs text-slate-600 mb-1.5 uppercase tracking-wide">{field.label} *</label>
            <input
              type={field.type}
              value={form[field.key]}
              onChange={e => update(field.key, e.target.value)}
              placeholder={field.placeholder}
              autoComplete={field.auto}
              className="w-full border border-slate-200 rounded-xl px-4 py-3 font-body text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all"
            />
          </div>
        ))}
        <p className="text-xs font-body text-slate-400">
          By submitting you agree to our{' '}
          <a href="#" className="text-brand-600 hover:underline">Privacy Policy</a>.
          We'll never spam you.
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
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="text-center py-4"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
        className="w-16 h-16 rounded-full bg-brand-600 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-brand-200"
      >
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path d="M5 14l6.5 6.5L23 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.div>
      <h3 className="font-display font-800 text-2xl text-slate-900 mb-2">We're on it!</h3>
      <p className="font-body text-slate-600 mb-1">
        Expect a call within <span className="font-700 text-brand-600">2 hours</span>
      </p>
      <p className="font-body text-slate-400 text-sm mb-6 max-w-xs mx-auto">
        We'll confirm the job, quote a price, and lock in your tradesperson.
      </p>
      <div className="bg-slate-50 rounded-xl p-4 text-left space-y-2 border border-slate-100">
        {[
          { l: 'Service',  v: form.service },
          { l: 'Timing',   v: form.timing },
          { l: 'Postcode', v: form.postcode },
          { l: 'Name',     v: form.name },
          { l: 'Contact',  v: form.phone },
        ].filter(r => r.v).map(row => (
          <div key={row.l} className="flex justify-between gap-4">
            <span className="font-body text-xs text-slate-400 font-600">{row.l}</span>
            <span className="font-body text-xs text-slate-700">{row.v}</span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

// ─── Inline form card ─────────────────────────────────────────────────────────

function QuoteCard() {
  const [step, setStep] = useState(1)
  const [direction, setDirection] = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState(initialForm)

  const update = (key, val) => setForm(f => ({ ...f, [key]: val }))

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
    <div className="bg-white rounded-3xl shadow-2xl shadow-slate-900/20 border border-white/60 p-7 w-full max-w-md mx-auto lg:mx-0">
      {submitted ? (
        <Confirmation form={form} />
      ) : (
        <>
          <ProgressDots step={step} total={3} />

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

          <div className="flex items-center justify-between mt-6 pt-5 border-t border-slate-100">
            {step > 1 ? (
              <button
                onClick={back}
                className="flex items-center gap-1.5 text-slate-400 hover:text-slate-600 font-body font-600 text-sm transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M11.5 7h-9M6 3l-4 4 4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Back
              </button>
            ) : <div />}

            <motion.button
              onClick={next}
              disabled={!canNext()}
              whileHover={canNext() ? { scale: 1.02 } : {}}
              whileTap={canNext() ? { scale: 0.97 } : {}}
              className={`inline-flex items-center gap-2 font-body font-700 text-sm px-6 py-3 rounded-full transition-all duration-200 ${
                canNext()
                  ? 'bg-brand-600 hover:bg-brand-700 text-white shadow-md shadow-brand-100'
                  : 'bg-slate-100 text-slate-300 cursor-not-allowed'
              }`}
            >
              {step === 3 ? 'Submit Request' : 'Continue'}
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <path d="M2 6.5h9M7 3l3.5 3.5L7 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.button>
          </div>
        </>
      )}
    </div>
  )
}

// ─── Shared animation preset ──────────────────────────────────────────────────

const fadeUp = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <>
      {/* ── HERO + FORM ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-dark">
        {/* Mesh gradient */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 10% 50%, rgba(20,184,166,0.28) 0%, transparent 55%),
              radial-gradient(ellipse at 90% 15%, rgba(245,158,11,0.14) 0%, transparent 45%),
              radial-gradient(ellipse at 60% 90%, rgba(13,148,136,0.20) 0%, transparent 50%),
              #0a1c1a
            `,
          }}
        />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-16 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: headline */}
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-4 py-1.5 mb-7">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-white/70 text-xs font-body font-500">4,800+ jobs completed across Australia</span>
              </div>

              <h1 className="font-display font-800 text-5xl sm:text-6xl text-white leading-[1.07] tracking-tight mb-5">
                Your home,<br />
                <span className="text-brand-400">handled.</span>
              </h1>

              <p className="font-body text-lg text-white/55 leading-relaxed mb-8 max-w-md">
                Plumbing, electrical, painting, fencing — tell us what you need
                and we'll find a vetted tradesperson, book the job, and manage
                everything. One form. Done.
              </p>

              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {['No hidden fees', 'Vetted tradespeople', '2-hr response', 'Guaranteed work'].map(t => (
                  <span key={t} className="flex items-center gap-1.5 text-white/45 text-xs font-body">
                    <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                      <path d="M1.5 5.5l2.5 2.5 5-5" stroke="#14b8a6" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {t}
                  </span>
                ))}
              </div>

              {/* Floating social proof pill — desktop only */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="hidden lg:inline-flex items-center gap-3 mt-10 bg-white/10 border border-white/15 rounded-2xl px-5 py-3"
              >
                <StarRating />
                <span className="text-white/60 text-xs font-body">"Sorted in 2 hours, brilliant service." — Daniel R.</span>
              </motion.div>
            </motion.div>

            {/* Right: form card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <QuoteCard />
            </motion.div>
          </div>
        </div>

        {/* Bottom fade to white */}
        <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <span className="inline-block text-brand-600 font-body font-600 text-sm uppercase tracking-widest mb-3">Simple process</span>
            <h2 className="font-display font-800 text-4xl sm:text-5xl text-slate-900 mb-4">Three steps to done</h2>
            <p className="font-body text-slate-500 text-lg max-w-md mx-auto">
              We've taken everything stressful out of hiring a tradesperson.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {steps.map((step, i) => (
              <HowItWorksStep
                key={step.title}
                number={i + 1}
                icon={step.icon}
                title={step.title}
                description={step.description}
                isLast={i === steps.length - 1}
                delay={i * 0.12}
              />
            ))}
          </div>
          <motion.div {...fadeUp} className="text-center mt-12">
            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-2 text-brand-600 font-body font-600 text-sm hover:gap-3 transition-all duration-200"
            >
              Full details on how it works
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2.5 7h9M7.5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="bg-brand-600 py-14">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="text-center"
              >
                <div className="font-display font-800 text-3xl sm:text-4xl text-white mb-1">{s.value}</div>
                <div className="font-body text-brand-200 text-sm">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <motion.div {...fadeUp} className="text-center mb-14">
            <span className="inline-block text-brand-600 font-body font-600 text-sm uppercase tracking-widest mb-3">What we handle</span>
            <h2 className="font-display font-800 text-4xl sm:text-5xl text-slate-900 mb-4">Every job, covered</h2>
            <p className="font-body text-slate-500 text-lg max-w-lg mx-auto">
              From urgent repairs to full renovation projects — if it's a home job, we've got someone for it.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {serviceCards.map((svc, i) => (
              <ServiceCard
                key={svc.label}
                icon={svc.icon}
                label={svc.label}
                description={svc.description}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <motion.div {...fadeUp} className="text-center mb-14">
            <span className="inline-block text-brand-600 font-body font-600 text-sm uppercase tracking-widest mb-3">Real customers</span>
            <h2 className="font-display font-800 text-4xl sm:text-5xl text-slate-900">People love it.</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="bg-slate-50 rounded-2xl p-7 border border-slate-100"
              >
                <StarRating count={t.rating} />
                <p className="font-body text-slate-700 mt-4 mb-6 leading-relaxed text-sm">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-brand-100 flex items-center justify-center font-display font-700 text-brand-700 text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="font-body font-600 text-slate-900 text-sm">{t.name}</div>
                    <div className="font-body text-slate-400 text-xs">{t.location}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

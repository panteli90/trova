import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const values = [
  {
    icon: '🤝',
    title: 'Trust first, always',
    desc: 'We don\'t just list tradespeople — we vouch for them. Every person on our network has been personally reviewed by our team.',
  },
  {
    icon: '💬',
    title: 'Radical transparency',
    desc: 'You see the price before work starts. There are no hidden platform fees, no surprise charges. What we quote is what you pay.',
  },
  {
    icon: '⚡',
    title: 'Relentlessly fast',
    desc: 'Time matters. Whether it\'s an emergency leak or a long-overdue renovation, we move with urgency and keep you updated.',
  },
  {
    icon: '🎯',
    title: 'We own the outcome',
    desc: 'When things go wrong (and sometimes they do), we don\'t point fingers. We fix it. The problem is ours until you\'re satisfied.',
  },
]

const team = [
  {
    name: 'James Whitmore',
    role: 'Co-founder & CEO',
    bio: 'Former operations lead at a major construction firm. Got frustrated watching homeowners get burned by flaky tradies. Built Trova to change that.',
    initials: 'JW',
  },
  {
    name: 'Priya Natarajan',
    role: 'Co-founder & COO',
    bio: 'Ex-Airtasker product lead. Has obsessively studied every marketplace model you\'ve heard of. The one who actually makes things work.',
    initials: 'PN',
  },
  {
    name: 'Luke Dawson',
    role: 'Head of Trades Network',
    bio: 'Licensed electrician turned network builder. Knows exactly what separates a professional tradie from a problem. Runs our vetting process personally.',
    initials: 'LD',
  },
]

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
}

export default function About() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
          <motion.div {...fadeUp}>
            <span className="inline-block text-brand-600 font-body font-600 text-sm uppercase tracking-widest mb-4">Our story</span>
            <h1 className="font-display font-800 text-5xl sm:text-6xl text-slate-900 mb-5 leading-tight">
              We built the service<br />we wished existed.
            </h1>
            <p className="font-body text-slate-500 text-lg leading-relaxed">
              Trova started because we were fed up. Fed up waiting for quotes that never came.
              Fed up chasing tradespeople who didn't show. Fed up feeling like the customer
              was the last priority.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <motion.div {...fadeUp}>
              <h2 className="font-display font-800 text-3xl text-slate-900 mb-5">The problem we're solving</h2>
              <div className="space-y-4 font-body text-slate-600 leading-relaxed">
                <p>
                  Getting a tradesperson in Australia is broken. You find someone online, they don't call back.
                  You try another, they quote too high. A third shows up, does half the job and disappears.
                  You're left holding the mess and a bill.
                </p>
                <p>
                  Meanwhile, good tradespeople — and there are thousands of them — struggle to find reliable
                  work. They're spending half their day on admin instead of on the tools.
                </p>
                <p>
                  We fix both sides of the problem. Customers get a concierge who handles everything.
                  Tradespeople get steady, well-managed jobs. Everyone wins.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Timeline / milestones */}
              <div className="space-y-5">
                {[
                  { year: '2022', event: 'Trova founded in Sydney by James and Priya.' },
                  { year: '2023', event: 'Launched in Sydney and Melbourne. First 500 jobs completed.' },
                  { year: '2024', event: 'Expanded to Brisbane, Adelaide, and Perth. 350+ vetted tradespeople.' },
                  { year: '2025', event: '4,800+ jobs done. 98% satisfaction rate. Growing fast.' },
                ].map((item, i) => (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="flex gap-5"
                  >
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-brand-600 flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-display font-700 text-xs">{item.year.slice(2)}</span>
                      </div>
                      {i < 3 && <div className="w-px flex-1 bg-slate-100 mt-2 mb-1" style={{ minHeight: '20px' }} />}
                    </div>
                    <div className="pt-2 pb-4">
                      <span className="font-body font-600 text-brand-600 text-xs uppercase tracking-wider block mb-1">{item.year}</span>
                      <p className="font-body text-slate-600 text-sm leading-relaxed">{item.event}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <motion.div {...fadeUp} className="text-center mb-14">
            <h2 className="font-display font-800 text-4xl text-slate-900 mb-3">How we operate</h2>
            <p className="font-body text-slate-500 text-lg max-w-md mx-auto">
              These aren't aspirational values on a poster. They're how we make decisions every day.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="bg-white rounded-2xl p-7 border border-slate-100"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center text-2xl mb-4">{v.icon}</div>
                <h3 className="font-display font-700 text-xl text-slate-900 mb-2">{v.title}</h3>
                <p className="font-body text-slate-500 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <motion.div {...fadeUp} className="text-center mb-14">
            <h2 className="font-display font-800 text-4xl text-slate-900 mb-3">The people behind it</h2>
            <p className="font-body text-slate-500 text-lg max-w-md mx-auto">
              A small team with a clear mission.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-7">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-20 h-20 rounded-2xl bg-brand-600 flex items-center justify-center font-display font-700 text-2xl text-white mx-auto mb-5 shadow-lg shadow-brand-100">
                  {member.initials}
                </div>
                <h3 className="font-display font-700 text-slate-900 text-lg mb-0.5">{member.name}</h3>
                <p className="font-body text-brand-600 text-sm font-600 mb-3">{member.role}</p>
                <p className="font-body text-slate-500 text-sm leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission statement */}
      <section
        className="py-24 relative overflow-hidden"
        style={{
          background: `
            radial-gradient(ellipse at 20% 50%, rgba(20,184,166,0.25) 0%, transparent 55%),
            radial-gradient(ellipse at 80% 30%, rgba(245,158,11,0.12) 0%, transparent 45%),
            #0a1c1a
          `,
        }}
      >
        <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center relative z-10">
          <motion.div {...fadeUp}>
            <p className="font-display font-700 text-3xl sm:text-4xl text-white leading-relaxed mb-8">
              "We believe hiring a tradesperson should feel as easy as ordering a coffee —
              and twice as reliable."
            </p>
            <div className="flex items-center justify-center gap-3 mb-12">
              <div className="w-8 h-8 rounded-full bg-brand-600 flex items-center justify-center font-display font-700 text-white text-xs">JW</div>
              <div className="text-left">
                <div className="font-body font-600 text-white text-sm">James Whitmore</div>
                <div className="font-body text-white/50 text-xs">Co-founder, Trova</div>
              </div>
            </div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-block">
              <Link
                to="/quote"
                className="inline-flex items-center gap-3 bg-brand-600 hover:bg-brand-500 text-white font-body font-700 text-base px-9 py-4 rounded-full transition-colors shadow-xl shadow-brand-900/40"
              >
                Get started — it's free
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M8.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

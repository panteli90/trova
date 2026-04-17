import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import FAQItem from '../components/FAQItem'

const faqs = [
  {
    question: 'How much does Trova charge?',
    answer: 'We charge a 20% service fee on top of the tradesperson\'s quote. This covers our concierge service, vetting, scheduling, and the guarantee that if something goes wrong, we sort it. You\'ll always see the full price before any work begins — no hidden surprises.',
  },
  {
    question: 'How quickly will I hear back?',
    answer: 'Most requests get a response within 2 hours. For urgent jobs (like burst pipes or no hot water), we prioritise fast-tracking and typically respond within 30 minutes during business hours.',
  },
  {
    question: 'Are your tradespeople licensed and insured?',
    answer: 'Yes. Every tradesperson on our platform is license-checked, insured, and has undergone a background check. We review their work history and only add people with a track record of quality work.',
  },
  {
    question: 'What if I\'m not happy with the work?',
    answer: 'That\'s exactly why we exist. If you\'re not satisfied, contact us — not the tradesperson. We\'ll manage the situation and, where appropriate, arrange rectification work at no additional cost to you.',
  },
  {
    question: 'Do I need to be home during the job?',
    answer: 'It depends on the job. For access-based work you obviously need to be present (or arrange access). Some external jobs can be completed while you\'re out. We\'ll discuss this when we confirm your booking.',
  },
  {
    question: 'Can I get quotes from multiple tradespeople?',
    answer: 'We do the comparison for you. We\'ll source the most competitive quote from our vetted network and present you with a single, transparent price. If you\'d like multiple options, just let us know and we\'ll provide them.',
  },
  {
    question: 'What areas do you cover?',
    answer: 'We currently operate across all major Australian metro areas including Sydney, Melbourne, Brisbane, Adelaide, and Perth. We\'re expanding to regional areas throughout 2025. Enter your postcode on the quote form to confirm availability.',
  },
  {
    question: 'How do I pay?',
    answer: 'You pay Trova — not the tradesperson. We accept all major credit cards, debit cards, and bank transfer. Payment is typically requested once the job is confirmed and scheduled. We\'ll never ask you to pay cash directly to a tradesperson.',
  },
]

const processSteps = [
  {
    icon: '📋',
    title: 'Fill out our quick form',
    description: 'Tell us what you need, where you are, and when works for you. It takes about 2 minutes. No account needed, no calls.',
    detail: 'We keep the form simple on purpose. You don\'t need to know the exact technical problem — just describe it in plain English. "Dripping tap", "garden needs clearing", "kitchen needs painting" — that\'s enough to get us started.',
  },
  {
    icon: '🔍',
    title: 'We review your request',
    description: 'Our team reads your request and matches you with the best-fit tradesperson from our vetted network.',
    detail: 'We consider your location, the specific job requirements, tradesperson availability, and their rating history. This isn\'t automated — a real person reviews every request.',
  },
  {
    icon: '📞',
    title: 'We call you within 2 hours',
    description: 'A Trova team member calls to confirm the details, give you a price, and lock in a time.',
    detail: 'We\'ll go over the quote with you, answer any questions, and confirm the booking. You never have to deal directly with the tradesperson unless you want to.',
  },
  {
    icon: '🏗️',
    title: 'The job gets done',
    description: 'Your confirmed tradesperson shows up on time and completes the work to a professional standard.',
    detail: 'We brief the tradesperson fully before they arrive. They know the job details, your expectations, and that their work reflects on Trova\'s reputation — so they show up professionally.',
  },
  {
    icon: '✅',
    title: 'You approve, we settle',
    description: 'Once you\'re satisfied, payment is processed automatically. Done.',
    detail: 'You confirm you\'re happy, payment releases to the tradesperson, and we send a receipt. If anything wasn\'t right, you tell us before payment and we sort it — not you.',
  },
]

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
}

export default function HowItWorks() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
          <motion.div {...fadeUp}>
            <span className="inline-block text-brand-600 font-body font-600 text-sm uppercase tracking-widest mb-4">The process</span>
            <h1 className="font-display font-800 text-5xl sm:text-6xl text-slate-900 mb-5 leading-tight">
              Simple from start to finish
            </h1>
            <p className="font-body text-slate-500 text-lg leading-relaxed">
              We've built Trova to eliminate every frustrating part of getting a trade job done.
              Here's exactly how it works.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Detailed steps */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="space-y-4">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="flex gap-6 sm:gap-8"
              >
                {/* Left: number + line */}
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-xl bg-brand-600 flex items-center justify-center text-2xl flex-shrink-0 shadow-md shadow-brand-100">
                    {step.icon}
                  </div>
                  {i < processSteps.length - 1 && (
                    <div className="w-px flex-1 bg-slate-100 mt-3" style={{ minHeight: '40px' }} />
                  )}
                </div>

                {/* Right: content */}
                <div className="pb-10">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-body text-xs font-700 text-brand-600 uppercase tracking-widest">Step {i + 1}</span>
                  </div>
                  <h3 className="font-display font-700 text-xl text-slate-900 mb-2">{step.title}</h3>
                  <p className="font-body text-slate-600 leading-relaxed mb-3">{step.description}</p>
                  <p className="font-body text-slate-400 text-sm leading-relaxed">{step.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust grid */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <motion.div {...fadeUp} className="text-center mb-14">
            <h2 className="font-display font-800 text-4xl text-slate-900 mb-3">Built on trust</h2>
            <p className="font-body text-slate-500 text-lg max-w-md mx-auto">Every part of our model is designed to protect you.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: '🛡️', title: 'Fully vetted tradespeople', desc: 'License checks, background checks, and insurance verification before anyone joins our network.' },
              { icon: '💳', title: 'You pay Trova, not them', desc: 'No cash, no bank transfers to strangers. Your money is protected until the job is done.' },
              { icon: '📋', title: 'Fixed price quotes', desc: 'You agree to the price before work begins. We don\'t bill you for surprises.' },
              { icon: '⭐', title: 'Rating accountability', desc: 'Every job is rated. Tradespeople with poor ratings are removed from the network.' },
              { icon: '📞', title: 'One point of contact', desc: 'Call or message us for everything. We\'re your project manager, not a middleman.' },
              { icon: '🔒', title: 'Satisfaction guarantee', desc: 'Not happy? We make it right — including organising rectification work at no extra cost.' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="bg-white rounded-2xl p-6 border border-slate-100"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-xl mb-4">{item.icon}</div>
                <h3 className="font-display font-700 text-slate-900 mb-2">{item.title}</h3>
                <p className="font-body text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <motion.div {...fadeUp} className="text-center mb-12">
            <h2 className="font-display font-800 text-4xl text-slate-900 mb-3">Frequently asked</h2>
            <p className="font-body text-slate-500">Everything you want to know before you submit a request.</p>
          </motion.div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FAQItem key={faq.question} question={faq.question} answer={faq.answer} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-600">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
          <motion.div {...fadeUp}>
            <h2 className="font-display font-800 text-4xl sm:text-5xl text-white mb-4">
              Ready to try it?
            </h2>
            <p className="font-body text-brand-100 text-lg mb-8">
              No commitment. Two minutes. We'll take care of everything.
            </p>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-block">
              <Link
                to="/quote"
                className="inline-flex items-center gap-3 bg-white text-brand-700 hover:bg-brand-50 font-body font-700 text-base px-9 py-4 rounded-full transition-colors shadow-xl"
              >
                Get a Free Quote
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

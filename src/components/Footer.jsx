import { Link } from 'react-router-dom'
import Logo from './Logo'

const services = [
  'Plumbing', 'Electrical', 'Roofing', 'Painting',
  'Landscaping', 'Carpentry', 'Fencing', 'General Handyman',
]

const links = [
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Get a Quote', to: '/quote' },
  { label: 'About Us', to: '/about' },
]

export default function Footer() {
  return (
    <footer className="bg-brand-950 text-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="md:col-span-2">
            <Logo variant="light" size="md" />
            <p className="mt-4 text-white/60 font-body text-sm leading-relaxed max-w-sm">
              One request. We source the right tradesperson, handle the booking,
              and take care of everything — so you don't have to.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full text-xs font-body text-white/70">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Available today
              </div>
              <span className="text-white/40 text-xs font-body">Mon–Sat 7am–8pm</span>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-sm font-700 uppercase tracking-widest text-white/40 mb-4">Services</h4>
            <ul className="space-y-2">
              {services.map(s => (
                <li key={s}>
                  <Link
                    to="/quote"
                    className="text-sm font-body text-white/60 hover:text-white transition-colors"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links + contact */}
          <div>
            <h4 className="font-display text-sm font-700 uppercase tracking-widest text-white/40 mb-4">Company</h4>
            <ul className="space-y-2 mb-6">
              {links.map(({ label, to }) => (
                <li key={to}>
                  <Link to={to} className="text-sm font-body text-white/60 hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="font-display text-sm font-700 uppercase tracking-widest text-white/40 mb-3">Get in Touch</h4>
            <a
              href="mailto:hello@trova.com.au"
              className="text-sm font-body text-white/60 hover:text-white transition-colors block"
            >
              hello@trova.com.au
            </a>
            <a
              href="tel:1800TROVA"
              className="text-sm font-body text-white/60 hover:text-white transition-colors block mt-1"
            >
              1800 TROVA
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs font-body">
            © {new Date().getFullYear()} Trova Pty Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-white/30 hover:text-white/60 text-xs font-body transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/30 hover:text-white/60 text-xs font-body transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

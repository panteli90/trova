export default function Logo({ variant = 'dark', size = 'md' }) {
  const sizes = {
    sm: { icon: 28, text: 'text-lg' },
    md: { icon: 36, text: 'text-2xl' },
    lg: { icon: 48, text: 'text-3xl' },
  }
  const s = sizes[size] || sizes.md
  const textColor = variant === 'light' ? 'text-white' : 'text-brand-800'

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={s.icon}
        height={s.icon}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Rounded square background */}
        <rect width="40" height="40" rx="10" fill="#0d9488" />

        {/* House / upward arrow mark */}
        <path
          d="M20 9L32 20H27.5V31H22.5V25H17.5V31H12.5V20H8L20 9Z"
          fill="white"
        />

        {/* Amber accent dot */}
        <circle cx="30" cy="10" r="4" fill="#f59e0b" />
      </svg>

      <span className={`font-display font-700 tracking-tight ${s.text} ${textColor}`}>
        trova
      </span>
    </span>
  )
}

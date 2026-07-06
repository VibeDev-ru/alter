export function IconWardrobe({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <line x1="3" y1="9" x2="21" y2="9" />
      <line x1="8" y1="9" x2="8" y2="21" />
      <line x1="16" y1="9" x2="16" y2="21" />
      <line x1="6" y1="3" x2="6" y2="6" />
      <line x1="18" y1="3" x2="18" y2="6" />
    </svg>
  )
}
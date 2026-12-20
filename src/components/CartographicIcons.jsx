export function CompassMark({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="32"
        cy="32"
        r="24"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="1.8"
      />
      <circle
        cx="32"
        cy="32"
        r="18"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="1"
        strokeDasharray="2 3"
      />
      <path d="M32 4V10M32 54V60M4 32H10M54 32H60" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.5" />
      <polygon points="32,12 37.5,32 32,28.5 26.5,32" fill="#E9BA68" />
      <polygon points="32,52 37.5,32 32,35.5 26.5,32" fill="#76BBA2" />
      <circle cx="32" cy="32" r="3" fill="#FAFAFA" />
    </svg>
  );
}

export function TopographicDivider() {
  return (
    <div
      className="flex items-center justify-center gap-3 my-2 opacity-80"
      aria-hidden="true"
    >
      <span className="h-px flex-1 max-w-28 bg-gradient-to-r from-transparent to-[#76BBA2]/40" />
      <CompassMark className="w-5 h-5 text-[#76BBA2]" />
      <span className="h-px flex-1 max-w-28 bg-gradient-to-l from-transparent to-[#E9BA68]/40" />
    </div>
  );
}

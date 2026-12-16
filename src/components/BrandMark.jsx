export default function BrandMark({ className = 'h-10 w-10' }) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="22" cy="22" r="20.5" stroke="currentColor" strokeOpacity="0.32" />
      <path
        d="M11 26.5c4.6 0 5.6-9.5 11-9.5s6.4 9.5 11 9.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M11 19.5c4.6 0 5.6-7.5 11-7.5s6.4 7.5 11 7.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.55"
      />
      <circle cx="22" cy="26.4" r="1.5" fill="currentColor" />
    </svg>
  )
}

export default function Logo({ id }) {
  const gradId = `${id}-grad`
  const paint = `url(#${gradId})`

  return (
    <svg className="logo-mark" viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9a8cff" />
          <stop offset=".55" stopColor="#ff7a8a" />
          <stop offset="1" stopColor="#ffb26b" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="56" height="56" rx="15" fill="rgba(255,255,255,.05)" stroke={paint} strokeWidth="2.5" />
      <rect x="24" y="16" width="24" height="32" rx="5" fill="#ffffff" opacity=".2" transform="rotate(9 36 32)" />
      <rect x="17" y="17" width="24" height="32" rx="5" fill={paint} />
      <rect x="22.5" y="26" width="13" height="3" rx="1.5" fill="#12101f" opacity=".85" />
      <rect x="22.5" y="32.5" width="9" height="3" rx="1.5" fill="#12101f" opacity=".85" />
      <rect x="22.5" y="39" width="11" height="3" rx="1.5" fill="#12101f" opacity=".85" />
    </svg>
  )
}

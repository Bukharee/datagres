export const SupabaseWordmark = ({ className }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 470 113"
      fill="none"
      width={124}
      height={24}
      className={className}
      aria-label="Datagres logo"
      role="img"
    >
      <rect x="8" y="8" width="97" height="97" rx="26" fill="#3ECF8E" />
      <text
        x="56.5"
        y="85"
        textAnchor="middle"
        fontSize="68"
        fontWeight="700"
        letterSpacing="-2"
        fill="#0B0F0D"
      >
        D
      </text>
      <text
        x="140"
        y="82"
        fontSize="72"
        fontWeight="600"
        letterSpacing="-2.5"
        fill="currentColor"
      >
        datagres
      </text>
    </svg>
  )
}

// Tasteful "add picture here" placeholder for any slot without a photo yet.
export default function ImagePlaceholder({
  label = "Add picture here",
  className = "",
  compact = false,
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-nude-tint to-pink-tint text-ink-faint ${className}`}
    >
      <span className="grid place-items-center rounded-full border border-ink-faint/30 w-11 h-11">
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <circle cx="8.5" cy="9.5" r="1.5" />
          <path d="m4 17 4.5-4.5 3 3L16 11l4 4" />
        </svg>
      </span>
      {!compact && (
        <span className="text-[0.62rem] uppercase tracking-[0.24em]">
          {label}
        </span>
      )}
    </div>
  );
}

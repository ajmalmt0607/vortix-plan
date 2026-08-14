const VARIANTS = {
  build: "bg-accent-50 text-accent-700 border-accent-200",
  integrate: "bg-ink-50 text-ink-600 border-ink-200",
  confirm: "bg-amber-50 text-amber-700 border-amber-200",
  neutral: "bg-ink-50 text-ink-600 border-ink-200",
  accent: "bg-accent-600 text-white border-accent-600",
};

export default function Badge({ children, variant = "neutral", className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${VARIANTS[variant] ?? VARIANTS.neutral} ${className}`}
    >
      {children}
    </span>
  );
}

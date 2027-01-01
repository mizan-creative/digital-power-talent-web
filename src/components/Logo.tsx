export default function Logo({ size = 40 }: { size?: number }) {
  // Mark tD versi sendiri: batang hijau + lengkung merah (warna brand DPT).
  // Logo digambar sebagai mark tD; dapat diganti logo resmi dari admin.
  return (
    <span className="inline-flex items-center gap-3">
      <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label="Logo PT. Digital Power Talent">
        <rect x="10" y="6" width="8" height="36" rx="4" fill="var(--brand-green)" />
        <rect x="4" y="14" width="20" height="7" rx="3.5" fill="var(--brand-green)" />
        <path d="M24 8h6a16 16 0 0 1 0 32h-6v-8h6a8 8 0 0 0 0-16h-6z" fill="var(--brand-red)" />
      </svg>
      <span className="font-display font-semibold leading-tight">
        Digital <span style={{ color: 'var(--brand-green)' }}>Power</span> Talent
        <span className="block text-xs font-normal" style={{ color: 'var(--muted)' }}>PT. Digital Power Talent</span>
      </span>
    </span>
  );
}

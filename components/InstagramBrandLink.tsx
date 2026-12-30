import { INSTAGRAM_PROFILE_URL } from "@/lib/structured-data";

/** Link to the Rupture Report account on Instagram, styled like the X link. */
export default function InstagramBrandLink({ className = "" }: { className?: string }) {
  return (
    <a
      href={INSTAGRAM_PROFILE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Rupture Report on Instagram"
      className={`inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-teal ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
      <span className="whitespace-nowrap">@rupturereports</span>
    </a>
  );
}

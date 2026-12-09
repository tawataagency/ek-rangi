import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  if (BRAND.logoUrl) {
    return (
      <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
        <img
          src={BRAND.logoUrl}
          alt={BRAND.persianName}
          className="h-9 w-auto max-w-[140px] object-contain"
          referrerPolicy="no-referrer"
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {/* Harmonious Ceramic Bowl / Monochrome Unity Monogram */}
      <span
        className={`inline-flex items-center justify-center rounded-xl shrink-0 ${
          compact ? 'w-8 h-8' : 'w-9 h-9'
        } ${
          isLightText
            ? 'bg-white text-[var(--brand-dark)]'
            : 'bg-[var(--brand-dark)] text-white'
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          className="w-5 h-5"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6.5 15.5H25.5C25.5 20.5 21.3 24.5 16 24.5C10.7 24.5 6.5 20.5 6.5 15.5Z"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M11 11.5C12.3 9.7 14 8.5 16 8.5C18 8.5 19.7 9.7 21 11.5"
            stroke="var(--brand-primary)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="16" cy="12" r="1.8" fill="var(--brand-primary)" />
        </svg>
      </span>

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight ${
            compact ? 'text-base' : 'text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            className={`text-[10px] font-medium mt-1 ${
              isLightText ? 'text-slate-300' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName ? BRAND.latinName : 'خانه و آشپزخانه'}
          </span>
        )}
      </span>
    </span>
  );
}

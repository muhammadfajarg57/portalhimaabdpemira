interface InstitutionalLogoStripProps {
  compact?: boolean;
  className?: string;
}

/**
 * Centered Official Institutional Logo Lockup
 * Order matches the reference banner exactly:
 * 1. Politeknik Hasnur + Department of MBA (Management Business Accounting)
 * 2. HIMA ABD + Himpunan Mahasiswa Akuntansi Bisnis Digital
 * 3. Kabinet Triloka emblem + KABINET TRILOKA
 */
export function InstitutionalLogoStrip({
  compact = false,
  className = '',
}: InstitutionalLogoStripProps) {
  const crestH = compact ? 'h-8 sm:h-9' : 'h-10 sm:h-12';
  const mbaH = compact ? 'h-6 sm:h-7' : 'h-7 sm:h-9';
  const trilokaH = compact ? 'h-9 sm:h-10' : 'h-11 sm:h-14';

  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-x-5 sm:gap-x-8 gap-y-2.5 select-none ${className}`}
      aria-label="Logo resmi Politeknik Hasnur, Department of MBA, HIMA Akuntansi Bisnis Digital, dan Kabinet Triloka"
    >
      {/* 1. Politeknik Hasnur + Department of MBA */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <img
          src="/assets/logos/polihasnur.png"
          alt="Logo Politeknik Hasnur"
          className={`${crestH} w-auto object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]`}
          draggable={false}
        />
        <img
          src="/assets/logos/mba_wordmark.png"
          alt="Department of MBA - Management Business Accounting"
          className={`${mbaH} w-auto object-contain drop-shadow-[0_1px_4px_rgba(0,0,0,0.35)]`}
          draggable={false}
        />
      </div>

      {/* Subtle institutional hairline divider */}
      <span
        aria-hidden="true"
        className={`hidden sm:inline-block w-px ${compact ? 'h-7' : 'h-9'} bg-white/20 shrink-0`}
      />

      {/* 2. HIMA ABD + Himpunan Mahasiswa Akuntansi Bisnis Digital */}
      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        <img
          src="/assets/logos/hima_abd.png"
          alt="Logo HIMA Akuntansi Bisnis Digital"
          className={`${crestH} w-auto object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]`}
          draggable={false}
        />
        <div className="flex flex-col leading-[1.15] text-left">
          <span
            className={`${compact ? 'text-[10px] sm:text-[11px]' : 'text-[11px] sm:text-xs'} font-normal text-white/95 tracking-wide whitespace-nowrap`}
          >
            Himpunan Mahasiswa
          </span>
          <span
            className={`${compact ? 'text-[11px] sm:text-xs' : 'text-xs sm:text-sm'} font-heading font-extrabold text-white tracking-tight whitespace-nowrap`}
          >
            Akuntansi Bisnis Digital
          </span>
        </div>
      </div>

      {/* Subtle institutional hairline divider */}
      <span
        aria-hidden="true"
        className={`hidden sm:inline-block w-px ${compact ? 'h-7' : 'h-9'} bg-white/20 shrink-0`}
      />

      {/* 3. Kabinet Triloka emblem + wordmark */}
      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        <img
          src="/assets/logos/kabinet_triloka.png"
          alt="Logo Kabinet Triloka"
          className={`${trilokaH} w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]`}
          draggable={false}
        />
        <div className="flex flex-col leading-[1.08] text-left font-heading uppercase">
          <span
            className={`${compact ? 'text-[11px] sm:text-xs' : 'text-xs sm:text-sm'} font-extrabold text-white tracking-[0.06em] whitespace-nowrap`}
          >
            KABINET
          </span>
          <span
            className={`${compact ? 'text-[11px] sm:text-xs' : 'text-xs sm:text-sm'} font-extrabold text-white tracking-[0.06em] whitespace-nowrap`}
          >
            TRILOKA
          </span>
        </div>
      </div>
    </div>
  );
}

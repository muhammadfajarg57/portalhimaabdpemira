import { ArrowDown, Download } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { HeroCivicScene } from './ElectionIllustrations';

interface HeroSectionProps {
  onStartForm: () => void;
  onDownloadNotice: () => void;
}

export function HeroSection({ onStartForm, onDownloadNotice }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const backLayerRef = useRef<HTMLDivElement | null>(null);
  const midLayerRef = useRef<HTMLDivElement | null>(null);
  const frontLayerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let ticking = false;

    const updateParallax = () => {
      const section = sectionRef.current;
      if (section) {
        const scrollY = window.scrollY;
        const limit = section.offsetHeight + 220;
        if (scrollY <= limit) {
          // Layer belakang (sinar langit & cakrawala) bergerak paling lambat
          if (backLayerRef.current) {
            backLayerRef.current.style.transform = `translate3d(0, ${(scrollY * 0.18).toFixed(1)}px, 0)`;
          }
          // Layer tengah (judul utama PEMIRA & tombol) bergerak stabil
          if (midLayerRef.current) {
            midLayerRef.current.style.transform = `translate3d(0, ${(scrollY * 0.08).toFixed(1)}px, 0)`;
          }
          // Layer depan (arsitektur kampus & podium kotak suara) naik sedikit lebih cepat untuk efek kedalaman 3D
          if (frontLayerRef.current) {
            frontLayerRef.current.style.transform = `translate3d(0, ${(scrollY * -0.07).toFixed(1)}px, 0)`;
          }
        }
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateParallax();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="beranda"
      ref={sectionRef}
      className="no-print relative overflow-hidden pt-28 sm:pt-36 flex flex-col justify-between min-h-[620px] sm:min-h-[660px] lg:min-h-[700px]"
      style={{
        background:
          'linear-gradient(180deg, #1E4B9E 0%, #3E77CF 28%, #6FA2E8 52%, #2959B0 78%, #102B6D 100%)',
      }}
    >
      {/* LAYER 1 — BELAKANG: Volumetric light shafts & subtle horizon clouds */}
      <div
        ref={backLayerRef}
        aria-hidden="true"
        className="parallax-layer pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Dramatic diagonal sunlight rays inspired by ORIGIN hero */}
        <div
          className="absolute -top-32 left-[6%] w-[420px] h-[720px] rotate-[28deg] opacity-30"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.9) 0%, rgba(219,234,254,0.22) 60%, rgba(219,234,254,0) 100%)',
          }}
        />
        <div
          className="absolute -top-24 left-[36%] w-[260px] h-[660px] rotate-[18deg] opacity-25"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.85) 0%, rgba(191,219,254,0.16) 65%, rgba(191,219,254,0) 100%)',
          }}
        />
        <div
          className="absolute -top-28 right-[6%] w-[380px] h-[700px] -rotate-[24deg] opacity-25"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.82) 0%, rgba(251,146,60,0.14) 55%, rgba(251,146,60,0) 100%)',
          }}
        />

        {/* Atmospheric luminous horizon orb */}
        <div
          className="absolute top-[14%] left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full blur-3xl opacity-55"
          style={{
            background:
              'radial-gradient(circle, rgba(255,255,255,0.85) 0%, rgba(147,197,253,0.35) 50%, rgba(30,64,175,0) 78%)',
          }}
        />

        {/* Subtle minimalist architectural gridlines */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)',
            backgroundSize: '88px 88px',
          }}
        />
      </div>

      {/* LAYER 2 — TENGAH: Centered Monumental Typography & Sharp Executive CTA */}
      <div
        ref={midLayerRef}
        className="parallax-layer relative z-20 max-w-4xl mx-auto px-5 sm:px-8 text-center pt-4 sm:pt-6 pb-2"
      >
        <h1
          className="font-heading font-extrabold text-white tracking-[0.16em] uppercase leading-[1.0]"
          style={{
            fontSize: 'clamp(2.9rem, 7.6vw, 5.25rem)',
            textShadow: '0 10px 32px rgba(7, 20, 58, 0.35)',
          }}
        >
          PEMIRA
        </h1>

        <p
          className="font-heading font-bold text-[#FB923C] tracking-[0.06em] leading-tight mt-1.5"
          style={{
            fontSize: 'clamp(1.5rem, 3.2vw, 2.3rem)',
            textShadow: '0 4px 18px rgba(7, 20, 58, 0.45)',
          }}
        >
          Pemilihan Raya
        </p>

        <p className="font-heading text-base sm:text-xl font-bold text-white leading-snug mt-1 drop-shadow-sm">
          Ketua Umum dan Wakil Ketua Umum
        </p>

        <div className="mt-3.5 space-y-0.5">
          <p className="font-heading text-sm sm:text-lg font-semibold text-white/95 tracking-wide drop-shadow-sm">
            Himpunan Mahasiswa Akuntansi Bisnis Digital
          </p>
          <p className="text-xs sm:text-sm font-medium text-white/85 tracking-wider drop-shadow-sm">
            Politeknik Hasnur — Periode 2027/2028
          </p>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={onStartForm}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3 text-sm font-semibold tracking-wider uppercase text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-md shadow-xl shadow-[#0B1E52]/35 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Mulai Pendaftaran</span>
            <ArrowDown className="w-4 h-4" />
          </button>

          <a
            href="#unduh-berkas"
            onClick={(e) => {
              e.preventDefault();
              onDownloadNotice();
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold text-white bg-[#0B1E52]/40 hover:bg-[#0B1E52]/65 border border-white/35 backdrop-blur-md rounded-md transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Unduh Lampiran I s.d. V</span>
          </a>
        </div>
      </div>

      {/* LAYER 3 — DEPAN: Raised seamless architectural civic horizon visible above the fold */}
      <div
        ref={frontLayerRef}
        className="parallax-layer relative z-10 w-full -mt-6 sm:-mt-14 lg:-mt-24 -mb-10"
      >
        <HeroCivicScene />
      </div>

      {/* Seamless transition band into next section */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-b from-transparent via-[#102B6D]/60 to-[#102B6D] z-20 pointer-events-none"
      />
    </section>
  );
}

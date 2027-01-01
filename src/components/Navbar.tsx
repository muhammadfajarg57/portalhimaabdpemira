import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { InstitutionalLogoStrip } from './InstitutionalLogoStrip';

interface NavbarProps {
  onStartForm: () => void;
  onScrollToSection: (id: string) => void;
}

const NAV_LINKS = [
  { id: 'mandat', label: 'Mandat' },
  { id: 'sistem', label: 'Sistem Pemilihan' },
  { id: 'jadwal', label: 'Jadwal' },
  { id: 'tata-cara', label: 'Tata Cara' },
  { id: 'faq', label: 'FAQ' },
];

export function Navbar({ onStartForm, onScrollToSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    onScrollToSection(id);
  };

  return (
    <header
      className={[
        'no-print fixed top-0 inset-x-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-[#0B1E52]/90 backdrop-blur-md border-b border-white/12 shadow-xl shadow-black/30'
          : 'bg-gradient-to-b from-[#07143A]/75 via-[#0B1E52]/35 to-transparent',
      ].join(' ')}
    >
      {/* Top Row: All Official Logos Unified & Centered at the Very Top */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-2.5 pb-2 flex items-center justify-center relative">
        <button
          type="button"
          onClick={() => handleNav('beranda')}
          aria-label="Kembali ke beranda PEMIRA HIMA ABD"
          className="cursor-pointer transition-transform duration-200 hover:scale-[1.01] pr-10 md:pr-0"
        >
          <InstitutionalLogoStrip compact={scrolled} />
        </button>

        {/* Mobile Menu Trigger anchored cleanly on the right */}
        <button
          type="button"
          aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden absolute right-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 rounded-md border border-white/25 bg-[#0B1E52]/50 text-white hover:bg-white/15 cursor-pointer transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Bottom Row (Desktop): Sleek Centered Navigation Links */}
      <nav
        aria-label="Navigasi utama"
        className="hidden md:flex items-center justify-center gap-7 border-t border-white/10 px-6 h-10"
      >
        {NAV_LINKS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => handleNav(item.id)}
            className="text-xs font-medium tracking-wide text-white/90 hover:text-[#FB923C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {item.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onStartForm();
          }}
          className="text-xs font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] px-3.5 py-1 rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Daftar Paslon
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0B1E52]/96 backdrop-blur-lg border-t border-white/12 px-5 py-4 shadow-2xl">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="w-full text-left px-3 py-3 text-sm font-medium text-white/90 hover:bg-white/10 hover:text-[#FB923C] rounded-md transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onStartForm();
              }}
              className="mt-2 w-full inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-md transition-colors cursor-pointer"
            >
              Daftar Paslon Sekarang
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

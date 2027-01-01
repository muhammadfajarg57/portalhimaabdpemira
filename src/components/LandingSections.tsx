import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { ADMIN_CONTACTS, FAQ_ITEMS } from '../constants';
import {
  PopOutAuditSvg,
  PopOutDossierSvg,
  PopOutEvotingSvg,
} from './ElectionIllustrations';
import { TiltCard } from './TiltCard';

/* -------------------------------------------------------------------------- */
/* BAND 2: SAMBUTAN KETUA UMUM (Terbuka Penuh — Tanpa Collapse / Accordion)   */
/* -------------------------------------------------------------------------- */
export function MandatSection({ onStartForm }: { onStartForm: () => void }) {
  return (
    <section
      id="mandat"
      className="no-print relative py-20 sm:py-28 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Kolom Kiri: Apa Kata Ketum */}
          <div className="lg:col-span-7 text-left">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#FB923C] mb-3">
              Apa Kata Ketum
            </p>

            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white leading-tight">
              Pesan dari Ketum
            </h2>

            <div className="mt-5 space-y-4 text-sm sm:text-base text-[#E2E8F0] leading-[1.8]">
              <p>
                Pepatah Belanda mengatakan, &apos;Leiden is lijden,&apos; yang artinya
                memimpin adalah sebuah penderitaan. Karena terkadang kamu harus
                menahan rasa sakit di dada sendiri demi menjaga hati banyak orang.
                Pada akhirnya, ini bukan hanya sekadar jabatan, melainkan tentang
                besarnya tanggung jawab—karena di balik setiap keputusan ada harapan
                yang digantungkan dan amanah yang harus dijaga. Ini bukan lagi
                tentang siapa yang duduk di kursi tertinggi, melainkan tentang
                bagaimana cara manusia menghargai perasaan manusia.
              </p>
              <p>
                Perlu kalian ketahui bahwa di balik segala badai dan lelahnya, rumah
                ini selalu layak untuk diperjuangkan. Maka, cintailah pilihanmu,
                cintailah HIMA ini dengan sepenuh hati. Sebab ketika sebuah amanah
                dijalankan dengan cinta, lelah tak lagi terasa sebagai beban, dan
                setiap langkah akan selalu menemukan kekuatannya dalam keikhlasan.
              </p>
              <p>
                Mari kita sukseskan bersama pesta demokrasi ini dengan semangat
                sportivitas, integritas, dan rasa kekeluargaan yang erat.
              </p>
            </div>

            <div className="mt-7 pt-5 border-t border-white/15">
              <button
                type="button"
                onClick={onStartForm}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Daftar Paslon</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Kolom Kanan: Kartu 3D Glassmorphism Foto Ketua Umum */}
          <div className="lg:col-span-5 flex justify-center">
            <TiltCard maxTilt={7} className="w-full max-w-[380px] rounded-2xl">
              <div className="glass-card-active rounded-2xl overflow-hidden shadow-2xl shadow-black/40">
                <div className="aspect-[4/5] w-full relative overflow-hidden bg-[#D8DCE1]">
                  <img
                    src="/assets/aistudio/image_66ca1bcf.png"
                    alt={`Foto Resmi ${ADMIN_CONTACTS.ketuaName}, Ketua Umum Himpunan Mahasiswa Akuntansi Bisnis Digital Periode 2026/2027`}
                    className="w-full h-full object-cover object-[50%_65%] scale-[1.12] origin-[50%_65%]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B1E52]/65 via-[#0B1E52]/15 to-transparent"
                  />
                </div>
                <div className="px-6 py-4 border-t border-white/15 bg-[#0B1E52]/65">
                  <p className="font-heading text-base font-bold text-white">
                    {ADMIN_CONTACTS.ketuaName}
                  </p>
                  <p className="text-xs text-[#CBD5E1] mt-0.5 leading-snug">
                    Ketua Umum Himpunan Mahasiswa Akuntansi Bisnis Digital Periode 2026/2027
                  </p>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* BAND 3: 3-CARD POP-OUT CAROUSEL (Matches ORIGIN 01 / 02 / 03 Showcase)     */
/* -------------------------------------------------------------------------- */
interface PillarItem {
  id: string;
  num: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  highlights: string[];
  svg: () => React.ReactElement;
}

const SYSTEM_PILLARS: PillarItem[] = [
  {
    id: 'hybrid',
    num: '01',
    title: 'Pendaftaran Online & Berkas Fisik',
    shortDesc:
      'Cukup diisi oleh Calon Ketua Umum (Angkatan 2025) bersama pasangan Wakil (Angkatan 2026) melalui website ini, lalu menyerahkan berkas cetak aslinya ke panitia.',
    fullDesc:
      'Skema hibrida dirancang untuk memastikan kerapian arsip digital sekaligus keabsahan dokumen hukum bermaterai Rp10.000 di sekretariat panitia.',
    highlights: [
      'Cukup diisi oleh Calon Ketua Umum (Angkatan 2025)',
      'Unggah 9 berkas wajib (6 PDF Lampiran I s.d. V & Visi-Misi + 3 foto digital) & 2 opsional',
      'Penyerahan berkas fisik asli (kertas Legal) & checklist Lampiran VI kepada Azkannisa Putri Ahmadina atau Siti Najuwa',
    ],
    svg: PopOutDossierSvg,
  },
  {
    id: 'evoting',
    num: '02',
    title: 'E-Voting On-Site',
    shortDesc:
      'Pemungutan suara dilakukan secara on-site di Kampus 2 Politeknik Hasnur melalui 2 unit perangkat yang tersinkronisasi real-time.',
    fullDesc:
      'Untuk menjaga asas langsung, umum, bebas, dan rahasia (LUBER), setiap mahasiswa memberikan suara langsung di Kampus 2 Politeknik Hasnur menggunakan perangkat resmi yang diawasi panitia.',
    highlights: [
      'Simulasi sistem E-Voting dilaksanakan 20 Januari 2027 oleh Tim IT (Muhammad Fajar & Robbi Fatqu Rahman)',
      'Pemungutan suara serentak pada 26 Januari 2027 (08.00–14.00 WITA) di Kampus 2 Politeknik Hasnur',
      'Rekapitulasi suara transparan disaksikan langsung oleh perwakilan paslon',
    ],
    svg: PopOutEvotingSvg,
  },
  {
    id: 'pengawasan',
    num: '03',
    title: 'Pengawasan & Audit',
    shortDesc:
      'Seluruh tahapan diawasi langsung oleh Pembina serta Dewan Pengawas Dosen bersama 4 saksi resmi.',
    fullDesc:
      'Independensi panitia diperkuat oleh pengawasan akademik program studi agar setiap pasangan calon memperoleh hak, porsi debat, dan ruang kampanye yang setara.',
    highlights: [
      'Pembina: Muhammad Rizalun Nashoha, S.E., M.E.',
      'Dewan Pengawas Dosen: Dhiyaa Meuthia Faiqah Erba, M.E. & Malem Pagi Sembiring, S.E., M.Ak.',
      'Berita acara penetapan dan hasil akhir dapat diaudit bersama 4 saksi resmi',
    ],
    svg: PopOutAuditSvg,
  },
];

export function SistemPemiluSection() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [selectedPillar, setSelectedPillar] = useState<PillarItem | null>(null);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? SYSTEM_PILLARS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === SYSTEM_PILLARS.length - 1 ? 0 : prev + 1));
  };

  // On desktop rotate visual order so activeIndex sits cleanly in the center spotlight
  const orderedDesktopPillars = [
    SYSTEM_PILLARS[(activeIndex + 2) % 3],
    SYSTEM_PILLARS[activeIndex],
    SYSTEM_PILLARS[(activeIndex + 1) % 3],
  ];

  return (
    <section
      id="sistem"
      className="no-print relative py-16 sm:py-24 scroll-mt-16 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Desktop 3-column protruding pop-out showcase */}
        <div className="reveal-section hidden md:grid md:grid-cols-3 gap-7 lg:gap-8 items-stretch pt-20 pb-8">
          {orderedDesktopPillars.map((pillar, visualPos) => {
            const isCenter = visualPos === 1;
            const Ornament = pillar.svg;
            return (
              <TiltCard
                key={pillar.id}
                maxTilt={7}
                overflowVisible
                className={`transition-all duration-500 ${
                  isCenter ? 'z-20 -mt-5 scale-[1.03]' : 'z-10 opacity-90 hover:opacity-100'
                }`}
              >
                <div
                  className={[
                    'relative h-full rounded-2xl px-7 pt-28 pb-8 flex flex-col justify-between overflow-visible preserve-3d transition-all duration-500',
                    isCenter ? 'glass-card-active' : 'glass-card-royal',
                  ].join(' ')}
                >
                  {/* Pop-Out 3D Isometric Formal Ornament protruding above top-left edge */}
                  <div
                    className={[
                      'absolute -top-20 -left-3 sm:left-2 pop-out-3d pointer-events-none',
                      isCenter ? 'animate-float' : 'animate-float-delay',
                    ].join(' ')}
                  >
                    <Ornament />
                  </div>

                  {/* Crisp Top-Right Editorial Index (01 / 02 / 03) */}
                  <span
                    className={[
                      'absolute top-6 right-6 font-heading text-sm font-bold tabular-nums tracking-wider',
                      isCenter ? 'text-[#FB923C]' : 'text-white/70',
                    ].join(' ')}
                  >
                    {pillar.num}
                  </span>

                  <div className="mt-4">
                    <h3 className="font-heading text-xl lg:text-2xl font-bold text-white leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#CBD5E1] leading-[1.7]">
                      {pillar.shortDesc}
                    </p>
                  </div>

                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => setSelectedPillar(pillar)}
                      className={[
                        'inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-sm transition-all duration-200 cursor-pointer whitespace-nowrap',
                        isCenter
                          ? 'border border-white/60 text-white hover:bg-[#EA580C] hover:border-[#EA580C]'
                          : 'border border-white/30 text-white/90 hover:border-white hover:bg-white/10',
                      ].join(' ')}
                    >
                      <span>Selengkapnya</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>

        {/* Mobile Carousel Slider */}
        <div className="md:hidden pt-16 pb-4">
          <div className="overflow-x-clip pt-12 pb-2">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {SYSTEM_PILLARS.map((pillar) => {
                const Ornament = pillar.svg;
                return (
                  <div key={pillar.id} className="w-full shrink-0 px-2">
                    <div className="relative rounded-2xl glass-card-active px-6 pt-28 pb-7 overflow-visible flex flex-col justify-between min-h-[340px]">
                      <div className="absolute -top-20 left-2 pop-out-3d pointer-events-none">
                        <Ornament />
                      </div>
                      <span className="absolute top-6 right-6 font-heading text-sm font-bold text-[#FB923C] tabular-nums">
                        {pillar.num}
                      </span>
                      <div>
                        <h3 className="font-heading text-xl font-bold text-white">
                          {pillar.title}
                        </h3>
                        <p className="mt-2.5 text-sm text-[#CBD5E1] leading-[1.65]">
                          {pillar.shortDesc}
                        </p>
                      </div>
                      <div className="mt-6">
                        <button
                          type="button"
                          onClick={() => setSelectedPillar(pillar)}
                          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white border border-white/55 hover:bg-[#EA580C] hover:border-[#EA580C] rounded-sm transition-colors cursor-pointer"
                        >
                          <span>Selengkapnya</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Signature Slider Controls Row (Previous / Progress Indicator / Next — matching ORIGIN video) */}
        <div className="mt-6 sm:mt-8 flex items-center justify-between gap-4 max-w-4xl mx-auto">
          <button
            type="button"
            onClick={handlePrev}
            className="inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-sm shadow-lg shadow-black/25 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Sebelumnya</span>
          </button>

          <div
            className="hidden sm:flex items-center gap-2 flex-1 max-w-[200px]"
            role="tablist"
            aria-label="Navigasi pilar sistem pemilihan"
          >
            {SYSTEM_PILLARS.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Tampilkan ${item.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={[
                    'h-[3px] flex-1 rounded-full transition-all duration-300 cursor-pointer',
                    active ? 'bg-white' : 'bg-white/25 hover:bg-white/45',
                  ].join(' ')}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-sm shadow-lg shadow-black/25 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
          >
            <span>Berikutnya</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Inline Detail Modal */}
      {selectedPillar && (
        <div
          className="fixed inset-0 z-50 bg-[#061233]/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedPillar(null);
          }}
        >
          <div className="glass-card-active rounded-2xl max-w-lg w-full p-6 sm:p-8 text-white shadow-2xl">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/15">
              <div>
                <p className="text-xs font-bold text-[#FB923C] tabular-nums tracking-wider">
                  Pilar {selectedPillar.num}
                </p>
                <h3 className="font-heading text-2xl font-bold mt-1">
                  {selectedPillar.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Tutup rincian"
                onClick={() => setSelectedPillar(null)}
                className="p-2 rounded-md text-white/75 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="mt-4 text-sm text-[#E2E8F0] leading-relaxed">
              {selectedPillar.fullDesc}
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-[#CBD5E1]">
              {selectedPillar.highlights.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#FB923C] shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedPillar(null)}
                className="px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-md cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* BAND 5: TATA CARA PENDAFTARAN (Formal Procedure + 3D Verification Docket)  */
/* -------------------------------------------------------------------------- */
const TATA_CARA_STEPS = [
  {
    num: '01',
    title: 'Unduh & cetak Lampiran I s.d. V (kertas Legal)',
    desc: 'Template resmi tersedia dalam format PDF siap cetak ukuran Legal; isi rapi dengan pulpen tinta hitam tanpa perlu diketik ulang.',
  },
  {
    num: '02',
    title: 'Bubuhkan materai fisik Rp10.000 & tanda tangan',
    desc: 'WAJIB menggunakan materai fisik/tempel Rp10.000 (TIDAK diperbolehkan e-materai) beserta tanda tangan basah kedua pasangan calon.',
  },
  {
    num: '03',
    title: 'Isi formulir online & unggah berkas digital',
    desc: 'Cukup diisi oleh Calon Ketua Umum saja (9 berkas wajib + 2 opsional). Pasfoto cukup diunggah secara digital, tidak perlu dicetak fisik.',
  },
  {
    num: '04',
    title: 'Serahkan berkas fisik & Lampiran VI ke Panitia KPU',
    desc: 'Serahkan berkas asli fisik (Lampiran I s.d. V & Naskah Visi-Misi maks. 2 lembar Legal) beserta lembar checklist Lampiran VI kepada Azkannisa Putri Ahmadina atau Siti Najuwa.',
  },
];

export function TataCaraSection({ onStartForm }: { onStartForm: () => void }) {
  return (
    <section
      id="tata-cara"
      className="no-print relative py-20 sm:py-24 scroll-mt-16 border-t border-white/10"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="reveal-section grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FB923C] mb-3">
              Prosedur Resmi
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white leading-tight">
              Tata Cara Pendaftaran Paslon
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-xl">
              Pastikan seluruh tahapan administratif diselesaikan secara berurutan
              agar berkas pasangan calon langsung dinyatakan memenuhi syarat.
            </p>

            <ol className="mt-8 divide-y divide-white/12">
              {TATA_CARA_STEPS.map((item) => (
                <li key={item.num} className="py-4 flex items-start gap-5">
                  <span className="font-heading text-sm font-bold text-[#FB923C] tabular-nums pt-0.5 shrink-0">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#CBD5E1] leading-relaxed mt-1">
                      {item.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8">
              <button
                type="button"
                onClick={onStartForm}
                className="inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-md transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Buka Formulir Pendaftaran</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right column: Executive 3D-Tilt Digital Verification Docket (replaces kiddie phone mockup) */}
          <div className="lg:col-span-5 flex justify-center">
            <TiltCard maxTilt={8} className="w-full max-w-[400px] rounded-2xl">
              <div className="glass-card-active rounded-2xl p-6 sm:p-7 text-white relative overflow-hidden">
                <div className="flex items-center justify-between pb-4 border-b border-white/15">
                  <div className="flex items-center gap-2.5">
                    <FileCheck2 className="w-5 h-5 text-[#FB923C]" />
                    <span className="font-heading text-xs font-bold tracking-widest uppercase text-white/90">
                      Lembar Verifikasi
                    </span>
                  </div>
                  <span className="text-xs font-medium text-[#93C5FD] tabular-nums">
                    2027/2028
                  </span>
                </div>

                <div className="py-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-white/10 border border-[#FB923C]/50 flex items-center justify-center mx-auto mb-3.5">
                    <CheckCircle2 className="w-6 h-6 text-[#FB923C]" />
                  </div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#93C5FD]">
                    Format Nomor Registrasi
                  </p>
                  <p className="font-heading text-2xl font-extrabold text-white tracking-wider tabular-nums mt-1">
                    PEMIRA-2027-001
                  </p>
                  <p className="text-xs text-[#CBD5E1] mt-2 leading-relaxed">
                    Diterbitkan otomatis setelah formulir online &amp; 11 berkas
                    administrasi (9 Wajib + 2 Opsional) selesai diunggah.
                  </p>
                </div>

                <dl className="pt-4 border-t border-white/15 space-y-2.5 text-xs">
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#93C5FD]">Status Berkas Digital</dt>
                    <dd className="font-semibold text-white tabular-nums">
                      9 Wajib + 2 Opsional
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#93C5FD]">Batas Berkas Fisik</dt>
                    <dd className="font-semibold text-[#FB923C] tabular-nums">
                      7 Jan 2027 · 16.00 WITA
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#93C5FD] shrink-0">Penerima Berkas</dt>
                    <dd className="font-semibold text-white text-right">
                      Azkannisa Putri Ahmadina &amp; Siti Najuwa
                    </dd>
                  </div>
                </dl>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* BAND 7: FAQ ACCORDION (Formal Deep Navy Glass Panel)                       */
/* -------------------------------------------------------------------------- */
export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="no-print relative py-20 sm:py-24 scroll-mt-16"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="reveal-section text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FB923C] mb-2.5">
            Pertanyaan Umum
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white">
            Informasi Seputar Pemira
          </h2>
        </div>

        <div className="reveal-section glass-panel rounded-2xl px-6 sm:px-10 py-3 divide-y divide-white/12">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="font-heading text-sm sm:text-base font-semibold text-white group-hover:text-[#FB923C] transition-colors">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-[#FB923C] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm text-[#CBD5E1] leading-[1.7] pr-8">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

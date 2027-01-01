import { AlertCircle, ArrowLeft, ArrowRight, Check, Info, Send, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CandidateFormStep } from './components/CandidateFormStep';
import { CommitteeCodeModal } from './components/CommitteeCodeModal';
import { DocumentUploadStep } from './components/DocumentUploadStep';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import {
  FaqSection,
  MandatSection,
  SistemPemiluSection,
  TataCaraSection,
} from './components/LandingSections';
import { Navbar } from './components/Navbar';
import { ReceiptView } from './components/ReceiptView';
import { ReviewSubmitStep } from './components/ReviewSubmitStep';
import { ScheduleCalendarSection } from './components/ScheduleCalendarSection';
import {
  CUSTOM_SCRIPT_URL_KEY,
  DEFAULT_PRODI,
  DOCUMENT_SLOTS,
  DRAFT_STORAGE_KEY,
  EMPTY_CANDIDATE,
  LOCAL_COUNTER_KEY,
  MAX_FILE_SIZE_BYTES,
  SCRIPT_URL,
  STEP_META,
} from './constants';
import type {
  CandidateData,
  CandidateFieldKey,
  DocumentSlotDefinition,
  FormDraft,
  ReceiptData,
  UploadedFileItem,
  ValidationErrors,
} from './types';
import { fileToBase64, validateCandidate } from './utils/validation';

function loadSavedDraft(): { ketua: CandidateData; wakil: CandidateData; savedAt: string | null } {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) {
      return { ketua: { ...EMPTY_CANDIDATE }, wakil: { ...EMPTY_CANDIDATE }, savedAt: null };
    }
    const parsed = JSON.parse(raw) as Partial<FormDraft>;
    return {
      ketua: { ...EMPTY_CANDIDATE, ...(parsed.ketua ?? {}), programStudi: DEFAULT_PRODI },
      wakil: { ...EMPTY_CANDIDATE, ...(parsed.wakil ?? {}), programStudi: DEFAULT_PRODI },
      savedAt: parsed.savedAt ?? null,
    };
  } catch {
    return { ketua: { ...EMPTY_CANDIDATE }, wakil: { ...EMPTY_CANDIDATE }, savedAt: null };
  }
}

function getNextPreviewRegCode(): string {
  try {
    const last = Number(localStorage.getItem(LOCAL_COUNTER_KEY) ?? '0');
    const next = Number.isNaN(last) ? 1 : last + 1;
    localStorage.setItem(LOCAL_COUNTER_KEY, String(next));
    return `PEMIRA-2027-${String(next).padStart(3, '0')}`;
  } catch {
    return 'PEMIRA-2027-001';
  }
}

// SEMENTARA: Set ke false sebelum rilis resmi agar validasi wajib aktif kembali.
const TEMP_SKIP_VALIDATION = true;

export default function App() {
  const [initialDraft] = useState(loadSavedDraft);

  const [step, setStep] = useState<number>(1);
  const [ketua, setKetua] = useState<CandidateData>(initialDraft.ketua);
  const [wakil, setWakil] = useState<CandidateData>(initialDraft.wakil);
  const [files, setFiles] = useState<Record<string, UploadedFileItem | undefined>>({});
  const [ketuaErrors, setKetuaErrors] = useState<ValidationErrors>({});
  const [wakilErrors, setWakilErrors] = useState<ValidationErrors>({});
  const [fileErrors, setFileErrors] = useState<Record<string, string | undefined>>({});
  const [agreed, setAgreed] = useState<boolean>(false);
  const [agreeError, setAgreeError] = useState<string>('');
  const [bannerError, setBannerError] = useState<string>('');
  const [draftSavedLabel, setDraftSavedLabel] = useState<string>(
    initialDraft.savedAt ? 'Draft tersimpan otomatis' : ''
  );
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string>('');
  const [receipt, setReceipt] = useState<ReceiptData | null>(null);
  const [isCodeModalOpen, setIsCodeModalOpen] = useState<boolean>(false);
  const [showTemplateNotice, setShowTemplateNotice] = useState<boolean>(false);
  const [customScriptUrl, setCustomScriptUrl] = useState<string>(() => {
    try {
      return localStorage.getItem(CUSTOM_SCRIPT_URL_KEY) ?? '';
    } catch {
      return '';
    }
  });

  const formSectionRef = useRef<HTMLElement | null>(null);
  const hasInteractedRef = useRef(false);

  // Smooth scroll-reveal via IntersectionObserver
  useEffect(() => {
    if (receipt) return;
    const targets = document.querySelectorAll('.reveal-section');
    if (targets.length === 0) return;

    if (typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [receipt]);

  // Auto-save text fields draft to localStorage
  useEffect(() => {
    if (receipt || !hasInteractedRef.current) return;
    const timer = window.setTimeout(() => {
      try {
        const draft: FormDraft = {
          ketua,
          wakil,
          savedAt: new Date().toISOString(),
        };
        localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
        setDraftSavedLabel('Draft tersimpan otomatis');
      } catch {
        // Ignore storage error
      }
    }, 250);
    return () => window.clearTimeout(timer);
  }, [ketua, wakil, receipt]);

  const scrollToSection = (id: string) => {
    if (receipt) {
      setReceipt(null);
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToFormTop = () => {
    if (receipt) {
      setReceipt(null);
      window.setTimeout(() => {
        formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return;
    }
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSaveCustomScriptUrl = (url: string) => {
    setCustomScriptUrl(url);
    try {
      if (url) localStorage.setItem(CUSTOM_SCRIPT_URL_KEY, url);
      else localStorage.removeItem(CUSTOM_SCRIPT_URL_KEY);
    } catch {
      // Ignore
    }
  };

  const handleCandidateChange = (
    role: 'ketua' | 'wakil',
    field: CandidateFieldKey,
    value: string
  ) => {
    hasInteractedRef.current = true;
    setBannerError('');
    if (role === 'ketua') {
      setKetua((prev) => ({ ...prev, [field]: value }));
      if (ketuaErrors[field]) {
        setKetuaErrors((prev) => {
          const next = { ...prev };
          delete next[field];
          return next;
        });
      }
    } else {
      setWakil((prev) => ({ ...prev, [field]: value }));
      if (wakilErrors[field]) {
        setWakilErrors((prev) => {
          const next = { ...prev };
          delete next[field];
          return next;
        });
      }
    }
  };

  const handleSelectFile = (slot: DocumentSlotDefinition, file: File) => {
    setBannerError('');
    const extension = file.name.includes('.')
      ? file.name.split('.').pop()?.toLowerCase() ?? ''
      : '';
    const allowedExts = slot.acceptAttribute
      .split(',')
      .map((ext) => ext.replace('.', '').trim().toLowerCase());

    const isMimeValid = file.type ? slot.acceptMime.includes(file.type) : false;
    const isExtValid = allowedExts.includes(extension);

    if (!isMimeValid && !isExtValid) {
      setFileErrors((prev) => ({
        ...prev,
        [slot.id]: `Format tidak sesuai. Gunakan file ${slot.acceptExtLabel}.`,
      }));
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setFileErrors((prev) => ({
        ...prev,
        [slot.id]: 'Ukuran file melebihi batas maksimal 5 MB.',
      }));
      return;
    }

    setFiles((prev) => ({
      ...prev,
      [slot.id]: {
        slotId: slot.id,
        file,
        name: file.name,
        size: file.size,
        type: file.type || 'application/octet-stream',
      },
    }));
    setFileErrors((prev) => {
      const next = { ...prev };
      delete next[slot.id];
      return next;
    });
  };

  const handleRemoveFile = (slotId: string) => {
    setFiles((prev) => {
      const next = { ...prev };
      delete next[slotId];
      return next;
    });
  };

  const validateCurrentStep = (targetStep: number): boolean => {
    if (targetStep === 1) {
      const errs = validateCandidate(ketua);
      setKetuaErrors(errs);
      if (Object.keys(errs).length > 0) {
        setBannerError('Mohon lengkapi seluruh kolom wajib Data Calon Ketua Umum dengan benar.');
        return false;
      }
      return true;
    }

    if (targetStep === 2) {
      const errs = validateCandidate(wakil);
      setWakilErrors(errs);
      if (Object.keys(errs).length > 0) {
        setBannerError('Mohon lengkapi seluruh kolom wajib Data Calon Wakil Ketua Umum dengan benar.');
        return false;
      }
      return true;
    }

    if (targetStep === 3) {
      const missingErrors: Record<string, string> = {};
      for (const slot of DOCUMENT_SLOTS) {
        if (slot.required && !files[slot.id]) {
          missingErrors[slot.id] = 'Berkas wajib ini belum diunggah.';
        }
      }
      setFileErrors((prev) => ({ ...prev, ...missingErrors }));
      if (Object.keys(missingErrors).length > 0) {
        setBannerError('Mohon unggah seluruh 9 berkas wajib sebelum melanjutkan ke tahap review.');
        return false;
      }
      return true;
    }

    return true;
  };

  const handleNextStep = () => {
    setBannerError('');
    if (!TEMP_SKIP_VALIDATION && !validateCurrentStep(step)) {
      scrollToFormTop();
      return;
    }
    setStep((prev) => Math.min(4, prev + 1));
    scrollToFormTop();
  };

  const handlePrevStep = () => {
    setBannerError('');
    setSubmitError('');
    setStep((prev) => Math.max(1, prev - 1));
    scrollToFormTop();
  };

  const handleJumpToStep = (target: number) => {
    if (isSubmitting) return;
    setBannerError('');
    setSubmitError('');
    setStep(target);
    scrollToFormTop();
  };

  const handleSubmit = async () => {
    setBannerError('');
    setSubmitError('');

    // Validasi wajib saat Submit: hanya blokir jika field teks atau 9 berkas wajib belum diisi
    // (kolom opsional ktm dan sertifikat boleh kosong).
    const requiredTextChecks: Array<{ value: string; label: string; step: number; field: CandidateFieldKey; role: 'ketua' | 'wakil' }> = [
      { value: ketua.namaLengkap, label: 'Nama Lengkap Calon Ketua Umum', step: 1, field: 'namaLengkap', role: 'ketua' },
      { value: ketua.nim, label: 'NIM Calon Ketua Umum', step: 1, field: 'nim', role: 'ketua' },
      { value: ketua.noWhatsApp, label: 'No. WhatsApp / HP Aktif Calon Ketua Umum', step: 1, field: 'noWhatsApp', role: 'ketua' },
      { value: wakil.namaLengkap, label: 'Nama Lengkap Calon Wakil Ketua Umum', step: 2, field: 'namaLengkap', role: 'wakil' },
      { value: wakil.nim, label: 'NIM Calon Wakil Ketua Umum', step: 2, field: 'nim', role: 'wakil' },
    ];

    const missingText = requiredTextChecks.filter((c) => !c.value.trim());
    if (missingText.length > 0) {
      const kErrs: ValidationErrors = {};
      const wErrs: ValidationErrors = {};
      missingText.forEach((c) => {
        if (c.role === 'ketua') kErrs[c.field] = `${c.label} wajib diisi.`;
        else wErrs[c.field] = `${c.label} wajib diisi.`;
      });
      if (Object.keys(kErrs).length > 0) setKetuaErrors((prev) => ({ ...prev, ...kErrs }));
      if (Object.keys(wErrs).length > 0) setWakilErrors((prev) => ({ ...prev, ...wErrs }));
      setSubmitError(
        `Mohon lengkapi data wajib berikut sebelum mengirim: ${missingText.map((m) => m.label).join(', ')}.`
      );
      return;
    }

    const requiredSlotIds = [
      'lampiran_1',
      'lampiran_2',
      'lampiran_3',
      'lampiran_4',
      'lampiran_5',
      'visi_misi',
      'pasfoto_ketua',
      'pasfoto_wakil',
      'foto_berpasangan',
    ];
    const missingFiles: Record<string, string> = {};
    for (const slotId of requiredSlotIds) {
      if (!files[slotId]) {
        missingFiles[slotId] = 'Berkas wajib ini belum diunggah.';
      }
    }
    if (Object.keys(missingFiles).length > 0) {
      setFileErrors((prev) => ({ ...prev, ...missingFiles }));
      setBannerError(
        'Mohon unggah seluruh 9 berkas wajib (Lampiran I s.d. V, Naskah Visi-Misi, Pasfoto Ketua, Pasfoto Wakil, dan Foto Berpasangan) sebelum mengirim.'
      );
      setStep(3);
      scrollToFormTop();
      return;
    }

    if (!agreed && !TEMP_SKIP_VALIDATION) {
      setAgreeError('Silakan centang pernyataan kebenaran data terlebih dahulu.');
      return;
    }

    setIsSubmitting(true);

    try {
      const encodeSlot = async (
        slotId: string
      ): Promise<{ fileName: string; mimeType: string; data: string } | null> => {
        const item = files[slotId];
        if (!item) return null;
        const base64String = await fileToBase64(item.file);
        return {
          fileName: item.file.name,
          mimeType: item.file.type || item.type || 'application/octet-stream',
          data: base64String,
        };
      };

      const [
        lampiran1,
        lampiran2,
        lampiran3,
        lampiran4,
        lampiran5,
        visiMisi,
        fotoKetua,
        fotoWakil,
        fotoBerdua,
        ktm,
        sertifikat,
      ] = await Promise.all([
        encodeSlot('lampiran_1'),
        encodeSlot('lampiran_2'),
        encodeSlot('lampiran_3'),
        encodeSlot('lampiran_4'),
        encodeSlot('lampiran_5'),
        encodeSlot('visi_misi'),
        encodeSlot('pasfoto_ketua'),
        encodeSlot('pasfoto_wakil'),
        encodeSlot('foto_berpasangan'),
        encodeSlot('ktm_aktif'),
        encodeSlot('sertifikat_org'),
      ]);

      const payload = {
        namaKetua: ketua.namaLengkap.trim(),
        nimKetua: ketua.nim.trim(),
        namaWakil: wakil.namaLengkap.trim(),
        nimWakil: wakil.nim.trim(),
        noWa: ketua.noWhatsApp.trim(),
        lampiran1,
        lampiran2,
        lampiran3,
        lampiran4,
        lampiran5,
        visiMisi,
        fotoKetua,
        fotoWakil,
        fotoBerdua,
        ktm,
        sertifikat,
      };

      const totalFilesUploaded = DOCUMENT_SLOTS.filter((slot) => Boolean(files[slot.id])).length;

      const defaultEndpoint: string = SCRIPT_URL;
      const activeEndpoint =
        customScriptUrl.trim() ||
        (defaultEndpoint && !defaultEndpoint.startsWith('GANTI_DENGAN_') ? defaultEndpoint : '');

      const submittedAtIso = new Date().toISOString();

      if (activeEndpoint) {
        // Tanpa header Content-Type application/json (default text/plain) agar bebas CORS di Google Apps Script
        const response = await fetch(activeEndpoint, {
          method: 'POST',
          body: JSON.stringify(payload),
        });

        const rawText = await response.text();
        let result: {
          status?: string;
          success?: boolean;
          result?: string;
          regCode?: string;
          kodeRegistrasi?: string;
          folderUrl?: string;
          driveUrl?: string;
          folderLink?: string;
          url?: string;
          submittedAt?: string;
          message?: string;
          error?: string;
        } = {};

        try {
          result = rawText ? (JSON.parse(rawText) as typeof result) : {};
        } catch {
          if (!response.ok) {
            throw new Error(`HTTP ${response.status}: Respons server tidak dapat dibaca sebagai JSON.`);
          }
          throw new Error('Respons server Google Apps Script bukan JSON valid.');
        }

        const isFailed =
          !response.ok ||
          result.status === 'error' ||
          result.success === false ||
          result.result === 'error' ||
          Boolean(result.error);

        if (isFailed) {
          throw new Error(
            result.message || result.error || 'Server Google Apps Script mengembalikan status gagal.'
          );
        }

        const driveFolderUrl =
          result.folderUrl || result.driveUrl || result.folderLink || result.url || undefined;

        try { localStorage.removeItem(DRAFT_STORAGE_KEY); } catch {}
        setReceipt({
          regCode: result.regCode || result.kodeRegistrasi || getNextPreviewRegCode(),
          submittedAt: result.submittedAt || submittedAtIso,
          ketuaNama: ketua.namaLengkap,
          ketuaNim: ketua.nim,
          ketuaIpk: ketua.ipkTerakhir,
          wakilNama: wakil.namaLengkap,
          wakilNim: wakil.nim,
          wakilIpk: wakil.ipkTerakhir,
          totalFiles: totalFilesUploaded,
          folderUrl: driveFolderUrl,
          mode: 'live',
        });
      } else {
        await new Promise((resolve) => window.setTimeout(resolve, 900));
        try { localStorage.removeItem(DRAFT_STORAGE_KEY); } catch {}
        setReceipt({
          regCode: getNextPreviewRegCode(),
          submittedAt: submittedAtIso,
          ketuaNama: ketua.namaLengkap,
          ketuaNim: ketua.nim,
          ketuaIpk: ketua.ipkTerakhir,
          wakilNama: wakil.namaLengkap,
          wakilNim: wakil.nim,
          wakilIpk: wakil.ipkTerakhir,
          totalFiles: totalFilesUploaded,
          mode: 'preview',
        });
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Terjadi gangguan jaringan.';
      setSubmitError(`${msg} Pastikan URL Web App Google Apps Script sudah benar dan disetel ke "Anyone".`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAll = () => {
    setReceipt(null);
    setStep(1);
    setKetua({ ...EMPTY_CANDIDATE });
    setWakil({ ...EMPTY_CANDIDATE });
    setFiles({});
    setAgreed(false);
    setAgreeError('');
    setKetuaErrors({});
    setWakilErrors({});
    setFileErrors({});
    setBannerError('');
    setSubmitError('');
    setDraftSavedLabel('');
    hasInteractedRef.current = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const progressPercent = (step / 4) * 100;
  const activeStepMeta = STEP_META[step - 1];

  return (
    <div className="min-h-screen flex flex-col bg-[#0B1E52] text-white">
      <Navbar
        onStartForm={scrollToFormTop}
        onScrollToSection={scrollToSection}
      />

      {receipt ? (
        <main className="flex-1 bg-royal-atmosphere">
          <ReceiptView receipt={receipt} onReset={handleResetAll} />
        </main>
      ) : (
        <main className="flex-1">
          {/* BAND 1: Dramatic Sunlit-to-Royal-Navy Parallax Hero */}
          <HeroSection
            onStartForm={scrollToFormTop}
            onDownloadNotice={() => setShowTemplateNotice(true)}
          />

          {/* Seamless Atmospheric Deep Royal Blue Canvas covering Bands 2–7 */}
          <div className="bg-royal-atmosphere relative">
            {/* BAND 2: Mandat & Sambutan ("Our Origin") */}
            <MandatSection onStartForm={scrollToFormTop} />

            {/* BAND 3: 3D Pop-Out Carousel Showcase (01 / 02 / 03) */}
            <SistemPemiluSection />

            {/* BAND 4: Jadwal Spotlight + Classical Columns + Calendar */}
            <ScheduleCalendarSection />

            {/* BAND 5: Tata Cara Pendaftaran + Verification Docket */}
            <TataCaraSection onStartForm={scrollToFormTop} />

            {/* BAND 6: Formulir Pendaftaran Multi-Step (Crisp Institutional White Sheet) */}
            <section
              id="formulir"
              ref={formSectionRef}
              className="relative py-16 sm:py-24 scroll-mt-20 border-t border-white/10"
            >
              <div className="max-w-5xl mx-auto px-5 sm:px-8">
                <div className="reveal-section text-center max-w-2xl mx-auto mb-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FB923C] mb-2.5">
                    Pendaftaran Daring
                  </p>
                  <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white leading-tight">
                    Formulir Pendaftaran Paslon
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#CBD5E1]">
                    Cukup diisi oleh Calon Ketua Umum (Angkatan 2025) bersama
                    pasangan Wakil (Angkatan 2026). Draft tersimpan otomatis.
                  </p>
                </div>

                {/* Crisp White Executive Document Sheet */}
                <div className="reveal-section bg-white text-[#0F172A] border border-slate-200 rounded-2xl shadow-2xl shadow-black/40 p-6 sm:p-9 lg:p-11">
                  {/* Formal 4-Step Progress Bar */}
                  <div className="no-print mb-8">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs mb-2.5">
                      <span className="font-bold text-[#0B1E52] tabular-nums">
                        Langkah {step} dari 4 · {activeStepMeta.title} ({activeStepMeta.subtitle})
                      </span>
                      {draftSavedLabel && (
                        <span className="text-[#163A8C] font-semibold inline-flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" />
                          <span>{draftSavedLabel}</span>
                        </span>
                      )}
                    </div>

                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${progressPercent}%`,
                          background: 'linear-gradient(90deg, #0B1E52 0%, #EA580C 100%)',
                        }}
                      />
                    </div>

                    <div className="grid grid-cols-4 gap-2 sm:gap-3 mt-4">
                      {STEP_META.map((meta) => {
                        const isActive = step === meta.number;
                        const isDone = step > meta.number;
                        return (
                          <button
                            key={meta.number}
                            type="button"
                            disabled={isSubmitting || (!TEMP_SKIP_VALIDATION && meta.number > step)}
                            onClick={() => {
                              if (TEMP_SKIP_VALIDATION || meta.number < step) handleJumpToStep(meta.number);
                            }}
                            className={[
                              'rounded-lg border px-2.5 py-2.5 text-left transition-all duration-200',
                              isActive
                                ? 'border-[#EA580C] bg-[#FFF7ED]'
                                : isDone
                                  ? 'border-[#163A8C]/35 bg-[#EFF6FF] hover:bg-[#DBEAFE] cursor-pointer'
                                  : TEMP_SKIP_VALIDATION
                                    ? 'border-slate-200 bg-slate-50 hover:bg-slate-100 cursor-pointer'
                                    : 'border-slate-200 bg-slate-50 opacity-75 cursor-default',
                            ].join(' ')}
                          >
                            <div className="flex items-center gap-2">
                              <span
                                className={[
                                  'w-6 h-6 rounded-md text-xs font-bold flex items-center justify-center shrink-0 tabular-nums',
                                  isActive
                                    ? 'bg-[#EA580C] text-white'
                                    : isDone
                                      ? 'bg-[#0B1E52] text-white'
                                      : 'bg-slate-200 text-slate-600',
                                ].join(' ')}
                              >
                                {isDone ? <Check className="w-3.5 h-3.5" /> : meta.number}
                              </span>
                              <span
                                className={[
                                  'text-xs font-bold truncate hidden sm:inline',
                                  isActive ? 'text-[#EA580C]' : 'text-[#0F172A]',
                                ].join(' ')}
                              >
                                {meta.title}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-500 mt-1 hidden md:block truncate">
                              {meta.subtitle}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {bannerError && (
                    <div
                      className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 flex items-start gap-2.5 text-sm font-medium text-red-700"
                      role="alert"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{bannerError}</span>
                    </div>
                  )}

                  {step === 1 && (
                    <CandidateFormStep
                      roleLabel="Data Calon Ketua Umum"
                      cohortLabel="Langkah 1 · Angkatan 2025"
                      description="Lengkapi seluruh 13 data pribadi Calon Ketua Umum sesuai dokumen akademik."
                      prefixId="ketua"
                      data={ketua}
                      errors={ketuaErrors}
                      onChange={(field, value) => handleCandidateChange('ketua', field, value)}
                    />
                  )}

                  {step === 2 && (
                    <CandidateFormStep
                      roleLabel="Data Calon Wakil Ketua Umum"
                      cohortLabel="Langkah 2 · Angkatan 2026"
                      description="Lengkapi seluruh 13 data pribadi Calon Wakil Ketua Umum."
                      prefixId="wakil"
                      data={wakil}
                      errors={wakilErrors}
                      onChange={(field, value) => handleCandidateChange('wakil', field, value)}
                    />
                  )}

                  {step === 3 && (
                    <DocumentUploadStep
                      files={files}
                      errors={fileErrors}
                      onSelectFile={handleSelectFile}
                      onRemoveFile={handleRemoveFile}
                    />
                  )}

                  {step === 4 && (
                    <ReviewSubmitStep
                      ketua={ketua}
                      wakil={wakil}
                      files={files}
                      agreed={agreed}
                      agreeError={agreeError}
                      isSubmitting={isSubmitting}
                      submitError={submitError}
                      onToggleAgreed={(checked) => {
                        setAgreed(checked);
                        setAgreeError('');
                      }}
                      onJumpToStep={handleJumpToStep}
                    />
                  )}

                  <div className="no-print mt-8 pt-6 border-t border-slate-200 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      {step > 1 && (
                        <button
                          type="button"
                          disabled={isSubmitting}
                          onClick={handlePrevStep}
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#0F172A] bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-md transition-colors cursor-pointer disabled:opacity-50"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          <span>Sebelumnya</span>
                        </button>
                      )}
                    </div>

                    {step < 4 ? (
                      <button
                        type="button"
                        onClick={handleNextStep}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold text-white bg-[#0B1E52] hover:bg-[#14368A] rounded-md shadow-md transition-colors cursor-pointer"
                      >
                        <span>Lanjut ke {STEP_META[step].title}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={isSubmitting}
                        onClick={handleSubmit}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-md shadow-md transition-colors cursor-pointer disabled:opacity-70"
                      >
                        <Send className="w-4 h-4" />
                        <span>{isSubmitting ? 'Mengirim...' : 'Kirim Pendaftaran'}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* BAND 7: FAQ Glass Accordion */}
            <FaqSection />
          </div>
        </main>
      )}

      <Footer onOpenCodeModal={() => setIsCodeModalOpen(true)} />

      {/* Template placeholder notice dialog */}
      {showTemplateNotice && (
        <div
          className="no-print fixed inset-0 z-50 bg-[#061233]/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowTemplateNotice(false);
          }}
        >
          <div className="bg-white border border-slate-200 rounded-xl shadow-2xl max-w-md w-full p-6 text-[#0F172A]">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-md bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center shrink-0">
                  <Info className="w-5 h-5 text-[#EA580C]" />
                </div>
                <h3 className="font-heading text-base font-bold text-[#0B1E52]">
                  Unduh Berkas Siap Print (PDF)
                </h3>
              </div>
              <button
                type="button"
                aria-label="Tutup"
                onClick={() => setShowTemplateNotice(false)}
                className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              Tautan ini masih berupa placeholder panitia. Sebelum portal
              dipublikasikan, ganti tautan tombol dengan link Google Drive
              berisi berkas template Lampiran I s.d. V siap cetak (kertas Legal).
            </p>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setShowTemplateNotice(false)}
                className="px-6 py-2.5 text-sm font-semibold text-white bg-[#0B1E52] hover:bg-[#14368A] rounded-md cursor-pointer"
              >
                Mengerti
              </button>
            </div>
          </div>
        </div>
      )}

      <CommitteeCodeModal
        isOpen={isCodeModalOpen}
        customScriptUrl={customScriptUrl}
        onSaveScriptUrl={handleSaveCustomScriptUrl}
        onClose={() => setIsCodeModalOpen(false)}
      />
    </div>
  );
}

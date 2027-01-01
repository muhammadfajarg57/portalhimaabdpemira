import { AlertCircle, CheckCircle2, FileText, Loader2 } from 'lucide-react';
import { DOCUMENT_SLOTS } from '../constants';
import type { CandidateData, UploadedFileItem } from '../types';
import { formatFileSize, formatIpkDisplay } from '../utils/validation';

interface ReviewSubmitStepProps {
  ketua: CandidateData;
  wakil: CandidateData;
  files: Record<string, UploadedFileItem | undefined>;
  agreed: boolean;
  agreeError: string;
  isSubmitting: boolean;
  submitError: string;
  onToggleAgreed: (checked: boolean) => void;
  onJumpToStep: (step: number) => void;
}

export function ReviewSubmitStep({
  ketua,
  wakil,
  files,
  agreed,
  agreeError,
  isSubmitting,
  submitError,
  onToggleAgreed,
  onJumpToStep,
}: ReviewSubmitStepProps) {
  const uploadedTotal = DOCUMENT_SLOTS.filter((slot) => Boolean(files[slot.id])).length;

  return (
    <div>
      <div className="pb-5 mb-6 border-b border-slate-200">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#163A8C]">
          Langkah 4 · Konfirmasi Akhir
        </p>
        <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0B1E52] mt-1">
          Review, Pernyataan &amp; Kirim
        </h3>
        <p className="text-sm text-slate-600 mt-1">
          Periksa kembali ringkasan identitas dan kelengkapan 11 berkas sebelum
          mengirim pendaftaran.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
          <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-200">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#EA580C]">
                Calon Ketua Umum
              </p>
              <h4 className="font-heading text-base font-bold text-[#0B1E52]">
                {ketua.namaLengkap || '-'}
              </h4>
            </div>
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => onJumpToStep(1)}
              className="px-3 py-1 rounded-md bg-white border border-slate-300 text-xs font-semibold text-[#0B1E52] hover:border-[#0B1E52] cursor-pointer disabled:opacity-50"
            >
              Ubah
            </button>
          </div>
          <dl className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs">
            <div>
              <dt className="text-slate-500">NIM</dt>
              <dd className="font-bold text-[#0F172A] tabular-nums mt-0.5">{ketua.nim || '-'}</dd>
            </div>
            <div>
              <dt className="text-slate-500">IPK Terakhir</dt>
              <dd className="font-bold text-[#0B1E52] tabular-nums mt-0.5">
                {formatIpkDisplay(ketua.ipkTerakhir)}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Semester / Kelas</dt>
              <dd className="font-semibold text-[#0F172A] mt-0.5">{ketua.semesterKelas || '-'}</dd>
            </div>
            <div>
              <dt className="text-slate-500">No. WhatsApp</dt>
              <dd className="font-semibold text-[#0F172A] tabular-nums mt-0.5">{ketua.noWhatsApp || '-'}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
          <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-200">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#EA580C]">
                Calon Wakil Ketua Umum
              </p>
              <h4 className="font-heading text-base font-bold text-[#0B1E52]">
                {wakil.namaLengkap || '-'}
              </h4>
            </div>
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => onJumpToStep(2)}
              className="px-3 py-1 rounded-md bg-white border border-slate-300 text-xs font-semibold text-[#0B1E52] hover:border-[#0B1E52] cursor-pointer disabled:opacity-50"
            >
              Ubah
            </button>
          </div>
          <dl className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs">
            <div>
              <dt className="text-slate-500">NIM</dt>
              <dd className="font-bold text-[#0F172A] tabular-nums mt-0.5">{wakil.nim || '-'}</dd>
            </div>
            <div>
              <dt className="text-slate-500">IPK Terakhir</dt>
              <dd className="font-bold text-[#0B1E52] tabular-nums mt-0.5">
                {formatIpkDisplay(wakil.ipkTerakhir)}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Semester / Kelas</dt>
              <dd className="font-semibold text-[#0F172A] mt-0.5">{wakil.semesterKelas || '-'}</dd>
            </div>
            <div>
              <dt className="text-slate-500">No. WhatsApp</dt>
              <dd className="font-semibold text-[#0F172A] tabular-nums mt-0.5">{wakil.noWhatsApp || '-'}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden mb-6">
        <div className="px-5 py-3.5 bg-[#EFF6FF] border-b border-slate-200 flex items-center justify-between gap-3">
          <p className="text-sm font-bold text-[#0B1E52] tabular-nums">
            Status Kelengkapan 11 Berkas ({uploadedTotal}/{DOCUMENT_SLOTS.length})
          </p>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => onJumpToStep(3)}
            className="px-3 py-1 rounded-md bg-white text-xs font-semibold text-[#0B1E52] border border-slate-300 hover:border-[#0B1E52] cursor-pointer disabled:opacity-50"
          >
            Kelola Berkas
          </button>
        </div>
        <ul className="divide-y divide-slate-200">
          {DOCUMENT_SLOTS.map((slot) => {
            const uploaded = files[slot.id];
            return (
              <li
                key={slot.id}
                className="px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <FileText
                    className={`w-4 h-4 shrink-0 ${uploaded ? 'text-[#0B1E52]' : 'text-slate-400'}`}
                  />
                  <span className="text-xs sm:text-sm font-medium text-[#0F172A] truncate">
                    {slot.number}. {slot.title}
                  </span>
                </div>
                {uploaded ? (
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0B1E52] shrink-0 pl-6 sm:pl-0">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span className="max-w-[160px] truncate">{uploaded.name}</span>
                    <span className="text-slate-500 font-medium tabular-nums">
                      ({formatFileSize(uploaded.size)})
                    </span>
                  </div>
                ) : (
                  <span className="text-xs text-slate-500 shrink-0 pl-6 sm:pl-0">
                    {slot.required ? 'Belum diunggah' : 'Opsional (kosong)'}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <div
        className={[
          'rounded-xl border p-4 sm:p-5 transition-colors',
          agreeError
            ? 'border-red-400 bg-red-50/40'
            : agreed
              ? 'border-[#0B1E52] bg-[#EFF6FF]/70'
              : 'border-[#FED7AA] bg-[#FFF7ED]',
        ].join(' ')}
      >
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={agreed}
            disabled={isSubmitting}
            onChange={(e) => onToggleAgreed(e.target.checked)}
            className="mt-1 w-4 h-4 accent-[#0B1E52] shrink-0"
          />
          <span className="text-sm font-medium text-[#0F172A] leading-relaxed">
            Saya menyatakan bahwa seluruh data dan berkas adalah benar, serta
            siap menyerahkan berkas fisik asli kepada Tim Administrasi / Penerima
            Berkas (Azkannisa Putri Ahmadina atau Siti Najuwa) paling
            lambat 7 Januari 2027 pukul 16.00 WITA.
          </span>
        </label>
        {agreeError && (
          <p className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-red-600" role="alert">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{agreeError}</span>
          </p>
        )}
      </div>

      {isSubmitting && (
        <div
          className="mt-5 rounded-lg border border-[#FED7AA] bg-[#FFF7ED] px-5 py-4 flex items-center gap-3 text-sm font-semibold text-[#EA580C]"
          role="status"
          aria-live="polite"
        >
          <Loader2 className="w-5 h-5 animate-spin shrink-0" />
          <span>Sedang mengunggah berkas ke Google Drive...</span>
        </div>
      )}

      {submitError && (
        <div
          className="mt-5 rounded-lg border border-red-200 bg-red-50 px-5 py-4 flex items-start gap-2.5 text-sm text-red-700"
          role="alert"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Pengiriman belum berhasil</p>
            <p className="text-xs mt-0.5 leading-relaxed">{submitError}</p>
          </div>
        </div>
      )}
    </div>
  );
}

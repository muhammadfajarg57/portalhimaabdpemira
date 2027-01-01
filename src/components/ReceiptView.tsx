import { CheckCircle2, MessageCircle, Printer, RotateCcw } from 'lucide-react';
import { ADMIN_CONTACTS, DOCUMENT_RECEIVERS } from '../constants';
import type { ReceiptData } from '../types';
import { formatDateTimeIndonesia, formatIpkDisplay } from '../utils/validation';
import { LogoMark } from './ElectionIllustrations';

interface ReceiptViewProps {
  receipt: ReceiptData;
  onReset: () => void;
}

export function ReceiptView({ receipt, onReset }: ReceiptViewProps) {
  const buildWaHref = (receiverName: string, phone: string) => {
    const msg = encodeURIComponent(
      `Halo Kak ${receiverName}, kami pasangan calon PEMIRA Himpunan Mahasiswa Akuntansi Bisnis Digital Politeknik Hasnur 2027/2028:\n` +
        `- Kode Registrasi: ${receipt.regCode}\n` +
        `- Nama Calon Ketua Umum: ${receipt.ketuaNama} (NIM ${receipt.ketuaNim})\n` +
        `- Nama Calon Wakil Ketua Umum: ${receipt.wakilNama} (NIM ${receipt.wakilNim})\n` +
        `- Status Upload Berkas: ${receipt.totalFiles}/11 berkas digital telah diunggah\n\n` +
        `Izin mengonfirmasi jadwal penyerahan berkas fisik asli kepada Kak ${receiverName}. Terima kasih.`
    );
    return `https://wa.me/${phone}?text=${msg}`;
  };

  return (
    <section className="max-w-3xl mx-auto px-5 sm:px-8 pt-36 sm:pt-40 pb-20">
      <div className="print-only-card bg-white text-[#0F172A] border border-slate-200 rounded-2xl shadow-2xl shadow-black/35 p-6 sm:p-10">
        <div className="flex flex-col items-center text-center pb-7 border-b border-slate-200">
          <div className="hidden print:flex items-center gap-3 mb-5">
            <LogoMark className="w-10 h-10" />
            <div className="text-left">
              <p className="font-heading text-sm font-extrabold text-[#0B1E52]">
                PEMIRA Himpunan Mahasiswa Akuntansi Bisnis Digital
              </p>
              <p className="text-xs text-slate-600">
                Politeknik Hasnur · Periode 2027/2028
              </p>
            </div>
          </div>

          <div className="w-14 h-14 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center mb-4">
            <CheckCircle2 className="w-8 h-8 text-[#0B1E52]" />
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#EA580C] mb-1.5">
            Tanda Terima Resmi
          </p>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#0B1E52]">
            Pendaftaran Berhasil Diterima
          </h1>
          <p className="text-sm text-slate-600 mt-2 max-w-lg">
            Simpan atau cetak bukti pendaftaran ini untuk ditunjukkan saat
            menyerahkan berkas fisik kepada Tim Administrasi / Penerima Berkas.
          </p>
        </div>

        <div className="my-7 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#163A8C]">
              Nomor Registrasi
            </p>
            <p className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B1E52] tabular-nums mt-0.5">
              {receipt.regCode}
            </p>
          </div>
          <div className="sm:text-right">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#EA580C]">
              Status Sistem
            </p>
            <p className="text-sm font-bold text-[#0F172A] mt-0.5">
              Berhasil Diterima Sistem
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 text-sm pb-7 border-b border-slate-200">
          <div>
            <dt className="text-xs text-slate-500">Waktu Pengiriman</dt>
            <dd className="font-bold text-[#0F172A] tabular-nums mt-0.5">
              {formatDateTimeIndonesia(receipt.submittedAt)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Berkas Digital Terunggah</dt>
            <dd className="font-bold text-[#0B1E52] tabular-nums mt-0.5">
              {receipt.totalFiles} / 11 berkas persyaratan
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Calon Ketua Umum (Angkatan 2025)</dt>
            <dd className="font-bold text-[#0F172A] mt-0.5">{receipt.ketuaNama}</dd>
            <dd className="text-xs text-slate-600 tabular-nums mt-0.5">
              NIM {receipt.ketuaNim} · IPK {formatIpkDisplay(receipt.ketuaIpk)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Calon Wakil Ketua Umum (Angkatan 2026)</dt>
            <dd className="font-bold text-[#0F172A] mt-0.5">{receipt.wakilNama}</dd>
            <dd className="text-xs text-slate-600 tabular-nums mt-0.5">
              NIM {receipt.wakilNim} · IPK {formatIpkDisplay(receipt.wakilIpk)}
            </dd>
          </div>
        </dl>

        {receipt.folderUrl && (
          <div className="no-print mt-6 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                Berkas Tersimpan di Google Drive
              </p>
              <p className="text-xs text-emerald-700 mt-0.5">
                Seluruh file pendaftaran berhasil diunggah ke folder Google Drive panitia.
              </p>
            </div>
            <a
              href={receipt.folderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 py-2 rounded-md bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
            >
              Buka Folder Drive
            </a>
          </div>
        )}

        {receipt.mode === 'preview' && (
          <div className="no-print mt-6 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600 leading-relaxed">
            <span className="font-bold text-[#0F172A]">Mode Simulasi Lokal:</span>{' '}
            URL Web App Google Apps Script belum dipasang. Buka tombol{' '}
            <span className="font-bold">Kode Integrasi Panitia</span> di footer
            untuk menyalin <span className="font-bold">Code.gs</span> atau
            menghubungkan URL Web App Anda.
          </div>
        )}

        <div className="mt-6 text-xs text-slate-600 leading-relaxed">
          <p className="font-bold text-[#0B1E52] mb-1">Langkah Selanjutnya</p>
          <p>
            Serahkan berkas fisik asli kepada{' '}
            <span className="font-semibold text-[#0F172A]">
              {ADMIN_CONTACTS.receiversText}
            </span>{' '}
            paling lambat{' '}
            <span className="font-bold text-[#EA580C]">
              7 Januari 2027 pukul 16.00 WITA
            </span>
            .
          </p>
        </div>

        {/* Tombol Cetak + 3 Pilihan Konfirmasi WhatsApp Otomatis */}
        <div className="no-print mt-8 space-y-4">
          <button
            type="button"
            onClick={() => window.print()}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0B1E52] hover:bg-[#14368A] rounded-md transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak Bukti Pendaftaran</span>
          </button>

          <div className="rounded-xl border border-[#FED7AA] bg-[#FFF7ED] p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#EA580C] mb-2.5 text-center">
              Konfirmasi via WhatsApp Sekarang (HR HIMA ABD)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {DOCUMENT_RECEIVERS.map((rcv) => (
                <a
                  key={rcv.id}
                  href={buildWaHref(rcv.name, rcv.phone)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-col items-center justify-center gap-0.5 px-3 py-2.5 text-xs font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-md transition-colors text-center"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{rcv.roleLabel} – {rcv.name}</span>
                  </span>
                  <span className="text-[11px] font-medium text-white/90 tabular-nums">
                    {rcv.displayPhone}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="no-print mt-6 text-center">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0B1E52] underline underline-offset-2 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Kembali ke Halaman Utama</span>
          </button>
        </div>
      </div>
    </section>
  );
}

import { AlertCircle, CheckCircle2, FileText, Info, RefreshCw, Trash2, UploadCloud } from 'lucide-react';
import { useRef, useState } from 'react';
import { DOCUMENT_GROUPS, DOCUMENT_SLOTS, MAX_FILE_SIZE_BYTES } from '../constants';
import type { DocumentSlotDefinition, UploadedFileItem } from '../types';
import { formatFileSize } from '../utils/validation';

interface DocumentUploadStepProps {
  files: Record<string, UploadedFileItem | undefined>;
  errors: Record<string, string | undefined>;
  onSelectFile: (slot: DocumentSlotDefinition, file: File) => void;
  onRemoveFile: (slotId: string) => void;
}

export function DocumentUploadStep({
  files,
  errors,
  onSelectFile,
  onRemoveFile,
}: DocumentUploadStepProps) {
  const [draggingSlot, setDraggingSlot] = useState<string | null>(null);
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const completedCount = DOCUMENT_SLOTS.filter((slot) => Boolean(files[slot.id])).length;
  const requiredSlots = DOCUMENT_SLOTS.filter((slot) => slot.required);
  const requiredCompleted = requiredSlots.filter((slot) => Boolean(files[slot.id])).length;

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, slot: DocumentSlotDefinition) => {
    e.preventDefault();
    e.stopPropagation();
    setDraggingSlot(null);
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) onSelectFile(slot, droppedFile);
  };

  return (
    <div>
      <div className="pb-5 mb-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#EA580C]">
            Langkah 3 · Berkas Digital
          </p>
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0B1E52] mt-1">
            Unggah Berkas Administrasi
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Total 11 kolom unggah (9 Wajib, 2 Opsional). Maksimal 5 MB per file.
          </p>
        </div>

        <p className="text-xs font-bold tabular-nums text-[#0B1E52] whitespace-nowrap shrink-0">
          {completedCount}/{DOCUMENT_SLOTS.length} Berkas · {requiredCompleted}/{requiredSlots.length} Wajib
        </p>
      </div>

      {/* Alur / Informasi Tahapan Pendaftaran */}
      <div className="mb-5 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF]/75 p-4 sm:p-5 text-sm text-[#0F172A]">
        <div className="flex items-center gap-2 mb-3">
          <Info className="w-4 h-4 text-[#0B1E52] shrink-0" />
          <h4 className="font-heading text-sm font-bold text-[#0B1E52] uppercase tracking-wider">
            Alur Tahapan Pendaftaran
          </h4>
        </div>
        <ol className="space-y-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <li>
            <span className="font-bold text-[#0B1E52]">Tahap 1 (Online):</span>{' '}
            Pasangan calon mengisi formulir pendaftaran dan mengunggah seluruh berkas digital (scan PDF &amp; pasfoto digital) melalui portal web ini.
          </li>
          <li>
            <span className="font-bold text-[#0B1E52]">Tahap 2 (Fisik):</span>{' '}
            Setelah berhasil submit secara online, pasangan calon menyerahkan berkas asli fisik (Lampiran I s.d. V kertas Legal bermaterai fisik/tempel Rp10.000 pada Lampiran II &amp; III, serta Naskah Visi-Misi maks. 2 lembar) beserta lembar checklist Lampiran VI kepada Tim Administrasi Panitia KPU (Azkannisa Putri Ahmadina / Siti Najuwa).
          </li>
        </ol>
        <p className="mt-3 pt-3 border-t border-[#BFDBFE] text-xs sm:text-sm text-[#7C2D12] leading-relaxed">
          <span className="font-bold text-[#EA580C]">Catatan penting:</span>{' '}
          Pasfoto TIDAK perlu dicetak fisik, cukup diunggah dalam format digital di website ini. Tidak diperbolehkan menggunakan e-materai / materai elektronik.
        </p>
      </div>

      <div className="mb-7 rounded-lg border border-[#FED7AA] bg-[#FFF7ED] px-5 py-3 text-xs sm:text-sm text-[#7C2D12] leading-relaxed">
        <span className="font-bold text-[#EA580C]">Info Penamaan:</span>{' '}
        Format penamaan file disarankan:{' '}
        <span className="font-bold text-[#0F172A]">NamaKetua_NamaWakil_NamaBerkas</span>
      </div>

      {/* 3 Kelompok Unggah Berkas */}
      <div className="space-y-8">
        {DOCUMENT_GROUPS.map((group) => {
          const groupSlots = DOCUMENT_SLOTS.filter((slot) => slot.category === group.id);
          return (
            <div key={group.id}>
              <div className="mb-3.5 pb-2 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <h4 className="font-heading text-base font-bold text-[#0B1E52]">
                  {group.title}
                </h4>
                <span className="text-xs text-slate-500">{group.subtitle}</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {groupSlots.map((slot) => {
                  const uploaded = files[slot.id];
                  const error = errors[slot.id];
                  const isDragging = draggingSlot === slot.id;
                  const numLabel = String(slot.number).padStart(2, '0');

                  return (
                    <div
                      key={slot.id}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDraggingSlot(slot.id);
                      }}
                      onDragLeave={(e) => {
                        e.preventDefault();
                        setDraggingSlot((prev) => (prev === slot.id ? null : prev));
                      }}
                      onDrop={(e) => handleDrop(e, slot)}
                      className={[
                        'rounded-xl border p-4 sm:p-5 transition-colors flex flex-col justify-between gap-3',
                        isDragging
                          ? 'border-[#0B1E52] bg-[#EFF6FF]'
                          : error
                            ? 'border-red-400 bg-red-50/40'
                            : uploaded
                              ? 'border-[#163A8C]/40 bg-[#EFF6FF]/60'
                              : 'border-slate-200 bg-slate-50/70 hover:border-[#FED7AA]',
                      ].join(' ')}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[11px] font-bold text-slate-500 tabular-nums">
                              {numLabel}
                            </span>
                            <span
                              className={[
                                'inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider',
                                slot.required
                                  ? 'bg-[#EA580C] text-white'
                                  : 'bg-slate-200 text-slate-700',
                              ].join(' ')}
                            >
                              {slot.required ? 'WAJIB' : 'OPSIONAL'}
                            </span>
                            <span className="text-[11px] font-semibold text-slate-500">
                              {slot.acceptExtLabel}
                            </span>
                          </div>
                          {uploaded && (
                            <CheckCircle2 className="w-4 h-4 text-[#0B1E52] shrink-0" />
                          )}
                        </div>
                        <h5 className="font-heading text-sm font-bold text-[#0F172A] mt-2 leading-snug">
                          {slot.title}
                        </h5>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          {slot.description}
                        </p>
                      </div>

                      <input
                        ref={(el) => {
                          inputRefs.current[slot.id] = el;
                        }}
                        type="file"
                        accept={slot.acceptAttribute}
                        className="hidden"
                        onChange={(e) => {
                          const chosen = e.target.files?.[0];
                          if (chosen) onSelectFile(slot, chosen);
                          e.target.value = '';
                        }}
                      />

                      {uploaded ? (
                        <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <FileText className="w-4 h-4 text-[#0B1E52] shrink-0" />
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-[#0F172A] truncate" title={uploaded.name}>
                                {uploaded.name}
                              </p>
                              <p className="text-[11px] text-slate-500 tabular-nums">
                                {formatFileSize(uploaded.size)}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => inputRefs.current[slot.id]?.click()}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-[#0B1E52] hover:bg-[#EFF6FF] rounded-md transition-colors cursor-pointer"
                            >
                              <RefreshCw className="w-3.5 h-3.5" />
                              <span>Ganti</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onRemoveFile(slot.id)}
                              className="inline-flex items-center justify-center p-1.5 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
                              aria-label={`Hapus ${slot.title}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => inputRefs.current[slot.id]?.click()}
                          className="w-full rounded-lg border-2 border-dashed border-slate-300 hover:border-[#EA580C] bg-white hover:bg-[#FFF7ED] px-3 py-4 flex flex-col items-center justify-center gap-1 text-center transition-colors cursor-pointer"
                        >
                          <UploadCloud className="w-5 h-5 text-[#EA580C]" />
                          <span className="text-xs font-semibold text-[#0F172A]">
                            Klik atau tarik file ke sini
                          </span>
                          <span className="text-[11px] text-slate-500 tabular-nums">
                            Format: {slot.acceptExtLabel} · Maks. {formatFileSize(MAX_FILE_SIZE_BYTES)}
                          </span>
                        </button>
                      )}

                      {error && (
                        <p className="flex items-center gap-1.5 text-xs font-medium text-red-600" role="alert">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{error}</span>
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

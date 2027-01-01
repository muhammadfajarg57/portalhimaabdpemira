import { Check, Copy, Download, Link2, X } from 'lucide-react';
import { useState } from 'react';
import { CODE_GS_CONTENT as codeGsContent, STANDALONE_HTML_CONTENT as standaloneHtmlContent } from '../data/exportTemplates';
import { SCRIPT_URL } from '../constants';

interface CommitteeCodeModalProps {
  isOpen: boolean;
  customScriptUrl: string;
  onSaveScriptUrl: (url: string) => void;
  onClose: () => void;
}

const DEPLOY_STEPS = [
  'Buat Google Sheets baru dan folder kosong di Google Drive, lalu salin masing-masing ID dari URL browser.',
  'Buka script.google.com, buat proyek baru, tempel isi file Code.gs, lalu ganti nilai SPREADSHEET_ID dan FOLDER_ID.',
  'Pilih fungsi setupHeaderSheet di toolbar Apps Script, klik Jalankan, dan setujui izin akses (Review Permissions).',
  'Klik Deploy → New deployment → pilih jenis Web app, atur "Execute as: Me" dan "Who has access: Anyone", lalu klik Deploy.',
  'Salin URL Web App yang muncul (akhiran /exec) ke konstanta SCRIPT_URL pada file index.html (atau kolom koneksi di bawah untuk pengujian).',
];

export function CommitteeCodeModal({
  isOpen,
  customScriptUrl,
  onSaveScriptUrl,
  onClose,
}: CommitteeCodeModalProps) {
  const [tab, setTab] = useState<'code_gs' | 'index_html' | 'panduan'>('code_gs');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [urlInput, setUrlInput] = useState(customScriptUrl);
  const [savedFlag, setSavedFlag] = useState(false);

  if (!isOpen) return null;

  const activeContent = tab === 'code_gs' ? codeGsContent : standaloneHtmlContent;
  const activeFileName = tab === 'code_gs' ? 'Code.gs' : 'index.html';

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  const handleDownload = (fileName: string, content: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleSaveUrl = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveScriptUrl(urlInput.trim());
    setSavedFlag(true);
    setTimeout(() => setSavedFlag(false), 2000);
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-[#0F172A]/60 backdrop-blur-[1px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="committee-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-[#E2E8F0] rounded-2xl shadow-xl w-full max-w-4xl max-h-[88vh] flex flex-col overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between gap-4">
          <div>
            <h2
              id="committee-modal-title"
              className="text-base sm:text-lg font-bold text-[#0F172A]"
            >
              Kode Integrasi Panitia (Google Sheets &amp; Drive)
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Salin atau unduh file siap pakai untuk hosting mandiri dan backend Apps Script.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E2E8F0] text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 sm:px-6 pt-4 pb-3 border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1 p-1 bg-[#F1F5F9] rounded-lg">
            {[
              { id: 'code_gs' as const, label: 'Backend (Code.gs)' },
              { id: 'index_html' as const, label: 'Frontend (index.html)' },
              { id: 'panduan' as const, label: 'Panduan 5 Langkah' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={[
                  'px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                  tab === item.id
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]',
                ].join(' ')}
              >
                {item.label}
              </button>
            ))}
          </div>

          {tab !== 'panduan' && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleCopy(tab, activeContent)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0F172A] bg-white hover:bg-[#FFF7ED] hover:text-[#EA580C] border border-[#CBD5E1] rounded-lg transition-colors cursor-pointer"
              >
                {copiedKey === tab ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Salin Kode</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() =>
                  handleDownload(
                    activeFileName,
                    activeContent,
                    tab === 'code_gs' ? 'text/javascript;charset=utf-8' : 'text/html;charset=utf-8'
                  )
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-lg transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Unduh {activeFileName}</span>
              </button>
            </div>
          )}
        </div>

        <div className="flex-1 overflow-auto p-5 sm:p-6 bg-[#F8FAFC]">
          {tab === 'panduan' ? (
            <div className="space-y-6">
              <ol className="space-y-3">
                {DEPLOY_STEPS.map((stepText, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3.5 bg-white border border-[#E2E8F0] rounded-xl p-4"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#FFF7ED] border border-[#FED7AA] text-[#EA580C] text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                      {idx + 1}
                    </span>
                    <p className="text-sm text-[#0F172A] leading-relaxed">{stepText}</p>
                  </li>
                ))}
              </ol>

              <form
                onSubmit={handleSaveUrl}
                className="bg-white border border-[#E2E8F0] rounded-xl p-5"
              >
                <div className="flex items-center gap-2 mb-1">
                  <Link2 className="w-4 h-4 text-[#EA580C]" />
                  <h3 className="text-sm font-semibold text-[#0F172A]">
                    Hubungkan Web App URL untuk Uji Live (Opsional)
                  </h3>
                </div>
                <p className="text-xs text-[#64748B] mb-3">
                  Tempel URL hasil deploy <span className="font-medium">/exec</span>{' '}
                  agar portal ini langsung mengirim data ke Google Sheets &amp; Drive
                  Anda (kosongkan untuk kembali ke mode simulasi lokal).
                </p>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="url"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder={SCRIPT_URL}
                    className="flex-1 rounded-lg border border-[#CBD5E1] px-3.5 py-2 text-xs text-[#0F172A]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {savedFlag ? 'Tersimpan' : 'Simpan URL'}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <pre className="rounded-xl bg-[#0F172A] text-[#F8FAFC] p-4 sm:p-5 text-xs leading-relaxed overflow-x-auto font-mono">
              <code>{activeContent}</code>
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}

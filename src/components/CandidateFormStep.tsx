import { AlertCircle } from 'lucide-react';
import { AGAMA_OPTIONS } from '../constants';
import type { CandidateData, CandidateFieldKey, ValidationErrors } from '../types';

interface CandidateFormStepProps {
  roleLabel: string;
  cohortLabel: string;
  description: string;
  prefixId: 'ketua' | 'wakil';
  data: CandidateData;
  errors: ValidationErrors;
  onChange: (field: CandidateFieldKey, value: string) => void;
}

export function CandidateFormStep({
  roleLabel,
  cohortLabel,
  description,
  prefixId,
  data,
  errors,
  onChange,
}: CandidateFormStepProps) {
  const inputBaseClass = (hasError: boolean, readOnly = false) =>
    [
      'w-full rounded-lg border px-4 py-2.5 text-sm text-[#0F172A] transition-colors placeholder:text-slate-400',
      readOnly
        ? 'bg-slate-50 border-slate-200 text-slate-600 cursor-not-allowed font-medium'
        : hasError
          ? 'bg-white border-red-500 focus:border-red-600'
          : 'bg-white border-slate-300 hover:border-[#163A8C]/60 focus:border-[#0B1E52]',
    ].join(' ');

  const renderError = (field: CandidateFieldKey) => {
    const message = errors[field];
    if (!message) return null;
    return (
      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600" role="alert">
        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
        <span>{message}</span>
      </p>
    );
  };

  return (
    <div>
      <div className="pb-5 mb-6 border-b border-slate-200">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#163A8C]">
          {cohortLabel}
        </p>
        <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0B1E52] mt-1">
          {roleLabel}
        </h3>
        <p className="text-sm text-slate-600 mt-1">{description}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
        <div>
          <label htmlFor={`${prefixId}_namaLengkap`} className="block text-sm font-semibold text-[#0F172A] mb-1.5">
            1. Nama Lengkap <span className="text-[#EA580C]">*</span>
          </label>
          <input
            id={`${prefixId}_namaLengkap`}
            type="text"
            value={data.namaLengkap}
            onChange={(e) => onChange('namaLengkap', e.target.value)}
            placeholder="Sesuai KTM"
            className={inputBaseClass(Boolean(errors.namaLengkap))}
          />
          {renderError('namaLengkap')}
        </div>

        <div>
          <label htmlFor={`${prefixId}_namaPanggilan`} className="block text-sm font-semibold text-[#0F172A] mb-1.5">
            2. Nama Panggilan <span className="text-[#EA580C]">*</span>
          </label>
          <input
            id={`${prefixId}_namaPanggilan`}
            type="text"
            value={data.namaPanggilan}
            onChange={(e) => onChange('namaPanggilan', e.target.value)}
            placeholder="Contoh: Bima"
            className={inputBaseClass(Boolean(errors.namaPanggilan))}
          />
          {renderError('namaPanggilan')}
        </div>

        <div>
          <label htmlFor={`${prefixId}_nim`} className="block text-sm font-semibold text-[#0F172A] mb-1.5">
            3. NIM <span className="text-[#EA580C]">*</span>
          </label>
          <input
            id={`${prefixId}_nim`}
            type="text"
            inputMode="numeric"
            value={data.nim}
            onChange={(e) => onChange('nim', e.target.value)}
            placeholder="Contoh: 25406001"
            className={`${inputBaseClass(Boolean(errors.nim))} tabular-nums`}
          />
          {renderError('nim')}
        </div>

        <div>
          <label htmlFor={`${prefixId}_programStudi`} className="block text-sm font-semibold text-[#0F172A] mb-1.5">
            4. Program Studi
          </label>
          <input
            id={`${prefixId}_programStudi`}
            type="text"
            value={data.programStudi}
            readOnly
            className={inputBaseClass(false, true)}
          />
        </div>

        <div>
          <label htmlFor={`${prefixId}_semesterKelas`} className="block text-sm font-semibold text-[#0F172A] mb-1.5">
            5. Semester / Kelas <span className="text-[#EA580C]">*</span>
          </label>
          <input
            id={`${prefixId}_semesterKelas`}
            type="text"
            value={data.semesterKelas}
            onChange={(e) => onChange('semesterKelas', e.target.value)}
            placeholder="Contoh: Semester 3 / Kelas A"
            className={inputBaseClass(Boolean(errors.semesterKelas))}
          />
          {renderError('semesterKelas')}
        </div>

        <div>
          <label htmlFor={`${prefixId}_ttl`} className="block text-sm font-semibold text-[#0F172A] mb-1.5">
            6. Tempat, Tanggal Lahir <span className="text-[#EA580C]">*</span>
          </label>
          <input
            id={`${prefixId}_ttl`}
            type="text"
            value={data.tempatTanggalLahir}
            onChange={(e) => onChange('tempatTanggalLahir', e.target.value)}
            placeholder="Contoh: Banjarmasin, 12 Mei 2006"
            className={inputBaseClass(Boolean(errors.tempatTanggalLahir))}
          />
          {renderError('tempatTanggalLahir')}
        </div>

        <div>
          <span className="block text-sm font-semibold text-[#0F172A] mb-1.5">
            7. Jenis Kelamin <span className="text-[#EA580C]">*</span>
          </span>
          <div className="grid grid-cols-2 gap-3">
            {(['Laki-laki', 'Perempuan'] as const).map((option) => {
              const checked = data.jenisKelamin === option;
              return (
                <label
                  key={option}
                  className={[
                    'flex items-center gap-2.5 px-4 py-2.5 rounded-lg border text-sm font-semibold cursor-pointer transition-colors min-h-[44px]',
                    checked
                      ? 'border-[#0B1E52] bg-[#EFF6FF] text-[#0B1E52]'
                      : errors.jenisKelamin
                        ? 'border-red-500 bg-white text-slate-700'
                        : 'border-slate-300 bg-white text-slate-700 hover:border-[#163A8C]/60',
                  ].join(' ')}
                >
                  <input
                    type="radio"
                    name={`${prefixId}_jenisKelamin`}
                    value={option}
                    checked={checked}
                    onChange={() => onChange('jenisKelamin', option)}
                    className="accent-[#0B1E52] w-4 h-4"
                  />
                  <span>{option}</span>
                </label>
              );
            })}
          </div>
          {renderError('jenisKelamin')}
        </div>

        <div>
          <label htmlFor={`${prefixId}_agama`} className="block text-sm font-semibold text-[#0F172A] mb-1.5">
            8. Agama <span className="text-[#EA580C]">*</span>
          </label>
          <select
            id={`${prefixId}_agama`}
            value={data.agama}
            onChange={(e) => onChange('agama', e.target.value)}
            className={inputBaseClass(Boolean(errors.agama))}
          >
            <option value="">Pilih agama</option>
            {AGAMA_OPTIONS.map((agama) => (
              <option key={agama} value={agama}>
                {agama}
              </option>
            ))}
          </select>
          {renderError('agama')}
        </div>

        <div className="md:col-span-2">
          <label htmlFor={`${prefixId}_alamat`} className="block text-sm font-semibold text-[#0F172A] mb-1.5">
            9. Alamat Domisili <span className="text-[#EA580C]">*</span>
          </label>
          <input
            id={`${prefixId}_alamat`}
            type="text"
            value={data.alamatDomisili}
            onChange={(e) => onChange('alamatDomisili', e.target.value)}
            placeholder="Alamat lengkap tempat tinggal saat ini"
            className={inputBaseClass(Boolean(errors.alamatDomisili))}
          />
          {renderError('alamatDomisili')}
        </div>

        <div>
          <label htmlFor={`${prefixId}_wa`} className="block text-sm font-semibold text-[#0F172A] mb-1.5">
            10. No. WhatsApp / HP Aktif <span className="text-[#EA580C]">*</span>
          </label>
          <input
            id={`${prefixId}_wa`}
            type="tel"
            inputMode="tel"
            value={data.noWhatsApp}
            onChange={(e) => onChange('noWhatsApp', e.target.value)}
            placeholder="Contoh: 081234567890"
            className={`${inputBaseClass(Boolean(errors.noWhatsApp))} tabular-nums`}
          />
          {renderError('noWhatsApp')}
        </div>

        <div>
          <label htmlFor={`${prefixId}_email`} className="block text-sm font-semibold text-[#0F172A] mb-1.5">
            11. Email Aktif <span className="text-[#EA580C]">*</span>
          </label>
          <input
            id={`${prefixId}_email`}
            type="email"
            value={data.emailAktif}
            onChange={(e) => onChange('emailAktif', e.target.value)}
            placeholder="nama@email.com"
            className={inputBaseClass(Boolean(errors.emailAktif))}
          />
          {renderError('emailAktif')}
        </div>

        <div>
          <label htmlFor={`${prefixId}_ipk`} className="block text-sm font-semibold text-[#0F172A] mb-1.5">
            12. IPK Terakhir (minimal 3.00) <span className="text-[#EA580C]">*</span>
          </label>
          <input
            id={`${prefixId}_ipk`}
            type="number"
            step="0.01"
            min="0"
            max="4"
            value={data.ipkTerakhir}
            onChange={(e) => onChange('ipkTerakhir', e.target.value)}
            placeholder="Contoh: 3.45"
            className={`${inputBaseClass(Boolean(errors.ipkTerakhir))} tabular-nums`}
          />
          {renderError('ipkTerakhir')}
        </div>

        <div className="md:col-span-2">
          <label htmlFor={`${prefixId}_org`} className="block text-sm font-semibold text-[#0F172A] mb-1.5">
            13. Riwayat Organisasi <span className="text-[#EA580C]">*</span>
          </label>
          <textarea
            id={`${prefixId}_org`}
            rows={4}
            value={data.riwayatOrganisasi}
            onChange={(e) => onChange('riwayatOrganisasi', e.target.value)}
            placeholder="Nama Organisasi, Jabatan, dan Periode. Tulis 'Belum ada' jika belum pernah bergabung."
            className={`${inputBaseClass(Boolean(errors.riwayatOrganisasi))} resize-y min-h-[104px]`}
          />
          {renderError('riwayatOrganisasi')}
        </div>
      </div>
    </div>
  );
}

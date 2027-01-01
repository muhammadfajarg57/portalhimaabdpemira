import type { CandidateData, ValidationErrors } from '../types';

export function validateCandidate(data: CandidateData): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!data.namaLengkap.trim()) {
    errors.namaLengkap = 'Nama lengkap wajib diisi.';
  }

  if (!data.namaPanggilan.trim()) {
    errors.namaPanggilan = 'Nama panggilan wajib diisi.';
  }

  const nimClean = data.nim.trim();
  if (!nimClean) {
    errors.nim = 'NIM wajib diisi.';
  } else if (nimClean.length < 5) {
    errors.nim = 'Masukkan NIM yang valid.';
  }

  if (!data.programStudi.trim()) {
    errors.programStudi = 'Program studi wajib diisi.';
  }

  if (!data.semesterKelas.trim()) {
    errors.semesterKelas = 'Semester / kelas wajib diisi.';
  }

  if (!data.tempatTanggalLahir.trim()) {
    errors.tempatTanggalLahir = 'Tempat, tanggal lahir wajib diisi.';
  }

  if (!data.jenisKelamin) {
    errors.jenisKelamin = 'Pilih jenis kelamin.';
  }

  if (!data.agama.trim()) {
    errors.agama = 'Agama wajib dipilih.';
  }

  if (!data.alamatDomisili.trim()) {
    errors.alamatDomisili = 'Alamat domisili wajib diisi.';
  }

  const waDigits = data.noWhatsApp.replace(/\D/g, '');
  if (!data.noWhatsApp.trim()) {
    errors.noWhatsApp = 'Nomor WhatsApp / HP aktif wajib diisi.';
  } else if (waDigits.length < 9 || waDigits.length > 15) {
    errors.noWhatsApp = 'Masukkan nomor HP aktif yang valid (9–15 digit).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.emailAktif.trim()) {
    errors.emailAktif = 'Email aktif wajib diisi.';
  } else if (!emailRegex.test(data.emailAktif.trim())) {
    errors.emailAktif = 'Format email tidak valid.';
  }

  const ipkNormalized = data.ipkTerakhir.replace(',', '.').trim();
  const ipkValue = Number(ipkNormalized);
  if (!ipkNormalized) {
    errors.ipkTerakhir = 'IPK terakhir wajib diisi.';
  } else if (Number.isNaN(ipkValue)) {
    errors.ipkTerakhir = 'IPK harus berupa angka (contoh: 3.45).';
  } else if (ipkValue < 3.0) {
    errors.ipkTerakhir = 'IPK minimal persyaratan adalah 3.00.';
  } else if (ipkValue > 4.0) {
    errors.ipkTerakhir = 'IPK maksimal adalah 4.00.';
  }

  if (!data.riwayatOrganisasi.trim()) {
    errors.riwayatOrganisasi =
      'Riwayat organisasi wajib diisi (tulis "Belum ada" jika belum pernah bergabung).';
  }

  return errors;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const base64Part = result.includes(',') ? result.split(',')[1] : result;
      resolve(base64Part);
    };
    reader.onerror = () => reject(new Error(`Gagal membaca file ${file.name}`));
    reader.readAsDataURL(file);
  });
}

export function formatDateTimeIndonesia(isoString: string): string {
  try {
    const date = new Date(isoString);
    return (
      new Intl.DateTimeFormat('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Asia/Makassar',
      }).format(date) + ' WITA'
    );
  } catch {
    return isoString;
  }
}

export function formatIpkDisplay(raw: string): string {
  const num = Number(raw.replace(',', '.').trim());
  if (Number.isNaN(num)) return raw || '-';
  return num.toFixed(2);
}

export function sanitizeFileNamePart(value: string): string {
  return value
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 40);
}

export type Gender = 'Laki-laki' | 'Perempuan' | '';

export interface CandidateData {
  namaLengkap: string;
  namaPanggilan: string;
  nim: string;
  programStudi: string;
  semesterKelas: string;
  tempatTanggalLahir: string;
  jenisKelamin: Gender;
  agama: string;
  alamatDomisili: string;
  noWhatsApp: string;
  emailAktif: string;
  ipkTerakhir: string;
  riwayatOrganisasi: string;
}

export type CandidateFieldKey = keyof CandidateData;

export type DocumentCategory = 'dokumen_wajib' | 'foto_wajib' | 'opsional';

export interface DocumentSlotDefinition {
  id: string;
  number: number;
  category: DocumentCategory;
  title: string;
  description: string;
  required: boolean;
  requiredLabel: string;
  acceptMime: string[];
  acceptExtLabel: string;
  acceptAttribute: string;
  shortName: string;
}

export interface UploadedFileItem {
  slotId: string;
  file: File;
  name: string;
  size: number;
  type: string;
}

export interface Base64FilePayload {
  slotId: string;
  shortName: string;
  documentTitle: string;
  fileName: string;
  mimeType: string;
  size: number;
  dataBase64: string;
}

export interface RegistrationPayload {
  submittedAt: string;
  ketua: CandidateData;
  wakil: CandidateData;
  pernyataanDisetujui: boolean;
  files: Base64FilePayload[];
}

export interface ReceiptData {
  regCode: string;
  submittedAt: string;
  ketuaNama: string;
  ketuaNim: string;
  ketuaIpk: string;
  wakilNama: string;
  wakilNim: string;
  wakilIpk: string;
  totalFiles: number;
  folderUrl?: string;
  mode: 'live' | 'preview';
}

export interface FormDraft {
  ketua: CandidateData;
  wakil: CandidateData;
  savedAt: string;
}

export type ValidationErrors = Partial<Record<CandidateFieldKey, string>>;

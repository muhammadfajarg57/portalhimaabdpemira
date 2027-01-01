import type { CandidateData, DocumentSlotDefinition } from './types';

/**
 * GANTI URL INI dengan URL Web App Google Apps Script Anda setelah melakukan Deploy.
 * Contoh: "https://script.google.com/macros/s/AKfycbx.../exec"
 */
export const SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzSYt5eG4jbWeoMZ9WxOTKIMbDImr8WQofqySWCaF5FymEg5iALo7rSCAH1gfPCCnlM/exec';

// Nomor WhatsApp resmi 2 HR HIMA ABD / penerima berkas fisik (format internasional tanpa + atau spasi)
export const WA_AZKANNISA = '6289504702279';
export const WA_NAJUWA = '6282253692979';

export const DRAFT_STORAGE_KEY = 'pemira_hima_abd_2026_draft_v2';
export const CUSTOM_SCRIPT_URL_KEY = 'pemira_hima_abd_custom_script_url_v1';
export const LOCAL_COUNTER_KEY = 'pemira_hima_abd_local_seq_v1';

export const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export const DEFAULT_PRODI = 'D4 Akuntansi Bisnis Digital';

export const ELECTION_TARGET_ISO = '2027-01-26T08:00:00+08:00'; // 26 Jan 2027 08.00 WITA

export const AGAMA_OPTIONS = [
  'Islam',
  'Kristen Protestan',
  'Katolik',
  'Hindu',
  'Buddha',
  'Khonghucu',
];

export const EMPTY_CANDIDATE: CandidateData = {
  namaLengkap: '',
  namaPanggilan: '',
  nim: '',
  programStudi: DEFAULT_PRODI,
  semesterKelas: '',
  tempatTanggalLahir: '',
  jenisKelamin: '',
  agama: '',
  alamatDomisili: '',
  noWhatsApp: '',
  emailAktif: '',
  ipkTerakhir: '',
  riwayatOrganisasi: '',
};

export interface DocumentGroupMeta {
  id: 'dokumen_wajib' | 'foto_wajib' | 'opsional';
  title: string;
  subtitle: string;
}

export const DOCUMENT_GROUPS: DocumentGroupMeta[] = [
  {
    id: 'dokumen_wajib',
    title: 'A. Dokumen Wajib (PDF)',
    subtitle: 'Unggah 6 dokumen resmi dalam format PDF (maks. 5 MB per file).',
  },
  {
    id: 'foto_wajib',
    title: 'B. Foto Digital Wajib (JPG/PNG)',
    subtitle: 'Pasfoto tidak perlu dicetak fisik, cukup diunggah dalam format digital di website ini.',
  },
  {
    id: 'opsional',
    title: 'C. Dokumen Opsional (Boleh Dikosongkan)',
    subtitle: 'Kolom berikut tidak wajib diisi dan tidak menghambat pengiriman formulir.',
  },
];

export const DOCUMENT_SLOTS: DocumentSlotDefinition[] = [
  // A. Dokumen Wajib — Format PDF (required = true)
  {
    id: 'lampiran_1',
    number: 1,
    category: 'dokumen_wajib',
    title: 'Lampiran I – Formulir Pendaftaran Pasangan Calon',
    description: '1 file PDF berisi data Calon Ketua Umum & Calon Wakil Ketua Umum.',
    required: true,
    requiredLabel: 'WAJIB',
    acceptMime: ['application/pdf'],
    acceptExtLabel: 'PDF',
    acceptAttribute: '.pdf',
    shortName: 'Lampiran_I_Formulir_Pendaftaran',
  },
  {
    id: 'lampiran_2',
    number: 2,
    category: 'dokumen_wajib',
    title: 'Lampiran II – Surat Pernyataan Kesediaan Pasangan Calon',
    description: '1 file PDF, sudah ditandatangani berdua di atas materai fisik/tempel Rp10.000 (tidak diperbolehkan e-materai).',
    required: true,
    requiredLabel: 'WAJIB',
    acceptMime: ['application/pdf'],
    acceptExtLabel: 'PDF',
    acceptAttribute: '.pdf',
    shortName: 'Lampiran_II_Surat_Kesediaan',
  },
  {
    id: 'lampiran_3',
    number: 3,
    category: 'dokumen_wajib',
    title: 'Lampiran III – Pakta Integritas Pasangan Calon',
    description: '1 file PDF, sudah ditandatangani berdua di atas materai fisik/tempel Rp10.000 (tidak diperbolehkan e-materai).',
    required: true,
    requiredLabel: 'WAJIB',
    acceptMime: ['application/pdf'],
    acceptExtLabel: 'PDF',
    acceptAttribute: '.pdf',
    shortName: 'Lampiran_III_Pakta_Integritas',
  },
  {
    id: 'lampiran_4',
    number: 4,
    category: 'dokumen_wajib',
    title: 'Lampiran IV – Surat Pernyataan Tidak Sedang Menjalani Sanksi Akademik / Organisasi (Calon Ketua Umum)',
    description: '1 file PDF khusus Calon Ketua Umum.',
    required: true,
    requiredLabel: 'WAJIB',
    acceptMime: ['application/pdf'],
    acceptExtLabel: 'PDF',
    acceptAttribute: '.pdf',
    shortName: 'Lampiran_IV_Bebas_Sanksi_Ketua',
  },
  {
    id: 'lampiran_5',
    number: 5,
    category: 'dokumen_wajib',
    title: 'Lampiran V – Surat Pernyataan Tidak Sedang Menjalani Sanksi Akademik / Organisasi (Calon Wakil Ketua Umum)',
    description: '1 file PDF khusus Calon Wakil Ketua Umum.',
    required: true,
    requiredLabel: 'WAJIB',
    acceptMime: ['application/pdf'],
    acceptExtLabel: 'PDF',
    acceptAttribute: '.pdf',
    shortName: 'Lampiran_V_Bebas_Sanksi_Wakil',
  },
  {
    id: 'visi_misi',
    number: 6,
    category: 'dokumen_wajib',
    title: 'Naskah Visi, Misi, dan Program Kerja Unggulan',
    description: '1 file PDF, maksimal 2 lembar kertas Legal.',
    required: true,
    requiredLabel: 'WAJIB',
    acceptMime: ['application/pdf'],
    acceptExtLabel: 'PDF',
    acceptAttribute: '.pdf',
    shortName: 'Naskah_Visi_Misi_Proker',
  },
  // B. Foto Digital Wajib — Format JPG/JPEG/PNG (required = true)
  {
    id: 'pasfoto_ketua',
    number: 7,
    category: 'foto_wajib',
    title: 'Pasfoto Formal Calon Ketua Umum',
    description: '1 foto satuan, latar polos/rapi.',
    required: true,
    requiredLabel: 'WAJIB',
    acceptMime: ['image/jpeg', 'image/png'],
    acceptExtLabel: 'JPG / JPEG / PNG',
    acceptAttribute: '.jpg,.jpeg,.png',
    shortName: 'Pasfoto_Formal_Ketua',
  },
  {
    id: 'pasfoto_wakil',
    number: 8,
    category: 'foto_wajib',
    title: 'Pasfoto Formal Calon Wakil Ketua Umum',
    description: '1 foto satuan, latar polos/rapi.',
    required: true,
    requiredLabel: 'WAJIB',
    acceptMime: ['image/jpeg', 'image/png'],
    acceptExtLabel: 'JPG / JPEG / PNG',
    acceptAttribute: '.jpg,.jpeg,.png',
    shortName: 'Pasfoto_Formal_Wakil',
  },
  {
    id: 'foto_berpasangan',
    number: 9,
    category: 'foto_wajib',
    title: 'Foto Bersama Pasangan Calon',
    description: '1 foto berdua dalam satu frame, untuk kebutuhan e-voting dan publikasi resmi PDD.',
    required: true,
    requiredLabel: 'WAJIB',
    acceptMime: ['image/jpeg', 'image/png'],
    acceptExtLabel: 'JPG / JPEG / PNG',
    acceptAttribute: '.jpg,.jpeg,.png',
    shortName: 'Foto_Berpasangan_Paslon',
  },
  // C. Dokumen Opsional — Format PDF/JPG/PNG (required = false)
  {
    id: 'ktm_aktif',
    number: 10,
    category: 'opsional',
    title: 'Scan / Foto KTM Aktif',
    description: 'Opsional — bagi yang sudah memiliki; mahasiswa Angkatan 2026 yang belum memiliki KTM boleh mengosongkan kolom ini.',
    required: false,
    requiredLabel: 'OPSIONAL',
    acceptMime: ['application/pdf', 'image/jpeg', 'image/png'],
    acceptExtLabel: 'PDF / JPG / PNG',
    acceptAttribute: '.pdf,.jpg,.jpeg,.png',
    shortName: 'Scan_KTM_Aktif',
  },
  {
    id: 'sertifikat_org',
    number: 11,
    category: 'opsional',
    title: 'Surat Keterangan / Sertifikat Pengalaman Organisasi',
    description: 'Opsional — jika ada; boleh dikosongkan jika tidak memiliki.',
    required: false,
    requiredLabel: 'OPSIONAL',
    acceptMime: ['application/pdf', 'image/jpeg', 'image/png'],
    acceptExtLabel: 'PDF / JPG / PNG',
    acceptAttribute: '.pdf,.jpg,.jpeg,.png',
    shortName: 'Sertifikat_Pengalaman_Organisasi',
  },
];

export interface ReceiverContact {
  id: string;
  roleLabel: string;
  name: string;
  phone: string;
  displayPhone: string;
}

export const DOCUMENT_RECEIVERS: ReceiverContact[] = [
  {
    id: 'azkannisa',
    roleLabel: 'HR HIMA ABD',
    name: 'Azkannisa Putri Ahmadina',
    phone: WA_AZKANNISA,
    displayPhone: '+62 895-0470-2279',
  },
  {
    id: 'najuwa',
    roleLabel: 'HR HIMA ABD',
    name: 'Siti Najuwa',
    phone: WA_NAJUWA,
    displayPhone: '+62 822-5369-2979',
  },
];

export const ADMIN_CONTACTS = {
  pembina: 'Muhammad Rizalun Nashoha, S.E., M.E.',
  ketuaName: 'Fitria Widnoarum',
  sekretarisName: "Sari'ah",
  receiversText: 'Azkannisa Putri Ahmadina & Siti Najuwa',
  receiversSlash: 'Azkannisa Putri Ahmadina / Siti Najuwa',
  itTeam: 'Muhammad Fajar & Robbi Fatqu Rahman',
  pddTeam: 'Mayla Maulida, Rafika Azizah, & Salsabil Salwa',
  humasTeam: 'Hadi Saputra & Gadis Nahmuziah',
  mcDebat: 'Muhammad Satria',
  dosenPengawas: 'Dhiyaa Meuthia Faiqah Erba, M.E. & Malem Pagi Sembiring, S.E., M.Ak.',
  whatsappNumber: WA_AZKANNISA,
};

export const STEP_META = [
  { number: 1, title: 'Data Ketua', subtitle: 'Angkatan 2025' },
  { number: 2, title: 'Data Wakil', subtitle: 'Angkatan 2026' },
  { number: 3, title: 'Unggah Berkas', subtitle: '11 Dokumen' },
  { number: 4, title: 'Review & Kirim', subtitle: 'Konfirmasi' },
];

export interface ScheduleEventItem {
  id: string;
  dateLabel: string;
  title: string;
  timeLabel: string;
  description: string;
  pic: string;
  targetDateIso: string;
  days: number[];
  isPrimaryHighlight?: boolean;
}

export const SCHEDULE_EVENTS: ScheduleEventItem[] = [
  {
    id: 'sosialisasi',
    dateLabel: '1 Januari 2027',
    title: 'Sosialisasi Pemira',
    timeLabel: 'Menyesuaikan jadwal kelas / grup resmi',
    description: 'Sosialisasi menyeluruh untuk Angkatan 2024, 2025, 2026 & Dosen terkait alur dan aturan main Pemilihan Raya.',
    pic: 'Ketua Pelaksana (Fitria Widnoarum)',
    targetDateIso: '2027-01-01T08:00:00+08:00',
    days: [1],
  },
  {
    id: 'pendaftaran',
    dateLabel: '1–7 Januari 2027',
    title: 'Pendaftaran & Upload Berkas',
    timeLabel: 'Web: 23.59 WITA · Fisik: 16.00 WITA (7 Jan 2027)',
    description: 'Pengisian formulir online melalui website ini serta penyerahan berkas fisik asli (Lampiran I s.d. V bermaterai fisik Rp10.000 & Naskah Visi-Misi) beserta Lampiran VI kepada Azkannisa Putri Ahmadina atau Siti Najuwa.',
    pic: 'Tim Administrasi (Azkannisa Putri Ahmadina & Siti Najuwa)',
    targetDateIso: '2027-01-07T16:00:00+08:00',
    days: [1, 2, 3, 4, 5, 6, 7],
    isPrimaryHighlight: true,
  },
  {
    id: 'penetapan',
    dateLabel: '8 Januari 2027',
    title: 'Pengumuman & Penetapan Nomor Urut Paslon',
    timeLabel: 'Pukul 10.00 WITA',
    description: 'Verifikasi final kelengkapan syarat, penetapan resmi pasangan calon, dan pengundian nomor urut.',
    pic: 'Panitia, Pembina (Muhammad Rizalun Nashoha, S.E., M.E.) & Dewan Pengawas Dosen (Dhiyaa Meuthia Faiqah Erba, M.E. & Malem Pagi Sembiring, S.E., M.Ak.)',
    targetDateIso: '2027-01-08T10:00:00+08:00',
    days: [8],
  },
  {
    id: 'kampanye',
    dateLabel: '8–24 Januari 2027',
    title: 'Masa Kampanye & Masa Tenang',
    timeLabel: 'Sesuai pedoman kampanye sehat',
    description: 'Penyampaian visi, misi, dan program kerja unggulan secara santun bersama dukungan publikasi Tim Media / PDD (Mayla Maulida, Rafika Azizah, & Salsabil Salwa) serta Perlengkapan & Humas (Hadi Saputra & Gadis Nahmuziah).',
    pic: 'Panitia Pengawas Kampanye',
    targetDateIso: '2027-01-08T08:00:00+08:00',
    days: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 23, 24],
  },
  {
    id: 'simulasi',
    dateLabel: '20 Januari 2027',
    title: 'Deadline Simulasi Sistem E-Voting',
    timeLabel: 'Pukul 16.00 WITA',
    description: 'Uji coba penuh perangkat bilik suara kampus dan sinkronisasi real-time ke panel pengawas dosen.',
    pic: 'Tim IT / E-Voting (Muhammad Fajar & Robbi Fatqu Rahman)',
    targetDateIso: '2027-01-20T16:00:00+08:00',
    days: [20],
    isPrimaryHighlight: true,
  },
  {
    id: 'debat',
    dateLabel: '25 Januari 2027',
    title: 'Debat Visi-Misi On-Site di Kelas',
    timeLabel: 'Sesuai jadwal kelas / undangan resmi',
    description: 'Forum pemaparan program kerja dan tanya jawab terbuka antar pasangan calon secara langsung di kampus.',
    pic: 'MC Acara Debat (Muhammad Satria)',
    targetDateIso: '2027-01-25T09:00:00+08:00',
    days: [25],
    isPrimaryHighlight: true,
  },
  {
    id: 'hari_h',
    dateLabel: '26 Januari 2027',
    title: 'Hari H E-Voting Pemira',
    timeLabel: '26 Januari 2027 | 08.00 – 14.00 WITA',
    description: 'Tempat: Kampus 2 Politeknik Hasnur',
    pic: 'Panitia & Dewan Pengawas Dosen (Dhiyaa Meuthia Faiqah Erba, M.E. & Malem Pagi Sembiring, S.E., M.Ak.)',
    targetDateIso: '2027-01-26T08:00:00+08:00',
    days: [26],
    isPrimaryHighlight: true,
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Siapa saja yang boleh mencalonkan diri?',
    a: 'Calon Ketua Umum wajib berasal dari Angkatan 2025 dan Calon Wakil Ketua Umum wajib berasal dari Angkatan 2026, serta keduanya merupakan mahasiswa aktif Program Studi D4 Akuntansi Bisnis Digital Politeknik Hasnur.',
  },
  {
    q: 'Apakah jumlah pasangan calon dibatasi?',
    a: 'Tidak. Pendaftaran terbuka bagi berapapun pasangan calon yang memenuhi seluruh persyaratan administrasi dan ketentuan yang ditetapkan panitia.',
  },
  {
    q: 'Siapa yang wajib mengisi formulir pendaftaran online?',
    a: 'Cukup 1 perwakilan, yaitu Calon Ketua Umum saja, dengan tetap melengkapi data diri dan mengunggah berkas lengkap milik kedua calon (Ketua dan Wakil) dalam satu kali pengiriman.',
  },
  {
    q: 'Apa maksud pendaftaran online & berkas fisik?',
    a: 'Pasangan calon wajib mengunggah seluruh berkas digital melalui website ini sekaligus menyerahkan berkas cetak aslinya secara langsung kepada panitia penerima berkas.',
  },
  {
    q: 'Ukuran kertas apa yang digunakan untuk berkas fisik Lampiran I s.d. V?',
    a: 'Seluruh dokumen cetak fisik (Lampiran I s.d. V, Naskah Visi-Misi, dan lembar checklist Lampiran VI) dicetak menggunakan kertas ukuran Legal. Pasfoto tidak perlu dicetak fisik, cukup diunggah dalam format digital di website ini.',
  },
  {
    q: 'Foto apa saja yang wajib diunggah?',
    a: 'Wajib mengunggah 3 file foto terpisah: 1 pasfoto formal Calon Ketua Umum, 1 pasfoto formal Calon Wakil Ketua Umum, dan 1 foto bersama pasangan calon dalam satu frame untuk kebutuhan e-voting dan publikasi resmi PDD.',
  },
  {
    q: 'Apakah boleh menggunakan e-materai pada Surat Kesediaan dan Pakta Integritas?',
    a: 'Tidak boleh. Lampiran II (Surat Pernyataan Kesediaan) dan Lampiran III (Pakta Integritas) WAJIB menggunakan materai fisik/tempel Rp10.000 (TIDAK diperbolehkan e-materai / materai elektronik), dan tanda tangan basah wajib mengenai sebagian area materai.',
  },
  {
    q: 'Kapan batas akhir pendaftaran dan ke mana berkas fisik diserahkan?',
    a: 'Formulir online ditutup pada 7 Januari 2027 pukul 23.59 WITA, sedangkan berkas fisik asli (Lampiran I s.d. V, Naskah Visi-Misi maks. 2 lembar, dan Lampiran VI) wajib diserahkan kepada Azkannisa Putri Ahmadina atau Siti Najuwa paling lambat 7 Januari 2027 pukul 16.00 WITA.',
  },
  {
    q: 'Bagaimana jika ada berkas yang kurang saat dicek panitia?',
    a: 'Calon wajib segera melengkapi dan memperbaiki berkas yang kurang tersebut sebelum batas waktu penutupan pendaftaran pada 7 Januari 2027.',
  },
  {
    q: 'Bagaimana sistem pemungutan suara dan siapa yang wajib memilih?',
    a: 'Pemungutan suara dilaksanakan secara E-Voting di Kampus 2 Politeknik Hasnur pada 26 Januari 2027 pukul 08.00–14.00 WITA. Seluruh mahasiswa Angkatan 2024 (demisioner/panitia) tetap wajib memilih dan bersikap netral, bersama mahasiswa Angkatan 2025 dan 2026 yang tidak mencalonkan diri.',
  },
];

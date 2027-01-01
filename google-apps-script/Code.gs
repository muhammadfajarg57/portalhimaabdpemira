/**
 * ============================================================================
 * BACKEND GOOGLE APPS SCRIPT (Code.gs)
 * PORTAL PENDAFTARAN CALON KETUA UMUM & WAKIL KETUA UMUM
 * PEMIRA HIMPUNAN MAHASISWA AKUNTANSI BISNIS DIGITAL
 * POLITEKNIK HASNUR — PERIODE 2027/2028
 * ============================================================================
 *
 * PANDUAN DEPLOY WEB APP (5 LANGKAH):
 * 1. Buka https://script.google.com lalu buat proyek baru dan tempelkan seluruh
 *    kode ini ke file Code.gs.
 * 2. Ganti nilai SPREADSHEET_ID (dari URL Google Sheets Anda) dan FOLDER_ID
 *    (dari URL folder induk Google Drive penyimpanan berkas paslon).
 * 3. Pilih fungsi `setupHeaderSheet` di toolbar atas lalu klik "Run" SATU KALI
 *    untuk membuat sheet "Data_Pendaftaran" beserta 39 kolom header otomatis
 *    (dan berikan izin akses Google Sheets & Google Drive saat diminta).
 * 4. Klik "Deploy" -> "New deployment" -> pilih jenis "Web app":
 *    - Description : Backend PEMIRA Himpunan Mahasiswa Akuntansi Bisnis Digital 2027/2028
 *    - Execute as  : Me (email pemilik script)
 *    - Who has access : Anyone (agar mahasiswa dapat mengirim form tanpa login)
 * 5. Salin Web App URL (berakhiran /exec) lalu tempelkan ke konstanta SCRIPT_URL
 *    di bagian atas file index.html.
 * ============================================================================
 */

const SPREADSHEET_ID = "GANTI_DENGAN_ID_GOOGLE_SHEETS";
const FOLDER_ID = "GANTI_DENGAN_ID_FOLDER_GOOGLE_DRIVE";
const SHEET_NAME = "Data_Pendaftaran";

/**
 * 10 slot berkas persyaratan (9 Wajib + 1 Opsional).
 * Urutan dan ID harus sama persis dengan frontend index.html.
 */
const DOCUMENT_ORDER = [
  { id: "lampiran_1", label: "Link Lampiran I — Formulir Pendaftaran" },
  { id: "lampiran_2", label: "Link Lampiran II — Surat Pernyataan Kesediaan" },
  { id: "ktm_khs", label: "Link KTM Aktif & KHS / Transkrip Nilai" },
  { id: "pasfoto_ketua", label: "Link Pasfoto Formal Ketua Umum (4x6 Latar Biru)" },
  { id: "pasfoto_wakil", label: "Link Pasfoto Formal Wakil Ketua Umum (4x6 Latar Biru)" },
  { id: "foto_berpasangan", label: "Link Foto Berpasangan Bersama (Ketua & Wakil)" },
  { id: "sertifikat_org", label: "Link Sertifikat Organisasi (Opsional)" },
  { id: "visi_misi", label: "Link Naskah Visi, Misi & Proker Unggulan" },
  { id: "lampiran_3", label: "Link Lampiran III — Pakta Integritas" },
  { id: "lampiran_4", label: "Link Lampiran IV — Surat Bebas Sanksi" },
];

/**
 * Jalankan fungsi ini SATU KALI dari editor Apps Script untuk membuat
 * sheet "Data_Pendaftaran" beserta seluruh 39 baris judul kolom (header).
 * Rincian kolom: 2 (Timestamp & Kode Reg) + 13 Ketua + 13 Wakil + 10 Link File + 1 Link Folder = 39 kolom.
 */
function setupHeaderSheet() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  const headers = [
    "Timestamp (WITA)",
    "Kode Registrasi",
    // 13 Data Calon Ketua Umum (Angkatan 2025)
    "Ketua - Nama Lengkap",
    "Ketua - Nama Panggilan",
    "Ketua - NIM",
    "Ketua - Program Studi",
    "Ketua - Semester / Kelas",
    "Ketua - Tempat, Tanggal Lahir",
    "Ketua - Jenis Kelamin",
    "Ketua - Agama",
    "Ketua - Alamat Domisili",
    "Ketua - No. WhatsApp / HP",
    "Ketua - Email Aktif",
    "Ketua - IPK Terakhir",
    "Ketua - Riwayat Organisasi",
    // 13 Data Calon Wakil Ketua Umum (Angkatan 2026)
    "Wakil - Nama Lengkap",
    "Wakil - Nama Panggilan",
    "Wakil - NIM",
    "Wakil - Program Studi",
    "Wakil - Semester / Kelas",
    "Wakil - Tempat, Tanggal Lahir",
    "Wakil - Jenis Kelamin",
    "Wakil - Agama",
    "Wakil - Alamat Domisili",
    "Wakil - No. WhatsApp / HP",
    "Wakil - Email Aktif",
    "Wakil - IPK Terakhir",
    "Wakil - Riwayat Organisasi",
    // 10 Link Google Drive Berkas Persyaratan (termasuk 3 foto terpisah)
    ...DOCUMENT_ORDER.map(function (doc) {
      return doc.label;
    }),
    // 1 Link Folder Google Drive Pasangan Calon
    "Link Folder Paslon",
  ];

  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);

  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange
    .setBackground("#0B1E52")
    .setFontColor("#FFFFFF")
    .setFontWeight("bold")
    .setVerticalAlignment("middle")
    .setWrap(true);

  sheet.setRowHeight(1, 48);
  sheet.setFrozenRows(1);

  for (let i = 1; i <= headers.length; i++) {
    sheet.setColumnWidth(i, i >= 29 ? 235 : 185);
  }
  sheet.setColumnWidth(1, 180);
  sheet.setColumnWidth(2, 165);
  sheet.setColumnWidth(15, 260);
  sheet.setColumnWidth(28, 260);
  sheet.setColumnWidth(39, 250);
}

/**
 * Endpoint GET sederhana untuk memastikan Web App sudah aktif.
 */
function doGet() {
  return createJsonResponse({
    status: "ok",
    message:
      "Backend Portal PEMIRA Himpunan Mahasiswa Akuntansi Bisnis Digital 2027/2028 aktif.",
  });
}

/**
 * Endpoint POST utama untuk menerima payload JSON (teks + 10 file Base64)
 * dari halaman frontend index.html.
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);

  try {
    if (!e || !e.postData || !e.postData.contents) {
      throw new Error("Payload permintaan kosong.");
    }

    const payload = JSON.parse(e.postData.contents);
    const ketua = payload.ketua || {};
    const wakil = payload.wakil || {};
    const files = Array.isArray(payload.files) ? payload.files : [];

    if (!ketua.namaLengkap || !wakil.namaLengkap) {
      throw new Error("Data nama lengkap Ketua dan Wakil wajib diisi.");
    }

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      setupHeaderSheet();
      sheet = ss.getSheetByName(SHEET_NAME);
    }

    const regCode = generateNextRegCode_(sheet);
    const timestamp = Utilities.formatDate(
      new Date(),
      "Asia/Makassar",
      "dd/MM/yyyy HH:mm:ss"
    );

    // Buat sub-folder otomatis: [KodeReg]_[NamaKetua]_[NamaWakil]
    const rootFolder = DriveApp.getFolderById(FOLDER_ID);
    const safeKetua = sanitizeName_(ketua.namaLengkap);
    const safeWakil = sanitizeName_(wakil.namaLengkap);
    const folderName = regCode + "_" + safeKetua + "_" + safeWakil;
    const candidateFolder = rootFolder.createFolder(folderName);
    const folderUrl = candidateFolder.getUrl();

    // Simpan setiap file Base64 (termasuk 3 foto terpisah) ke sub-folder paslon
    const fileUrlMap = {};
    for (let i = 0; i < files.length; i++) {
      const f = files[i];
      if (!f || !f.slotId || !f.dataBase64) continue;

      const decodedBytes = Utilities.base64Decode(f.dataBase64);
      const originalExt = extractExtension_(f.fileName || "");
      const cleanShort = sanitizeName_(f.shortName || f.slotId);
      const savedFileName =
        safeKetua + "_" + safeWakil + "_" + cleanShort + originalExt;

      const blob = Utilities.newBlob(
        decodedBytes,
        f.mimeType || "application/octet-stream",
        savedFileName
      );
      const createdFile = candidateFolder.createFile(blob);
      fileUrlMap[f.slotId] = createdFile.getUrl();
    }

    // Susun baris data (39 kolom): Timestamp, KodeReg, 13 Ketua, 13 Wakil, 10 Link File, 1 Link Folder
    const row = [
      timestamp,
      regCode,
      // 13 Data Ketua (Angkatan 2025)
      ketua.namaLengkap || "",
      ketua.namaPanggilan || "",
      "'" + (ketua.nim || ""),
      ketua.programStudi || "D4 Akuntansi Bisnis Digital",
      ketua.semesterKelas || "",
      ketua.tempatTanggalLahir || "",
      ketua.jenisKelamin || "",
      ketua.agama || "",
      ketua.alamatDomisili || "",
      "'" + (ketua.noWhatsApp || ""),
      ketua.emailAktif || "",
      ketua.ipkTerakhir || "",
      ketua.riwayatOrganisasi || "",
      // 13 Data Wakil (Angkatan 2026)
      wakil.namaLengkap || "",
      wakil.namaPanggilan || "",
      "'" + (wakil.nim || ""),
      wakil.programStudi || "D4 Akuntansi Bisnis Digital",
      wakil.semesterKelas || "",
      wakil.tempatTanggalLahir || "",
      wakil.jenisKelamin || "",
      wakil.agama || "",
      wakil.alamatDomisili || "",
      "'" + (wakil.noWhatsApp || ""),
      wakil.emailAktif || "",
      wakil.ipkTerakhir || "",
      wakil.riwayatOrganisasi || "",
      // 10 Link Google Drive Berkas Persyaratan
      ...DOCUMENT_ORDER.map(function (doc) {
        return fileUrlMap[doc.id] || "-";
      }),
      // Link Folder Paslon
      folderUrl,
    ];

    sheet.appendRow(row);

    return createJsonResponse({
      status: "success",
      regCode: regCode,
      folderUrl: folderUrl,
      uploadedCount: Object.keys(fileUrlMap).length,
      submittedAt: new Date().toISOString(),
    });
  } catch (err) {
    return createJsonResponse({
      status: "error",
      message:
        err && err.message ? err.message : "Terjadi kesalahan pada server.",
    });
  } finally {
    lock.releaseLock();
  }
}

function generateNextRegCode_(sheet) {
  const props = PropertiesService.getScriptProperties();
  const storedLast = Number(props.getProperty("PEMIRA_2027_LAST_SEQ") || "0");
  const sheetCount = Math.max(0, sheet.getLastRow() - 1);
  const nextSeq = Math.max(storedLast, sheetCount) + 1;

  props.setProperty("PEMIRA_2027_LAST_SEQ", String(nextSeq));
  const padded = String(nextSeq).padStart(3, "0");
  return "PEMIRA-2027-" + padded;
}

function sanitizeName_(input) {
  return (
    String(input || "")
      .trim()
      .replace(/[^a-zA-Z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "")
      .slice(0, 40) || "Berkas"
  );
}

function extractExtension_(fileName) {
  const idx = fileName.lastIndexOf(".");
  if (idx === -1) return "";
  return fileName.slice(idx).toLowerCase();
}

function createJsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(
    ContentService.MimeType.JSON
  );
}

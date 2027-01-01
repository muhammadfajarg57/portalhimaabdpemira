import { Code2, Mail, MessageCircle } from 'lucide-react';
import { ADMIN_CONTACTS, DOCUMENT_RECEIVERS } from '../constants';
import { LogoMark } from './ElectionIllustrations';

interface FooterProps {
  onOpenCodeModal: () => void;
}

export function Footer({ onOpenCodeModal }: FooterProps) {
  const buildWaHref = (name: string, phone: string) =>
    `https://wa.me/${phone}?text=${encodeURIComponent(
      `Halo ${name} (HR HIMA ABD), saya ingin bertanya seputar pendaftaran Pemira Himpunan Mahasiswa Akuntansi Bisnis Digital Politeknik Hasnur Periode 2027/2028.`
    )}`;

  return (
    <footer
      id="kontak"
      className="no-print bg-[#07143A] text-white border-t border-white/10 pt-12 pb-10"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <LogoMark className="w-9 h-9 shrink-0" />
              <span className="font-heading text-sm font-extrabold tracking-wide text-white leading-tight">
                PEMIRA Himpunan Mahasiswa Akuntansi Bisnis Digital
              </span>
            </div>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              Portal Resmi Pemilihan Raya Himpunan Mahasiswa Akuntansi Bisnis
              Digital Politeknik Hasnur Periode 2027/2028.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#FB923C] mb-3">
              Kontak Resmi Panitia
            </h3>
            <ul className="space-y-2 text-sm text-[#CBD5E1]">
              <li>
                Pembina:{' '}
                <span className="font-semibold text-white">
                  {ADMIN_CONTACTS.pembina}
                </span>
              </li>
              <li>
                Ketua Pelaksana:{' '}
                <span className="font-semibold text-white">
                  {ADMIN_CONTACTS.ketuaName}
                </span>
              </li>
              <li>
                Sekretaris:{' '}
                <span className="font-semibold text-white">
                  {ADMIN_CONTACTS.sekretarisName}
                </span>
              </li>
            </ul>

            <div className="mt-3.5 space-y-2">
              {DOCUMENT_RECEIVERS.map((rcv) => (
                <a
                  key={rcv.id}
                  href={buildWaHref(rcv.name, rcv.phone)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 rounded-lg border border-white/15 bg-white/5 hover:bg-[#EA580C] hover:border-[#EA580C] px-3 py-2 text-xs text-white transition-colors"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <MessageCircle className="w-3.5 h-3.5 text-[#FB923C] shrink-0" />
                    <span className="truncate">
                      <span className="font-bold">{rcv.roleLabel}</span> – {rcv.name}
                    </span>
                  </span>
                  <span className="tabular-nums font-semibold text-[#93C5FD] shrink-0">
                    {rcv.displayPhone}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="md:text-right flex flex-col md:items-end justify-between gap-4">
            <div>
              <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#FB923C] mb-2">
                Sekretariat Kampus
              </h3>
              <p className="text-sm text-[#CBD5E1] leading-relaxed">
                Kampus 2 Politeknik Hasnur
                <br />
                Program Studi D4 Akuntansi Bisnis Digital
                <br />
                Kalimantan Selatan
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenCodeModal}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-white/8 hover:bg-[#EA580C] border border-white/18 hover:border-[#EA580C] rounded-md transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Kode Integrasi Panitia (HTML &amp; Code.gs)</span>
            </button>
          </div>
        </div>

        <div className="py-4 border-b border-white/10 text-[11px] text-[#94A3B8] leading-relaxed text-center sm:text-left">
          <span className="font-semibold text-white/85">Susunan Panitia (SK Direktur Politeknik Hasnur No. 009/PHS-SK/DIR/II/2026):</span>{' '}
          Pembina ({ADMIN_CONTACTS.pembina}) · Ketua Pelaksana ({ADMIN_CONTACTS.ketuaName}) · Sekretaris ({ADMIN_CONTACTS.sekretarisName}) · Administrasi / Penerima Berkas ({ADMIN_CONTACTS.receiversText}) · Tim Media / PDD ({ADMIN_CONTACTS.pddTeam}) · Tim IT / E-Voting ({ADMIN_CONTACTS.itTeam}) · Perlengkapan &amp; Humas ({ADMIN_CONTACTS.humasTeam}) · MC Acara Debat ({ADMIN_CONTACTS.mcDebat}) · Dewan Pengawas Dosen ({ADMIN_CONTACTS.dosenPengawas}).
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#94A3B8]">
          <p className="flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-[#FB923C] shrink-0" />
            <span>© 2027/2028 Himpunan Mahasiswa Akuntansi Bisnis Digital — Politeknik Hasnur</span>
          </p>
          <p>Jujur · Transparan · Akuntabel</p>
        </div>
      </div>
    </footer>
  );
}

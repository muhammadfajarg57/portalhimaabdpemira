import { ArrowRight, CalendarDays, Clock, UserCheck } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ELECTION_TARGET_ISO, SCHEDULE_EVENTS, type ScheduleEventItem } from '../constants';
import { FormalColumnsBackdrop } from './ElectionIllustrations';
import { TiltCard } from './TiltCard';

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getCountdown(targetIso: string): CountdownParts {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function getDaysRemainingLabel(targetIso: string): string {
  const diffDays = Math.ceil((new Date(targetIso).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
  if (diffDays > 0) return `${diffDays} hari lagi`;
  if (diffDays === 0) return 'Berlangsung hari ini';
  return 'Agenda selesai';
}

const WEEKDAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
const JAN_2027_OFFSET = 4;
const JAN_2027_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const PRIMARY_CIRCLE_DAYS = new Set([1, 2, 3, 4, 5, 6, 7, 8, 20, 25, 26]);
const RANGE_HIGHLIGHT_DAYS = new Set([9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 23, 24]);

function findEventForDay(day: number): ScheduleEventItem | undefined {
  if (day === 1) return SCHEDULE_EVENTS.find((e) => e.id === 'sosialisasi');
  if (day >= 2 && day <= 7) return SCHEDULE_EVENTS.find((e) => e.id === 'pendaftaran');
  if (day === 8) return SCHEDULE_EVENTS.find((e) => e.id === 'penetapan');
  if (day === 20) return SCHEDULE_EVENTS.find((e) => e.id === 'simulasi');
  if (day === 25) return SCHEDULE_EVENTS.find((e) => e.id === 'debat');
  if (day === 26) return SCHEDULE_EVENTS.find((e) => e.id === 'hari_h');
  return SCHEDULE_EVENTS.find((e) => e.days.includes(day));
}

export function ScheduleCalendarSection() {
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    getCountdown(ELECTION_TARGET_ISO)
  );
  const [selectedEventId, setSelectedEventId] = useState<string>('hari_h');
  const [showCalendar, setShowCalendar] = useState<boolean>(true);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCountdown(getCountdown(ELECTION_TARGET_ISO));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const selectedEvent = useMemo(
    () => SCHEDULE_EVENTS.find((e) => e.id === selectedEventId) ?? SCHEDULE_EVENTS[6],
    [selectedEventId]
  );

  const daysLabel = useMemo(
    () => getDaysRemainingLabel(selectedEvent.targetDateIso),
    [selectedEvent.targetDateIso]
  );

  return (
    <section
      id="jadwal"
      className="no-print relative py-20 sm:py-28 scroll-mt-16 overflow-x-clip"
    >
      {/* Subtle formal classical columns & orbital arcs at bottom (echoes reference video bottom band) */}
      <FormalColumnsBackdrop />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        {/* Centered Spotlight Header (instant synchronous render) */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#93C5FD] mb-3">
            Agenda Resmi · Januari 2027
          </p>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-white leading-tight tracking-tight">
            Jadwal &amp; Tahapan Pemira
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#CBD5E1] leading-[1.7] max-w-2xl mx-auto">
            Rangkaian pemilihan dilaksanakan secara terjadwal mulai sosialisasi,
            pendaftaran pasangan calon, debat kandidat, simulasi e-voting,
            hingga pemungutan suara pada 26 Januari 2027 pukul 08.00 WITA.
          </p>

          {/* Clean Hairline-Separated Live Countdown (zero candy boxes) */}
          <div className="mt-8 inline-grid grid-cols-4 divide-x divide-white/15 border border-white/15 bg-[#0B1E52]/55 backdrop-blur-md rounded-xl overflow-hidden">
            {[
              { label: 'Hari', value: countdown.days },
              { label: 'Jam', value: countdown.hours },
              { label: 'Menit', value: countdown.minutes },
              { label: 'Detik', value: countdown.seconds },
            ].map((box) => (
              <div key={box.label} className="px-4 sm:px-7 py-3.5 sm:py-4 text-center">
                <p className="font-heading text-2xl sm:text-3xl font-extrabold text-white tabular-nums leading-none">
                  {String(box.value).padStart(2, '0')}
                </p>
                <p className="mt-1.5 text-[10px] sm:text-xs font-medium tracking-wider uppercase text-[#93C5FD]">
                  {box.label}
                </p>
              </div>
            ))}
          </div>

          {/* Dual Action Buttons matching ORIGIN spotlight layout */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => setShowCalendar((prev) => !prev)}
              className="inline-flex items-center justify-center gap-2 px-7 py-3 text-xs sm:text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-sm shadow-lg shadow-black/25 transition-all duration-200 cursor-pointer whitespace-nowrap"
            >
              <CalendarDays className="w-4 h-4" />
              <span>{showCalendar ? 'Sembunyikan Kalender' : 'Lihat Kalender Penuh'}</span>
            </button>
            <a
              href="#formulir"
              className="inline-flex items-center justify-center gap-2 px-7 py-3 text-xs sm:text-sm font-semibold text-white border border-white/35 hover:border-white bg-white/5 hover:bg-white/10 rounded-sm transition-colors whitespace-nowrap"
            >
              <span>Menuju Formulir</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Executive Interactive Calendar + Agenda Detail Panel (instant render) */}
        {showCalendar && (
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Selected Agenda Detail & Quick Stage List */}
            <div className="lg:col-span-5 glass-panel rounded-2xl p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2 text-xs text-[#93C5FD] pb-3.5 border-b border-white/15">
                <span className="font-semibold text-[#FB923C] tabular-nums">
                  {selectedEvent.dateLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-white/85">{daysLabel}</span>
              </div>

              {selectedEvent.id === 'hari_h' ? (
                <div className="mt-4 space-y-3 rounded-xl border border-white/15 bg-white/5 p-4 sm:p-5 text-sm">
                  <div className="grid grid-cols-[72px_1fr] gap-2 items-baseline">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">
                      Agenda
                    </span>
                    <span className="font-heading font-bold text-white">
                      : Hari H E-Voting Pemira
                    </span>
                  </div>
                  <div className="grid grid-cols-[72px_1fr] gap-2 items-baseline border-t border-white/10 pt-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">
                      Waktu
                    </span>
                    <span className="font-semibold text-[#FB923C] tabular-nums">
                      : 26 Januari 2027 | 08.00 – 14.00 WITA
                    </span>
                  </div>
                  <div className="grid grid-cols-[72px_1fr] gap-2 items-baseline border-t border-white/10 pt-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">
                      Tempat
                    </span>
                    <span className="font-semibold text-white">
                      : Kampus 2 Politeknik Hasnur
                    </span>
                  </div>
                </div>
              ) : (
                <>
                  <h3 className="font-heading text-xl font-bold text-white mt-4">
                    {selectedEvent.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#CBD5E1] leading-[1.65]">
                    {selectedEvent.description}
                  </p>

                  <div className="mt-4 space-y-2 text-xs text-[#CBD5E1]">
                    <p className="flex items-start gap-2">
                      <Clock className="w-4 h-4 text-[#FB923C] shrink-0 mt-0.5" />
                      <span>{selectedEvent.timeLabel}</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <UserCheck className="w-4 h-4 text-[#93C5FD] shrink-0 mt-0.5" />
                      <span>PIC: {selectedEvent.pic}</span>
                    </p>
                  </div>
                </>
              )}

              <div className="mt-6 pt-5 border-t border-white/12">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#93C5FD] mb-3">
                  Pilih Tahapan
                </p>
                <div className="flex flex-col gap-1.5">
                  {SCHEDULE_EVENTS.map((ev) => {
                    const active = ev.id === selectedEvent.id;
                    return (
                      <button
                        key={ev.id}
                        type="button"
                        onClick={() => setSelectedEventId(ev.id)}
                        className={[
                          'w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-md text-left text-xs transition-colors cursor-pointer',
                          active
                            ? 'bg-[#EA580C] text-white font-semibold'
                            : 'bg-white/5 hover:bg-white/10 text-[#E2E8F0]',
                        ].join(' ')}
                      >
                        <span className="truncate">{ev.title}</span>
                        <span className="tabular-nums whitespace-nowrap shrink-0 opacity-85">
                          {ev.dateLabel.replace(' Januari 2027', ' Jan')}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Clean Institutional Glass Calendar Grid with subtle 3D Tilt */}
            <div className="lg:col-span-7">
              <TiltCard maxTilt={5} className="rounded-2xl">
                <div className="glass-card-royal rounded-2xl p-6 sm:p-8 shadow-2xl shadow-black/35">
                  <div className="flex items-center justify-between pb-5 mb-5 border-b border-white/15">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-widest text-[#93C5FD]">
                        Kalender Akademik Pemilihan
                      </p>
                      <h3 className="font-heading text-2xl font-bold text-white mt-0.5">
                        Januari 2027
                      </h3>
                    </div>
                    <span className="text-xs font-semibold text-[#FB923C] tabular-nums">
                      Waktu WITA
                    </span>
                  </div>

                  <div className="grid grid-cols-7 gap-1.5 text-center mb-2.5">
                    {WEEKDAYS.map((day) => (
                      <div
                        key={day}
                        className="text-xs font-semibold text-[#93C5FD] py-1"
                      >
                        {day}
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-1.5 sm:gap-2 text-center">
                    {Array.from({ length: JAN_2027_OFFSET }).map((_, i) => (
                      <div key={`empty-${i}`} className="h-10 sm:h-11" />
                    ))}

                    {JAN_2027_DAYS.map((day) => {
                      const eventForDay = findEventForDay(day);
                      const isPrimary = PRIMARY_CIRCLE_DAYS.has(day);
                      const isRange = RANGE_HIGHLIGHT_DAYS.has(day);
                      const isSelected = Boolean(
                        eventForDay &&
                          eventForDay.id === selectedEvent.id &&
                          (selectedEvent.days.includes(day) ||
                            (selectedEvent.id === 'pendaftaran' && day >= 2 && day <= 7))
                      );

                      if (!eventForDay) {
                        return (
                          <div
                            key={day}
                            className="h-10 sm:h-11 flex items-center justify-center text-xs sm:text-sm font-medium text-white/35 tabular-nums"
                          >
                            {day}
                          </div>
                        );
                      }

                      return (
                        <button
                          key={day}
                          type="button"
                          onClick={() => setSelectedEventId(eventForDay.id)}
                          title={`${day} Jan 2027 — ${eventForDay.title}`}
                          className={[
                            'h-10 sm:h-11 w-full rounded-md flex items-center justify-center text-xs sm:text-sm font-semibold tabular-nums transition-all duration-150 cursor-pointer',
                            isSelected
                              ? 'bg-[#EA580C] text-white ring-2 ring-[#FDBA74]/70 shadow-md'
                              : isPrimary
                                ? 'bg-white/18 text-white hover:bg-[#EA580C]/85 border border-white/20'
                                : isRange
                                  ? 'bg-[#1D4ED8]/35 text-[#DBEAFE] hover:bg-white/15 border border-white/10'
                                  : 'text-white/80 hover:bg-white/10',
                          ].join(' ')}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/12 flex flex-wrap items-center gap-5 text-xs text-[#CBD5E1]">
                    <span className="inline-flex items-center gap-2">
                      <span className="w-3 h-3 rounded-sm bg-[#EA580C] inline-block" />
                      Agenda Terpilih
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <span className="w-3 h-3 rounded-sm bg-white/25 border border-white/30 inline-block" />
                      Tanggal Utama
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <span className="w-3 h-3 rounded-sm bg-[#1D4ED8]/45 border border-white/15 inline-block" />
                      Masa Kampanye
                    </span>
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

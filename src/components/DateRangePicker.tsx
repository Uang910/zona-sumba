'use client';

import React, { useMemo, useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import {
  addDays,
  diffDaysInclusive,
  formatMonthYear,
  formatReadableDate,
  formatTripDuration,
  parseIsoDate,
  toIsoDate,
} from '@/lib/date';

interface DateRangePickerProps {
  todayIso: string;
  startDate: string;
  endDate: string;
  onChange: (startIso: string, endIso: string) => void;
  compact?: boolean;
}

const WEEKDAYS_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const WEEKDAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const QUICK_DURATIONS = [1, 2, 3, 4, 5];

export function DateRangePicker({
  todayIso,
  startDate,
  endDate,
  onChange,
  compact = false,
}: DateRangePickerProps) {
  const { lang, t } = useApp();
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [selectingPhase, setSelectingPhase] = useState<'start' | 'end'>('start');
  const [rangeNotice, setRangeNotice] = useState(false);

  const initialDate = parseIsoDate(startDate) ?? parseIsoDate(todayIso) ?? new Date();
  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());

  const todayDate = parseIsoDate(todayIso) ?? new Date();
  const canGoPrevMonth =
    viewYear > todayDate.getFullYear() ||
    (viewYear === todayDate.getFullYear() && viewMonth > todayDate.getMonth());

  const { days, nights } = diffDaysInclusive(startDate, endDate);
  const weekdays = lang === 'id' ? WEEKDAYS_ID : WEEKDAYS_EN;

  const calendarCells = useMemo(() => {
    const firstDayOfMonth = new Date(viewYear, viewMonth, 1);
    const startWeekday = firstDayOfMonth.getDay(); // 0 (Sun) - 6 (Sat)
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    const cells: (string | null)[] = [];
    for (let i = 0; i < startWeekday; i++) {
      cells.push(null);
    }
    for (let day = 1; day <= daysInMonth; day++) {
      cells.push(toIsoDate(new Date(viewYear, viewMonth, day)));
    }
    return cells;
  }, [viewYear, viewMonth]);

  const handlePrevMonth = () => {
    if (!canGoPrevMonth) return;
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleDayClick = (clickedIso: string) => {
    // Hard guard: never allow selecting past dates before todayIso
    if (clickedIso < todayIso) return;

    setRangeNotice(false);

    if (selectingPhase === 'start') {
      // Keep existing duration if sensible, or set endDate = clickedIso if previous end < new start
      if (endDate && endDate >= clickedIso) {
        onChange(clickedIso, endDate);
      } else {
        onChange(clickedIso, clickedIso);
        if (endDate && endDate < clickedIso) {
          setRangeNotice(true);
        }
      }
      setSelectingPhase('end');
    } else {
      // Selecting end date: if clicked earlier than startDate, treat clicked as new startDate
      if (clickedIso < startDate) {
        onChange(clickedIso, clickedIso);
        setRangeNotice(true);
        setSelectingPhase('end');
      } else {
        onChange(startDate, clickedIso);
        setSelectingPhase('start');
      }
    }
  };

  const handleQuickDuration = (numDays: number) => {
    const base = parseIsoDate(startDate);
    const safeStart =
      base && startDate >= todayIso ? base : parseIsoDate(todayIso) ?? new Date();
    const nextStartIso = toIsoDate(safeStart);
    const nextEndIso = toIsoDate(addDays(safeStart, Math.max(0, numDays - 1)));
    setRangeNotice(false);
    onChange(nextStartIso, nextEndIso);
    setViewYear(safeStart.getFullYear());
    setViewMonth(safeStart.getMonth());
    setSelectingPhase('start');
  };

  const openFor = (phase: 'start' | 'end') => {
    const refDate =
      parseIsoDate(phase === 'start' ? startDate : endDate) ?? parseIsoDate(todayIso);
    if (refDate) {
      setViewYear(refDate.getFullYear());
      setViewMonth(refDate.getMonth());
    }
    setSelectingPhase(phase);
    setCalendarOpen(true);
  };

  return (
    <div className="space-y-2.5">
      {/* Start & End Date Trigger Boxes (Thumb-friendly min-h-54px) */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => openFor('start')}
          className={`flex min-h-[54px] min-w-0 flex-col items-start justify-center rounded-2xl border px-3 py-2.5 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
            calendarOpen && selectingPhase === 'start'
              ? 'border-teal-600 bg-teal-50/70 ring-2 ring-teal-500/20 dark:border-teal-400 dark:bg-teal-900/40'
              : 'border-sand-200 bg-white hover:border-teal-300 dark:border-teal-800/70 dark:bg-[#1B2C30] dark:hover:border-teal-500'
          }`}
        >
          <span className="flex items-center gap-1 truncate text-[10px] font-bold uppercase tracking-wider text-ink-400 dark:text-sand-300/70">
            <CalendarIcon className="h-3 w-3 shrink-0 text-teal-600 dark:text-teal-400" />
            <span className="truncate">{t.calculator.startDate}</span>
          </span>
          <span className="mt-0.5 truncate text-xs font-bold text-ink-900 dark:text-sand-50">
            {formatReadableDate(startDate, lang)}
          </span>
        </button>

        <button
          type="button"
          onClick={() => openFor('end')}
          className={`flex min-h-[54px] min-w-0 flex-col items-start justify-center rounded-2xl border px-3 py-2.5 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
            calendarOpen && selectingPhase === 'end'
              ? 'border-teal-600 bg-teal-50/70 ring-2 ring-teal-500/20 dark:border-teal-400 dark:bg-teal-900/40'
              : 'border-sand-200 bg-white hover:border-teal-300 dark:border-teal-800/70 dark:bg-[#1B2C30] dark:hover:border-teal-500'
          }`}
        >
          <span className="flex items-center gap-1 truncate text-[10px] font-bold uppercase tracking-wider text-ink-400 dark:text-sand-300/70">
            <CalendarIcon className="h-3 w-3 shrink-0 text-teal-600 dark:text-teal-400" />
            <span className="truncate">{t.calculator.endDate}</span>
          </span>
          <span className="mt-0.5 truncate text-xs font-bold text-ink-900 dark:text-sand-50">
            {formatReadableDate(endDate, lang)}
          </span>
        </button>
      </div>

      {/* Quick Duration Pills + Duration Summary */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[10.5px] font-bold uppercase tracking-wider text-ink-400 dark:text-sand-300/65">
            {t.calculator.quickDuration}:
          </span>
          {QUICK_DURATIONS.map((d) => {
            const active = days === d;
            return (
              <button
                key={d}
                type="button"
                onClick={() => handleQuickDuration(d)}
                className={`min-h-[36px] rounded-full px-3 py-1.5 text-[11px] font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                  active
                    ? 'bg-teal-600 text-white shadow-sm dark:bg-teal-500'
                    : 'bg-sand-100 text-ink-700 hover:bg-teal-50 hover:text-teal-700 dark:bg-[#1B2C30] dark:text-sand-200 dark:hover:bg-teal-900/50 dark:hover:text-teal-200'
                }`}
              >
                {d === 1 ? (lang === 'id' ? '1H' : '1D') : lang === 'id' ? `${d}H${d - 1}M` : `${d}D${d - 1}N`}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setCalendarOpen((v) => !v)}
          className="min-h-[36px] rounded-full px-2.5 text-[11px] font-bold text-teal-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:text-teal-300"
        >
          {calendarOpen
            ? lang === 'id'
              ? 'Tutup Kalender'
              : 'Hide Calendar'
            : lang === 'id'
              ? 'Pilih di Kalender'
              : 'Open Calendar'}
        </button>
      </div>

      {/* Interactive Calendar Grid */}
      {calendarOpen && (
        <div
          role="region"
          aria-label={lang === 'id' ? 'Kalender Pilih Tanggal Trip' : 'Trip Date Picker Calendar'}
          className={`rounded-2xl border border-sand-200 bg-white shadow-card animate-fade-up dark:border-teal-800/80 dark:bg-[#132023] ${
            compact ? 'p-3' : 'p-4'
          }`}
        >
          {/* Month Header (Thumb-friendly 40x40 nav buttons) */}
          <div className="mb-3 flex items-center justify-between">
            <button
              type="button"
              onClick={handlePrevMonth}
              disabled={!canGoPrevMonth}
              aria-label={lang === 'id' ? 'Bulan sebelumnya' : 'Previous month'}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-sand-200 text-ink-700 transition hover:bg-sand-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 disabled:cursor-not-allowed disabled:opacity-35 dark:border-teal-800/70 dark:text-sand-200 dark:hover:bg-[#1C2F33]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <p className="font-sans text-xs font-bold text-ink-900 dark:text-sand-50">
              {formatMonthYear(viewYear, viewMonth, lang)}
            </p>

            <button
              type="button"
              onClick={handleNextMonth}
              aria-label={lang === 'id' ? 'Bulan berikutnya' : 'Next month'}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-sand-200 text-ink-700 transition hover:bg-sand-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:border-teal-800/70 dark:text-sand-200 dark:hover:bg-[#1C2F33]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Weekday Labels */}
          <div className="mb-1.5 grid grid-cols-7 gap-1 text-center">
            {weekdays.map((wd) => (
              <span
                key={wd}
                className="text-[10px] font-bold uppercase text-ink-400 dark:text-sand-300/60"
              >
                {wd}
              </span>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1">
            {calendarCells.map((cellIso, idx) => {
              if (!cellIso) {
                return <div key={`empty-${idx}`} className="h-9" />;
              }

              const dayNum = Number(cellIso.slice(-2));
              const isPast = cellIso < todayIso;
              const isToday = cellIso === todayIso;
              const isStart = cellIso === startDate;
              const isEnd = cellIso === endDate;
              const isInRange = cellIso > startDate && cellIso < endDate;

              return (
                <button
                  key={cellIso}
                  type="button"
                  disabled={isPast}
                  data-date={cellIso}
                  aria-disabled={isPast}
                  aria-pressed={isStart || isEnd}
                  onClick={() => handleDayClick(cellIso)}
                  className={`relative flex h-10 w-full items-center justify-center rounded-xl text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                    isPast
                      ? 'cursor-not-allowed text-ink-400/40 line-through dark:text-sand-300/25'
                      : isStart || isEnd
                        ? 'bg-teal-600 font-bold text-white shadow-sm dark:bg-teal-500'
                        : isInRange
                          ? 'bg-teal-100/80 text-teal-900 dark:bg-teal-900/60 dark:text-teal-200'
                          : 'text-ink-900 hover:bg-sand-100 dark:text-sand-100 dark:hover:bg-[#1E3236]'
                  } ${
                    isToday && !isStart && !isEnd
                      ? 'ring-1 ring-teal-500/70 dark:ring-teal-400/70'
                      : ''
                  }`}
                >
                  {dayNum}
                </button>
              );
            })}
          </div>

          {/* Calendar Footer Hint */}
          <div className="mt-3 flex items-center justify-between gap-2 border-t border-sand-100 pt-2.5 text-[10.5px] text-ink-500 dark:border-teal-900/60 dark:text-sand-300/75">
            <span className="flex items-center gap-1">
              <Sparkles className="h-3 w-3 shrink-0 text-teal-600 dark:text-teal-400" />
              <span>
                {selectingPhase === 'start'
                  ? lang === 'id'
                    ? 'Pilih tanggal berangkat'
                    : 'Select start date'
                  : lang === 'id'
                    ? 'Pilih tanggal pulang'
                    : 'Select end date'}
              </span>
            </span>
            <span className="font-bold text-teal-700 dark:text-teal-300">
              {formatTripDuration(days, nights, lang)}
            </span>
          </div>
        </div>
      )}

      {/* Subtle range validation note if auto-adjusted */}
      {rangeNotice && (
        <p className="text-[11px] font-medium text-teal-700 dark:text-teal-300">
          {t.calculator.invalidRangeNote}
        </p>
      )}
    </div>
  );
}

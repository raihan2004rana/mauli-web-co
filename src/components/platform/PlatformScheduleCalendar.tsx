'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Clock,
  Video,
  Globe,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Calendar as CalendarIcon,
  ArrowRight,
  User,
  Mail,
  Download,
  ExternalLink,
} from 'lucide-react';
import { ConsultantProfileSettings, ConsultationBooking } from '@/lib/types';
import { buildGoogleCalendarUrl, downloadIcsInvite } from '@/lib/calendar';

interface PlatformScheduleCalendarProps {
  platformName: string;
  themeColor?: string;
  themeBg?: string;
  buttonClass?: string;
}

const DEFAULT_CONSULTANT: ConsultantProfileSettings = {
  name: 'Sam Harrison',
  role: 'Principal Web Architect',
  avatarUrl:
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  meetingDurationMinutes: 20,
  meetingPlatformLabel: 'Google Meet',
  meetingLink: 'https://meet.google.com/new',
  availableSlots: [
    '10:00',
    '11:30',
    '14:00',
    '16:30',
    '17:00',
    '17:30',
    '18:00',
    '18:30',
    '19:00',
    '19:30',
  ],
  defaultTimezone: 'Asia/Dhaka',
};

const pad2 = (n: number) => String(n).padStart(2, '0');

export const PlatformScheduleCalendar: React.FC<PlatformScheduleCalendarProps> = ({
  platformName,
}) => {
  const today = useMemo(() => new Date(), []);
  const todayYear = today.getFullYear();
  const todayMonth = today.getMonth();
  const todayDay = today.getDate();
  const todayDateKey = `${todayYear}-${pad2(todayMonth + 1)}-${pad2(todayDay)}`;

  // Dynamic calendar state anchored to today
  const [viewDate, setViewDate] = useState(
    () => new Date(todayYear, todayMonth, 1)
  );
  const [selectedDay, setSelectedDay] = useState<number>(todayDay);
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [is24h, setIs24h] = useState<boolean>(true);
  const [timezone, setTimezone] = useState<string>('Asia/Dhaka');
  const [showBookingForm, setShowBookingForm] = useState<boolean>(false);

  // Dynamic settings & booked slots from API
  const [consultant, setConsultant] =
    useState<ConsultantProfileSettings>(DEFAULT_CONSULTANT);
  const [bookedSlots, setBookedSlots] = useState<
    { dateKey: string; timeSlot: string }[]
  >([]);

  // Form submission states
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [projectNotes, setProjectNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] =
    useState<ConsultationBooking | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loadBookedSlots = useCallback(async () => {
    try {
      const res = await fetch('/api/consultations?mode=booked-slots');
      const data = await res.json();
      if (res.ok && Array.isArray(data.bookedSlots)) {
        setBookedSlots(data.bookedSlots);
      }
    } catch (err) {
      console.error('Failed to load booked consultation slots:', err);
    }
  }, []);

  useEffect(() => {
    // Load consultant host profile from agency settings
    async function loadSettings() {
      try {
        const res = await fetch('/api/settings');
        const data = await res.json();
        if (res.ok && data.settings?.consultantProfile) {
          const profile: ConsultantProfileSettings = {
            ...DEFAULT_CONSULTANT,
            ...data.settings.consultantProfile,
          };
          setConsultant(profile);
          if (profile.defaultTimezone) {
            setTimezone(profile.defaultTimezone);
          }
        }
      } catch (err) {
        console.error('Failed to load host profile settings:', err);
      }
    }

    loadSettings();
    loadBookedSlots();
  }, [loadBookedSlots]);

  const rawSlots =
    consultant.availableSlots && consultant.availableSlots.length > 0
      ? consultant.availableSlots
      : DEFAULT_CONSULTANT.availableSlots;

  const isWix = (platformName || '').toLowerCase().includes('wix');
  const isSquarespace = (platformName || '').toLowerCase().includes('squarespace');

  const selectedDayStyle = isWix
    ? 'bg-[#151515] text-[#CCFF00] shadow-md font-black scale-105'
    : isSquarespace
    ? 'bg-[#151515] text-[#FFFF00] shadow-md font-black scale-105'
    : 'bg-[#0000FF] text-white shadow-md font-bold scale-105';

  const dotColor = isWix || isSquarespace ? 'bg-[#151515]' : 'bg-[#0000FF]';

  const slotActiveStyle = isWix
    ? 'border-2 border-[#151515] bg-[#CCFF00]/30 text-[#151515] font-black shadow-xs'
    : isSquarespace
    ? 'border-2 border-[#151515] bg-[#FFFF00]/30 text-[#151515] font-black shadow-xs'
    : 'border-2 border-[#0000FF] bg-blue-50 text-[#0000FF] font-bold shadow-xs';

  const confirmBtnStyle = isWix
    ? 'bg-[#151515] hover:bg-black text-[#CCFF00]'
    : isSquarespace
    ? 'bg-[#151515] hover:bg-black text-[#FFFF00]'
    : 'bg-[#0000FF] hover:bg-[#0000CC] text-white font-bold';

  const formatSlot = (slot: string, use24: boolean) => {
    if (use24) return slot;
    const [hStr, mStr] = slot.split(':');
    let h = parseInt(hStr, 10);
    const ampm = h >= 12 ? 'pm' : 'am';
    h = h % 12 || 12;
    return `${h}:${mStr} ${ampm}`;
  };

  const currentYear = viewDate.getFullYear();
  const currentMonth = viewDate.getMonth();
  const monthName = viewDate.toLocaleString('en-US', { month: 'long' });

  const isCurrentOrBeforeThisMonth =
    currentYear < todayYear ||
    (currentYear === todayYear && currentMonth <= todayMonth);

  const prevMonth = () => {
    if (isCurrentOrBeforeThisMonth) return;
    setViewDate((prev) => {
      const target = new Date(prev.getFullYear(), prev.getMonth() - 1, 1);
      if (
        target.getFullYear() === todayYear &&
        target.getMonth() === todayMonth
      ) {
        setSelectedDay(todayDay);
      } else {
        setSelectedDay(1);
      }
      return target;
    });
    setShowBookingForm(false);
  };

  const nextMonth = () => {
    setViewDate((prev) => {
      const target = new Date(prev.getFullYear(), prev.getMonth() + 1, 1);
      setSelectedDay(1);
      return target;
    });
    setShowBookingForm(false);
  };

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();

  const getDaySuffix = (d: number) => {
    if (d > 3 && d < 21) return 'th';
    switch (d % 10) {
      case 1:
        return 'st';
      case 2:
        return 'nd';
      case 3:
        return 'rd';
      default:
        return 'th';
    }
  };

  const selectedDateKey = `${currentYear}-${pad2(currentMonth + 1)}-${pad2(
    selectedDay
  )}`;
  const selectedDateObj = new Date(currentYear, currentMonth, selectedDay);
  const weekdayShort = selectedDateObj.toLocaleDateString('en-US', {
    weekday: 'short',
  });
  const formattedSelectedDateHeader = `${weekdayShort} ${selectedDay}${getDaySuffix(
    selectedDay
  )}`;

  const isSlotUnavailable = useCallback(
    (slot: string) => {
      const isBooked = bookedSlots.some(
        (b) => b.dateKey === selectedDateKey && b.timeSlot === slot
      );
      if (isBooked) return 'booked';

      // Disable past time slots for today (local time check)
      if (selectedDateKey === todayDateKey) {
        const [sh, sm] = slot.split(':').map((n) => parseInt(n, 10));
        const nowMinutes = today.getHours() * 60 + today.getMinutes();
        const slotMinutes = sh * 60 + sm;
        if (slotMinutes <= nowMinutes + 15) {
          return 'passed';
        }
      }
      return false;
    },
    [bookedSlots, selectedDateKey, today, todayDateKey]
  );

  // Auto-select first open slot when day/bookedSlots change
  useEffect(() => {
    if (selectedSlot && !isSlotUnavailable(selectedSlot)) return;
    const firstOpen = rawSlots.find((s) => !isSlotUnavailable(s));
    setSelectedSlot(firstOpen || '');
  }, [rawSlots, selectedDateKey, bookedSlots, isSlotUnavailable, selectedSlot]);

  const handleSlotSelect = (slot: string) => {
    if (isSlotUnavailable(slot)) return;
    setSelectedSlot(slot);
    setErrorMessage(null);
    setShowBookingForm(true);
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) {
      setErrorMessage('Please select an available time slot first.');
      return;
    }
    if (!clientName.trim() || !clientEmail.trim()) {
      setErrorMessage('Please enter your full name and work email address.');
      return;
    }

    setSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: clientName.trim(),
          clientEmail: clientEmail.trim(),
          projectNotes: projectNotes.trim(),
          platformName,
          dateKey: selectedDateKey,
          timeSlot: selectedSlot,
          timezone,
        }),
      });

      const data = await res.json();

      if (res.status === 409) {
        await loadBookedSlots();
        setErrorMessage(
          data.error ||
            'This time slot was just booked by someone else. Please pick another open time.'
        );
        return;
      }

      if (!res.ok) {
        throw new Error(data.error || 'Failed to schedule consultation.');
      }

      setConfirmedBooking(data.booking);
      await loadBookedSlots();
    } catch (err: any) {
      setErrorMessage(err.message || 'An error occurred while booking.');
    } finally {
      setSubmitting(false);
    }
  };

  const inviteInput = confirmedBooking
    ? {
        bookingCode: confirmedBooking.bookingCode,
        title: `${confirmedBooking.platformName} Consultation — MAULI WEB CO.`,
        description: `Strategy call with ${confirmedBooking.consultantName}.${
          confirmedBooking.projectNotes
            ? ` Project Notes: ${confirmedBooking.projectNotes}`
            : ''
        }`,
        meetingLink: confirmedBooking.meetingLink,
        dateKey: confirmedBooking.dateKey,
        timeSlot: confirmedBooking.timeSlot,
        durationMinutes: confirmedBooking.durationMinutes,
        timezone: confirmedBooking.timezone,
        organizerName: confirmedBooking.consultantName,
      }
    : null;

  return (
    <div className="w-full">
      <div className="bg-white text-[#151515] rounded-3xl border border-neutral-200/90 shadow-2xl overflow-hidden max-w-5xl mx-auto">
        {confirmedBooking && inviteInput ? (
          /* Confirmation Success View with Real Google Calendar & .ics Invite */
          <div className="p-8 sm:p-14 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2 max-w-lg mx-auto">
              <span className="text-xs font-mono uppercase tracking-widest text-emerald-600 font-bold block">
                Reservation Confirmed &bull; {confirmedBooking.bookingCode}
              </span>
              <h3 className="text-3xl font-heading font-black text-[#151515]">
                You&apos;re All Set, {confirmedBooking.clientName}!
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Your session with <strong>{confirmedBooking.consultantName}</strong> is locked in. Save it directly to your calendar below or open the meeting room when it&apos;s time.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-200/80 max-w-md mx-auto text-left space-y-2.5 text-xs font-mono text-neutral-700">
              <div className="flex items-center justify-between pb-2 border-b border-neutral-200">
                <span className="text-neutral-500">Service:</span>
                <strong className="text-[#151515]">
                  {confirmedBooking.platformName}
                </strong>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-neutral-200">
                <span className="text-neutral-500">Scheduled Date:</span>
                <strong className="text-[#151515]">
                  {confirmedBooking.dateKey}
                </strong>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-neutral-200">
                <span className="text-neutral-500">Time &amp; Zone:</span>
                <strong className="text-[#151515]">
                  {formatSlot(confirmedBooking.timeSlot, is24h)} (
                  {confirmedBooking.timezone})
                </strong>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-neutral-500">Meeting Room:</span>
                <a
                  href={confirmedBooking.meetingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-emerald-700 hover:underline"
                >
                  <Video className="w-3.5 h-3.5" />
                  <span>{consultant.meetingPlatformLabel}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Real Calendar Invite & Meeting Actions */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <a
                href={buildGoogleCalendarUrl(inviteInput)}
                target="_blank"
                rel="noopener noreferrer"
                className={`px-5 py-3 rounded-xl font-heading font-black text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-md transition-all ${confirmBtnStyle}`}
              >
                <CalendarIcon className="w-4 h-4" />
                <span>Add to Google Calendar</span>
              </a>

              <button
                type="button"
                onClick={() => downloadIcsInvite(inviteInput)}
                className="px-5 py-3 rounded-xl bg-neutral-100 hover:bg-neutral-200 border border-neutral-300 text-[#151515] font-heading font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download .ics Invite</span>
              </button>

              <a
                href={confirmedBooking.meetingLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 font-heading font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
              >
                <Video className="w-4 h-4" />
                <span>Open Meeting Link</span>
              </a>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setConfirmedBooking(null);
                  setShowBookingForm(false);
                  setClientName('');
                  setClientEmail('');
                  setProjectNotes('');
                }}
                className="text-xs font-mono text-neutral-500 hover:text-black underline uppercase tracking-wider"
              >
                Schedule Another Meeting Slot
              </button>
            </div>
          </div>
        ) : (
          /* 3-Column Cal.com Style Widget (Responsive on Mobile / Tablet md / Desktop lg) */
          <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 lg:divide-x divide-neutral-200/80">
            {/* 1. LEFT PANEL: Dynamic Host Profile from Admin Settings */}
            <div className="md:col-span-5 lg:col-span-4 p-5 sm:p-8 flex flex-col justify-between space-y-6 lg:space-y-8 md:border-r lg:border-r-0 border-neutral-200/80">
              <div className="space-y-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-neutral-200 shadow-sm bg-neutral-900">
                  {consultant.avatarUrl ? (
                    <img
                      src={consultant.avatarUrl}
                      alt={consultant.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white font-bold">
                      {consultant.name?.charAt(0) || 'M'}
                    </div>
                  )}
                </div>

                <div className="space-y-1">
                  <span className="text-xs text-neutral-600 font-semibold block">
                    {consultant.name}
                  </span>
                  {consultant.role && (
                    <span className="text-[11px] text-neutral-400 font-mono block">
                      {consultant.role}
                    </span>
                  )}
                  <h3 className="text-xl sm:text-2xl font-heading font-black text-[#151515] tracking-tight leading-snug pt-1">
                    {platformName} Consultation
                  </h3>
                </div>

                <div className="flex items-center gap-2 text-sm text-neutral-600 font-medium">
                  <Clock className="w-4 h-4 text-neutral-400" />
                  <span>{consultant.meetingDurationMinutes || 20}m</span>
                </div>

                <div className="flex items-center gap-2.5 text-sm text-neutral-700 font-medium">
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                    <path fill="#00832d" d="M0 16.5V22h5.5l3.5-3.5L5.5 15H0v1.5z" />
                    <path
                      fill="#0066da"
                      d="M22 0H2C.9 0 0 .9 0 2v14.5h5.5L9 13V5.5L5.5 2H22V0z"
                    />
                    <path
                      fill="#e51c23"
                      d="M22 22c1.1 0 2-.9 2-2V7.5l-5 4v7h-3.5l-2.5 3.5H22z"
                    />
                    <path
                      fill="#ffba00"
                      d="M19 7.5V2c0-1.1-.9-2-2-2h-3.5l-2.5 3.5L14.5 9 19 7.5z"
                    />
                  </svg>
                  <span>{consultant.meetingPlatformLabel || 'Google Meet'}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-100">
                <div className="flex items-center gap-2 text-xs text-neutral-600 font-medium">
                  <Globe className="w-3.5 h-3.5 text-neutral-400" />
                  <select
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    className="bg-transparent border-none text-xs font-medium text-neutral-700 hover:text-black focus:outline-none cursor-pointer"
                  >
                    <option value="Asia/Dhaka">Asia/Dhaka</option>
                    <option value="America/New_York">America/New_York (EST)</option>
                    <option value="Europe/London">Europe/London (GMT)</option>
                    <option value="Asia/Dubai">Asia/Dubai (GST)</option>
                    <option value="America/Los_Angeles">
                      America/Los_Angeles (PST)
                    </option>
                  </select>
                </div>
              </div>
            </div>

            {/* 2. MIDDLE PANEL: Dynamic Monthly Calendar */}
            <div className="md:col-span-7 lg:col-span-5 p-5 sm:p-8 space-y-5 sm:space-y-6">
              <div className="flex items-center justify-between">
                <h4 className="text-base font-heading font-black text-[#151515]">
                  {monthName}{' '}
                  <span className="font-normal text-neutral-500">
                    {currentYear}
                  </span>
                </h4>
                <div className="flex items-center gap-1 text-neutral-600">
                  <button
                    type="button"
                    onClick={prevMonth}
                    disabled={isCurrentOrBeforeThisMonth}
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                      isCurrentOrBeforeThisMonth
                        ? 'text-neutral-300 cursor-not-allowed'
                        : 'hover:bg-neutral-100'
                    }`}
                    aria-label="Previous Month"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextMonth}
                    className="w-7 h-7 rounded-full hover:bg-neutral-100 flex items-center justify-center transition-colors"
                    aria-label="Next Month"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center">
                {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((day) => (
                  <span
                    key={day}
                    className="text-[10px] font-mono font-bold text-neutral-400 tracking-wider"
                  >
                    {day}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1.5 text-center">
                {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                  <div key={`empty-${i}`} className="h-9" />
                ))}

                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const dayNum = i + 1;
                  const cellDateKey = `${currentYear}-${pad2(
                    currentMonth + 1
                  )}-${pad2(dayNum)}`;
                  const isSelected = selectedDay === dayNum;
                  const isToday = cellDateKey === todayDateKey;
                  const isPast = cellDateKey < todayDateKey;

                  return (
                    <button
                      key={`day-${dayNum}`}
                      type="button"
                      disabled={isPast}
                      onClick={() => {
                        setSelectedDay(dayNum);
                        setShowBookingForm(false);
                      }}
                      className={`h-9 w-9 mx-auto rounded-xl flex flex-col items-center justify-center text-xs font-semibold relative transition-all ${
                        isSelected
                          ? selectedDayStyle
                          : isPast
                          ? 'text-neutral-300 cursor-not-allowed'
                          : 'text-neutral-700 hover:bg-neutral-100 hover:text-black'
                      }`}
                    >
                      <span>{dayNum}</span>
                      {isToday && !isSelected && (
                        <span
                          className={`w-1 h-1 rounded-full ${dotColor} absolute bottom-1`}
                        />
                      )}
                    </button>
                  );
                })}

                {Array.from({
                  length: (7 - ((firstDayOfWeek + daysInMonth) % 7)) % 7,
                }).map((_, i) => (
                  <div
                    key={`next-${i}`}
                    className="h-9 w-9 mx-auto rounded-xl flex items-center justify-center text-xs text-neutral-300 font-medium"
                  >
                    <span>{i + 1}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. RIGHT PANEL: Time Slots with Double-Booking Protection */}
            <div className="md:col-span-12 lg:col-span-3 p-5 sm:p-8 space-y-4 md:border-t lg:border-t-0 border-neutral-200/80">
              <div className="flex items-center justify-between">
                <span className="text-sm font-heading font-black text-[#151515]">
                  {formattedSelectedDateHeader}
                </span>

                <div className="flex items-center p-0.5 rounded-lg bg-neutral-100 text-[11px] font-mono border border-neutral-200">
                  <button
                    type="button"
                    onClick={() => setIs24h(false)}
                    className={`px-2 py-0.5 rounded-md transition-all ${
                      !is24h
                        ? 'bg-white text-black font-bold shadow-xs'
                        : 'text-neutral-500 hover:text-black'
                    }`}
                  >
                    12h
                  </button>
                  <button
                    type="button"
                    onClick={() => setIs24h(true)}
                    className={`px-2 py-0.5 rounded-md transition-all ${
                      is24h
                        ? 'bg-white text-black font-bold shadow-xs'
                        : 'text-neutral-500 hover:text-black'
                    }`}
                  >
                    24h
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-1 gap-2 lg:max-h-[340px] lg:overflow-y-auto lg:pr-1">
                {rawSlots.map((slot) => {
                  const unavailableReason = isSlotUnavailable(slot);
                  const isDisabled = Boolean(unavailableReason);
                  const isSelected = !isDisabled && selectedSlot === slot;
                  const label = formatSlot(slot, is24h);

                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={isDisabled}
                      onClick={() => handleSlotSelect(slot)}
                      className={`w-full py-2.5 px-3 rounded-xl border text-sm font-medium transition-all text-center flex items-center justify-center gap-2 ${
                        isDisabled
                          ? 'border-neutral-100 bg-neutral-50 text-neutral-300 cursor-not-allowed line-through'
                          : isSelected
                          ? slotActiveStyle
                          : 'border-neutral-200 hover:border-neutral-900 text-neutral-800 hover:bg-neutral-50'
                      }`}
                    >
                      <span>{label}</span>
                      {unavailableReason === 'booked' && (
                        <span className="text-[9px] font-mono uppercase no-underline px-1.5 py-0.5 rounded bg-neutral-200 text-neutral-500">
                          Booked
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* 4. EXPANDABLE BOOKING CONFIRMATION FORM */}
        {showBookingForm && !confirmedBooking && (
          <div className="border-t border-neutral-200 bg-neutral-50/80 p-6 sm:p-8 animate-in slide-in-from-top-4 duration-300">
            <div className="max-w-2xl mx-auto space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-neutral-200">
                <div>
                  <h4 className="text-lg font-heading font-black text-[#151515]">
                    Confirm Your Strategy Session
                  </h4>
                  <p className="text-xs text-neutral-600">
                    Meeting slot:{' '}
                    <strong>
                      {monthName} {selectedDay}, {currentYear}
                    </strong>{' '}
                    at <strong>{formatSlot(selectedSlot, is24h)}</strong> (
                    {timezone})
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-mono font-bold shrink-0">
                  <Video className="w-3.5 h-3.5" />
                  <span>{consultant.meetingPlatformLabel || 'Google Meet'} Video Link</span>
                </div>
              </div>

              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-mono uppercase font-bold text-neutral-600 block">
                      Your Full Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="e.g. Alex Morgan"
                        className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-xs text-[#151515] placeholder:text-neutral-400 focus:outline-none focus:border-black transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-mono uppercase font-bold text-neutral-600 block">
                      Work Email *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        required
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-xs text-[#151515] placeholder:text-neutral-400 focus:outline-none focus:border-black transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-mono uppercase font-bold text-neutral-600 block">
                    Project Goals / Scope Notes (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={projectNotes}
                    onChange={(e) => setProjectNotes(e.target.value)}
                    placeholder="Briefly describe what you'd like to build or discuss in this session..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-xs text-[#151515] placeholder:text-neutral-400 focus:outline-none focus:border-black transition-colors resize-none"
                  />
                </div>

                {errorMessage && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs">
                    {errorMessage}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                  <span className="text-[11px] text-neutral-500 font-mono">
                    Zero obligations &bull; Google Calendar &amp; .ics invite included
                  </span>

                  <button
                    type="submit"
                    disabled={submitting}
                    className={`w-full sm:w-auto px-6 py-3 rounded-xl font-heading font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md ${confirmBtnStyle}`}
                  >
                    {submitting ? (
                      <span>Scheduling Call...</span>
                    ) : (
                      <>
                        <span>Confirm Consultation</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

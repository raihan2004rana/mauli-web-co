'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { 
  Clock, 
  Video, 
  Globe, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  Calendar as CalendarIcon, 
  Sparkles,
  ArrowRight,
  Send,
  User,
  Mail,
  FileText
} from 'lucide-react';

interface PlatformScheduleCalendarProps {
  platformName: string;
  themeColor?: string;
  themeBg?: string;
  buttonClass?: string;
}

export const PlatformScheduleCalendar: React.FC<PlatformScheduleCalendarProps> = ({
  platformName,
  themeColor = '#0000FF',
  themeBg,
  buttonClass,
}) => {
  // Current view month (defaulting to November 2026 to match reference screenshot)
  const [viewDate, setViewDate] = useState(() => new Date(2026, 10, 1)); // 10 = November
  const [selectedDay, setSelectedDay] = useState<number>(30); // 30th selected by default
  const [selectedSlot, setSelectedSlot] = useState<string>('16:30');
  const [is24h, setIs24h] = useState<boolean>(true);
  const [timezone, setTimezone] = useState<string>('Asia/Dhaka');
  const [showBookingForm, setShowBookingForm] = useState<boolean>(false);

  // Form submission states
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [projectNotes, setProjectNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Time slots matching reference screenshot
  const rawSlots = ['16:30', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '22:30', '23:00'];

  const isWix = (platformName || '').toLowerCase().includes('wix');
  const isSquarespace = (platformName || '').toLowerCase().includes('squarespace');
  const isCustom = (platformName || '').toLowerCase().includes('custom') || (platformName || '').toLowerCase().includes('next');

  const selectedDayStyle = isWix
    ? 'bg-[#151515] text-[#CCFF00] shadow-md font-black scale-105'
    : isSquarespace
    ? 'bg-[#151515] text-[#FFFF00] shadow-md font-black scale-105'
    : 'bg-[#0000FF] text-white shadow-md font-bold scale-105';

  const dotColor = isWix
    ? 'bg-[#151515]'
    : isSquarespace
    ? 'bg-[#151515]'
    : 'bg-[#0000FF]';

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

  const formatSlot = (slot: string, is24: boolean) => {
    if (is24) return slot;
    const [hStr, mStr] = slot.split(':');
    let h = parseInt(hStr, 10);
    const ampm = h >= 12 ? 'pm' : 'am';
    h = h % 12 || 12;
    return `${h}:${mStr} ${ampm}`;
  };

  // Month navigation
  const prevMonth = () => {
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };
  const nextMonth = () => {
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const currentYear = viewDate.getFullYear();
  const currentMonth = viewDate.getMonth();
  const monthName = viewDate.toLocaleString('en-US', { month: 'long' });

  // Calculation of calendar days
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay(); // 0 is Sun

  // Calculate day name suffix (e.g. 30th, 1st, 2nd, 3rd)
  const getDaySuffix = (d: number) => {
    if (d > 3 && d < 21) return 'th';
    switch (d % 10) {
      case 1: return 'st';
      case 2: return 'nd';
      case 3: return 'rd';
      default: return 'th';
    }
  };

  const selectedDateObj = new Date(currentYear, currentMonth, selectedDay);
  const weekdayShort = selectedDateObj.toLocaleDateString('en-US', { weekday: 'short' });
  const formattedSelectedDateHeader = `${weekdayShort} ${selectedDay}${getDaySuffix(selectedDay)}`;

  const handleSlotSelect = (slot: string) => {
    setSelectedSlot(slot);
    setShowBookingForm(true);
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientEmail.trim()) {
      setErrorMessage('Please enter your full name and email address.');
      return;
    }

    setSubmitting(true);
    setErrorMessage(null);

    const formattedMeetingDate = `${monthName} ${selectedDay}, ${currentYear}`;
    const formattedMeetingTime = formatSlot(selectedSlot, is24h);

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: clientName,
          email: clientEmail,
          company: `${platformName} Client Consultation`,
          websiteType: `${platformName} Video Strategy Call`,
          preferredPlatform: platformName,
          budgetRange: '$2,500 – $5,000 USD',
          deadline: 'Within 2-4 weeks',
          description: `Scheduled 20m Consultation for ${formattedMeetingDate} at ${formattedMeetingTime} (${timezone}) via Google Meet. Scope & Notes: ${projectNotes || 'No additional notes provided.'}`,
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to record consultation reservation.');
      }

      setConfirmed(true);
    } catch (err: any) {
      setErrorMessage(err.message || 'An error occurred while booking.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full">
      {/* The White Cal.com / Lighthouse Consultation Card */}
      <div className="bg-white text-[#151515] rounded-3xl border border-neutral-200/90 shadow-2xl overflow-hidden max-w-5xl mx-auto">
        
        {confirmed ? (
          /* Confirmation Success View */
          <div className="p-8 sm:p-14 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2 max-w-lg mx-auto">
              <span className="text-xs font-mono uppercase tracking-widest text-emerald-600 font-bold block">
                Meeting Confirmed
              </span>
              <h3 className="text-3xl font-heading font-black text-[#151515]">
                You&apos;re All Set, {clientName}!
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                A calendar invitation and Google Meet conference room link have been sent to <strong>{clientEmail}</strong>.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-200/80 max-w-md mx-auto text-left space-y-2 text-xs font-mono text-neutral-700">
              <div className="flex items-center justify-between pb-2 border-b border-neutral-200">
                <span className="text-neutral-500">Service:</span>
                <strong className="text-[#151515]">{platformName} Discovery Call</strong>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-neutral-200">
                <span className="text-neutral-500">Scheduled Date:</span>
                <strong className="text-[#151515]">{monthName} {selectedDay}, {currentYear}</strong>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-neutral-200">
                <span className="text-neutral-500">Time &amp; Format:</span>
                <strong className="text-[#151515]">{formatSlot(selectedSlot, is24h)} ({timezone})</strong>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-neutral-500">Platform:</span>
                <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                  <Video className="w-3.5 h-3.5" />
                  Google Meet (20m)
                </span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setConfirmed(false);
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
          /* 3-Column Widget Matching Screenshot */
          <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-neutral-200/80">
            
            {/* 1. LEFT PANEL: Host, Meeting Title, Duration & Meeting Platform */}
            <div className="md:col-span-4 p-6 sm:p-8 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                {/* Host Avatar */}
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-neutral-200 shadow-sm bg-neutral-900">
                  <Image
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
                    alt="Agency Principal"
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="space-y-1">
                  <span className="text-xs text-neutral-500 font-medium block">
                    Sam Harrison
                  </span>
                  <h3 className="text-xl sm:text-2xl font-heading font-black text-[#151515] tracking-tight leading-snug">
                    {platformName} Consultation
                  </h3>
                </div>

                {/* Duration */}
                <div className="flex items-center gap-2 text-sm text-neutral-600 font-medium">
                  <Clock className="w-4 h-4 text-neutral-400" />
                  <span>20m</span>
                </div>

                {/* Platform: Google Meet */}
                <div className="flex items-center gap-2.5 text-sm text-neutral-700 font-medium">
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                    <path fill="#00832d" d="M0 16.5V22h5.5l3.5-3.5L5.5 15H0v1.5z" />
                    <path fill="#0066da" d="M22 0H2C.9 0 0 .9 0 2v14.5h5.5L9 13V5.5L5.5 2H22V0z" />
                    <path fill="#e51c23" d="M22 22c1.1 0 2-.9 2-2V7.5l-5 4v7h-3.5l-2.5 3.5H22z" />
                    <path fill="#ffba00" d="M19 7.5V2c0-1.1-.9-2-2-2h-3.5l-2.5 3.5L14.5 9 19 7.5z" />
                  </svg>
                  <span>Google Meet</span>
                </div>
              </div>

              {/* Timezone Selector */}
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
                    <option value="America/Los_Angeles">America/Los_Angeles (PST)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* 2. MIDDLE PANEL: Monthly Interactive Calendar */}
            <div className="md:col-span-5 p-6 sm:p-8 space-y-6">
              {/* Month Header with < > Controls */}
              <div className="flex items-center justify-between">
                <h4 className="text-base font-heading font-black text-[#151515]">
                  {monthName} <span className="font-normal text-neutral-500">{currentYear}</span>
                </h4>
                <div className="flex items-center gap-1 text-neutral-600">
                  <button
                    type="button"
                    onClick={prevMonth}
                    className="w-7 h-7 rounded-full hover:bg-neutral-100 flex items-center justify-center transition-colors"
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

              {/* Weekday Row Header */}
              <div className="grid grid-cols-7 gap-1 text-center">
                {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((day) => (
                  <span key={day} className="text-[10px] font-mono font-bold text-neutral-400 tracking-wider">
                    {day}
                  </span>
                ))}
              </div>

              {/* Days Grid */}
              <div className="grid grid-cols-7 gap-1.5 text-center">
                {/* Empty cells for first day offset */}
                {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                  <div key={`empty-${i}`} className="h-9" />
                ))}

                {/* Month Days */}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const dayNum = i + 1;
                  const isSelected = selectedDay === dayNum;
                  const isToday = dayNum === 28; // Nov 28 indicator dot as in screenshot
                  const isPast = dayNum < 28 && currentMonth === 10 && currentYear === 2026;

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
                        <span className={`w-1 h-1 rounded-full ${dotColor} absolute bottom-1`} />
                      )}
                    </button>
                  );
                })}

                {/* Next Month Overflow Preview (e.g. Dec 1, 2, 3, 4 like screenshot) */}
                {Array.from({ length: (7 - ((firstDayOfWeek + daysInMonth) % 7)) % 7 }).map((_, i) => (
                  <div
                    key={`next-${i}`}
                    className="h-9 w-9 mx-auto rounded-xl flex items-center justify-center text-xs text-neutral-300 font-medium"
                  >
                    <span>{i + 1}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. RIGHT PANEL: Time Slots & 12h/24h Switch */}
            <div className="md:col-span-3 p-6 sm:p-8 space-y-4">
              {/* Header with Date & Toggle */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-heading font-black text-[#151515]">
                  {formattedSelectedDateHeader}
                </span>

                {/* 12h / 24h Toggle */}
                <div className="flex items-center p-0.5 rounded-lg bg-neutral-100 text-[11px] font-mono border border-neutral-200">
                  <button
                    type="button"
                    onClick={() => setIs24h(false)}
                    className={`px-2 py-0.5 rounded-md transition-all ${
                      !is24h ? 'bg-white text-black font-bold shadow-xs' : 'text-neutral-500 hover:text-black'
                    }`}
                  >
                    12h
                  </button>
                  <button
                    type="button"
                    onClick={() => setIs24h(true)}
                    className={`px-2 py-0.5 rounded-md transition-all ${
                      is24h ? 'bg-white text-black font-bold shadow-xs' : 'text-neutral-500 hover:text-black'
                    }`}
                  >
                    24h
                  </button>
                </div>
              </div>

              {/* Time Slots Vertical Stack */}
              <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
                {rawSlots.map((slot) => {
                  const isSelected = selectedSlot === slot;
                  const label = formatSlot(slot, is24h);

                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => handleSlotSelect(slot)}
                      className={`w-full py-2.5 px-3 rounded-xl border text-sm font-medium transition-all text-center flex items-center justify-center ${
                        isSelected
                          ? slotActiveStyle
                          : 'border-neutral-200 hover:border-neutral-900 text-neutral-800 hover:bg-neutral-50'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

          </div>
        )}

        {/* 4. EXPANDABLE BOOKING CONFIRMATION FORM (Appears upon slot click) */}
        {showBookingForm && !confirmed && (
          <div className="border-t border-neutral-200 bg-neutral-50/80 p-6 sm:p-8 animate-in slide-in-from-top-4 duration-300">
            <div className="max-w-2xl mx-auto space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-neutral-200">
                <div>
                  <h4 className="text-lg font-heading font-black text-[#151515]">
                    Confirm Your Strategy Session
                  </h4>
                  <p className="text-xs text-neutral-600">
                    Meeting slot: <strong>{monthName} {selectedDay}, {currentYear}</strong> at <strong>{formatSlot(selectedSlot, is24h)}</strong> ({timezone})
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-mono font-bold shrink-0">
                  <Video className="w-3.5 h-3.5" />
                  <span>Google Meet Video Link</span>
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
                    placeholder="Briefly describe what you'd like to build or discuss in this 20-minute session..."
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
                    🔒 Zero obligations &bull; Google Meet invite generated automatically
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

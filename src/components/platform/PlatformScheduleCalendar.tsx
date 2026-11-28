'use client';

import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, CheckCircle2, Send, Sparkles } from 'lucide-react';

interface PlatformScheduleCalendarProps {
  platformName: string;
  themeColor: string;
  themeBg: string;
  buttonClass: string;
}

export const PlatformScheduleCalendar: React.FC<PlatformScheduleCalendarProps> = ({
  platformName,
  themeColor,
  themeBg,
  buttonClass,
}) => {
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('02:00 PM EST');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Generate the next 7 business dates
  const availableDates: { dayName: string; dayNumber: number; dateStr: string }[] = [];
  const today = new Date();
  let count = 0;
  let dayOffset = 1;

  while (count < 7) {
    const nextDate = new Date();
    nextDate.setDate(today.getDate() + dayOffset);
    const dayOfWeek = nextDate.getDay();
    // Monday to Friday
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      availableDates.push({
        dayName: nextDate.toLocaleDateString('en-US', { weekday: 'short' }),
        dayNumber: nextDate.getDate(),
        dateStr: nextDate.toISOString().split('T')[0],
      });
      count++;
    }
    dayOffset++;
  }

  // Pre-select first date
  if (!selectedDate && availableDates.length > 0) {
    setSelectedDate(availableDates[0].dateStr);
  }

  const timeSlots = ['10:00 AM EST', '01:30 PM EST', '03:00 PM EST', '04:30 PM EST'];

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      setError('Please provide your name and email address.');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          company: `${platformName} Consultation`,
          websiteType: `${platformName} Dedicated Discovery Call`,
          preferredPlatform: platformName,
          budgetRange: '$2,500 – $5,000 USD',
          deadline: 'Within 2-4 weeks',
          description: `Scheduled Strategy Session for ${selectedDate} at ${selectedTime}. Scope Notes: ${description || 'No additional notes provided.'}`,
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to record consultation booking.');
      }

      setSubmitted(true);
    } catch (err: any) {
      setError(err.message || 'An error occurred while booking.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-3xl border border-white/20 p-6 sm:p-8 backdrop-blur-md shadow-2xl relative overflow-hidden bg-black/25">
      <div className="max-w-xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-white/10 border border-white/15 text-white">
            <CalendarIcon className="w-3.5 h-3.5" style={{ color: themeColor }} />
            <span>Dedicated Strategy Session</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-heading font-black text-white">
            Schedule Your {platformName} Call
          </h3>
          <p className="text-xs sm:text-sm text-white/70">
            Select a preferred consultation slot with our senior technical architects. 100% confidential, zero sales pressure.
          </p>
        </div>

        {submitted ? (
          <div className="p-8 rounded-2xl bg-white/10 border border-white/20 text-center space-y-4 animate-in fade-in">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-heading font-bold text-white">
              Consultation Scheduled!
            </h4>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-md mx-auto">
              Thank you, <strong>{name}</strong>. We have reserved your <strong>{platformName}</strong> session for <strong>{selectedDate}</strong> at <strong>{selectedTime}</strong>. A calendar invite and Google Meet link have been dispatched to <strong>{email}</strong>.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="text-xs font-mono underline text-white/60 hover:text-white"
            >
              Book another slot
            </button>
          </div>
        ) : (
          <form onSubmit={handleBooking} className="space-y-6">
            
            {/* Step 1: Select Date */}
            <div className="space-y-2">
              <label className="text-xs font-mono uppercase tracking-wider text-white/80 block">
                1. Select Available Date:
              </label>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                {availableDates.map((d) => {
                  const isSelected = selectedDate === d.dateStr;
                  return (
                    <button
                      key={d.dateStr}
                      type="button"
                      onClick={() => setSelectedDate(d.dateStr)}
                      className={`p-2.5 rounded-xl text-center border transition-all ${
                        isSelected
                          ? 'bg-white text-black font-bold border-white shadow-lg scale-105'
                          : 'bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:border-white/20'
                      }`}
                    >
                      <span className="block text-[10px] font-mono uppercase">{d.dayName}</span>
                      <span className="block text-base font-heading font-bold">{d.dayNumber}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Select Time Slot */}
            <div className="space-y-2">
              <label className="text-xs font-mono uppercase tracking-wider text-white/80 block">
                2. Select Preferred Time Slot:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {timeSlots.map((time) => {
                  const isSelected = selectedTime === time;
                  return (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setSelectedTime(time)}
                      className={`py-2 px-3 rounded-xl text-xs font-mono border transition-all flex items-center justify-center gap-1.5 ${
                        isSelected
                          ? 'bg-white text-black font-bold border-white shadow-md'
                          : 'bg-white/5 border-white/10 text-white/80 hover:bg-white/10'
                      }`}
                    >
                      <Clock className="w-3 h-3" />
                      <span>{time}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Contact Details */}
            <div className="space-y-3 pt-2 border-t border-white/10">
              <label className="text-xs font-mono uppercase tracking-wider text-white/80 block">
                3. Your Coordinates & Requirements:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Your Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-xs placeholder:text-white/40 focus:outline-none focus:border-white transition-colors"
                />
                <input
                  type="email"
                  required
                  placeholder="Work Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-xs placeholder:text-white/40 focus:outline-none focus:border-white transition-colors"
                />
              </div>

              <textarea
                rows={2}
                placeholder="Brief project goals, target launch date, or reference links (optional)..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-xs placeholder:text-white/40 focus:outline-none focus:border-white transition-colors resize-none"
              />
            </div>

            {error && (
              <div className="text-xs text-rose-300 bg-rose-950/50 p-2.5 rounded-xl border border-rose-500/30">
                {error}
              </div>
            )}

            {/* Submit Action */}
            <button
              type="submit"
              disabled={submitting}
              className={`w-full py-3.5 px-6 rounded-xl font-heading font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-xl ${buttonClass}`}
            >
              {submitting ? (
                <span>Locking Schedule...</span>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Confirm {platformName} Discovery Session</span>
                </>
              )}
            </button>

            <div className="text-center">
              <span className="text-[11px] text-white/50">
                🔒 Free 30-minute technical evaluation. No credit card required.
              </span>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};

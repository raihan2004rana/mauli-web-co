export interface CalendarInviteInput {
  bookingCode: string;
  title: string;
  description: string;
  meetingLink: string;
  dateKey: string; // YYYY-MM-DD
  timeSlot: string; // HH:mm
  durationMinutes: number;
  timezone: string;
  organizerName?: string;
}

const pad2 = (n: number) => String(n).padStart(2, '0');

function computeStartEndStrings(dateKey: string, timeSlot: string, durationMinutes: number) {
  const [yearStr, monthStr, dayStr] = dateKey.split('-');
  const [hourStr, minStr] = timeSlot.split(':');

  const startHour = parseInt(hourStr, 10);
  const startMin = parseInt(minStr, 10);
  const totalEndMinutes = startHour * 60 + startMin + durationMinutes;

  // Handle simple day rollover using UTC date arithmetic purely for calendar formatting
  const baseDate = new Date(
    Date.UTC(parseInt(yearStr, 10), parseInt(monthStr, 10) - 1, parseInt(dayStr, 10), startHour, startMin)
  );
  const endDate = new Date(baseDate.getTime() + durationMinutes * 60 * 1000);

  const startCompact = `${yearStr}${monthStr}${dayStr}T${pad2(startHour)}${pad2(startMin)}00`;
  const endCompact = `${endDate.getUTCFullYear()}${pad2(endDate.getUTCMonth() + 1)}${pad2(
    endDate.getUTCDate()
  )}T${pad2(endDate.getUTCHours())}${pad2(endDate.getUTCMinutes())}00`;

  void totalEndMinutes;
  return { startCompact, endCompact };
}

export function buildGoogleCalendarUrl(input: CalendarInviteInput): string {
  const { startCompact, endCompact } = computeStartEndStrings(
    input.dateKey,
    input.timeSlot,
    input.durationMinutes
  );

  const fullDetails = `${input.description}\n\nMeeting Link: ${input.meetingLink}\nBooking Reference: ${input.bookingCode}`;

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: input.title,
    dates: `${startCompact}/${endCompact}`,
    ctz: input.timezone,
    details: fullDetails,
    location: input.meetingLink,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

export function buildIcsContent(input: CalendarInviteInput): string {
  const { startCompact, endCompact } = computeStartEndStrings(
    input.dateKey,
    input.timeSlot,
    input.durationMinutes
  );

  const nowStamp = new Date()
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//MAULI WEB CO.//Consultation Scheduler//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${input.bookingCode}@mauliweb.co`,
    `DTSTAMP:${nowStamp}`,
    `DTSTART;TZID=${input.timezone}:${startCompact}`,
    `DTEND;TZID=${input.timezone}:${endCompact}`,
    `SUMMARY:${escapeIcsText(input.title)}`,
    `DESCRIPTION:${escapeIcsText(`${input.description}\n\nJoin Meeting: ${input.meetingLink}\nRef: ${input.bookingCode}`)}`,
    `LOCATION:${escapeIcsText(input.meetingLink)}`,
    `URL:${input.meetingLink}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return lines.join('\r\n');
}

export function downloadIcsInvite(input: CalendarInviteInput): void {
  const ics = buildIcsContent(input);
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `mauli-consultation-${input.bookingCode.toLowerCase()}.ics`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

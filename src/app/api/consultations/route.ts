import { NextRequest, NextResponse } from 'next/server';
import { getCollection } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';
import { ensureDbSeeded } from '@/lib/seed';
import { INITIAL_SETTINGS } from '@/lib/seed-data';
import { consultationBookingSchema } from '@/lib/validations';
import { ConsultationBooking } from '@/lib/types';

function mapPlatformToCanonical(
  platformName: string
): 'Custom Development' | 'Wix' | 'Squarespace' | 'Not Sure — Recommend the Best Platform' {
  const lower = (platformName || '').toLowerCase();
  if (lower.includes('wix')) return 'Wix';
  if (lower.includes('square')) return 'Squarespace';
  if (lower.includes('custom') || lower.includes('next')) return 'Custom Development';
  return 'Not Sure — Recommend the Best Platform';
}

export async function GET(req: NextRequest) {
  try {
    await ensureDbSeeded();
    const { searchParams } = new URL(req.url);
    const mode = searchParams.get('mode');
    const col = await getCollection('consultations');

    // Public anonymized slot-availability query (no client PII exposed)
    if (mode === 'booked-slots') {
      const dateKey = searchParams.get('date');
      const filter: Record<string, any> = { status: { $ne: 'Cancelled' } };
      if (dateKey) {
        filter.dateKey = dateKey;
      }

      const activeBookings = await col.find(filter);
      const bookedSlots = activeBookings.map((b: ConsultationBooking) => ({
        dateKey: b.dateKey,
        timeSlot: b.timeSlot,
      }));

      return NextResponse.json({ success: true, bookedSlots });
    }

    // Full consultations list requires admin authentication
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized. Admin credentials required.' },
        { status: 401 }
      );
    }

    const status = searchParams.get('status');
    const filter: Record<string, any> = {};
    if (status && status !== 'All') {
      filter.status = status;
    }

    const bookings = await col.find(filter, { sort: { createdAt: -1 } });
    return NextResponse.json({ success: true, consultations: bookings });
  } catch (error) {
    console.error('Error fetching consultations:', error);
    return NextResponse.json(
      { error: 'Failed to retrieve consultation bookings' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await ensureDbSeeded();
    const body = await req.json();
    const parseResult = consultationBookingSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        {
          error: 'Please check your name, email, and selected slot.',
          details: parseResult.error.format(),
        },
        { status: 400 }
      );
    }

    const data = parseResult.data;

    // Prevent booking dates older than yesterday UTC (allows global timezones gracefully)
    const now = new Date();
    const minAllowedDate = new Date(now.getTime() - 24 * 60 * 60 * 1000)
      .toISOString()
      .slice(0, 10);
    if (data.dateKey < minAllowedDate) {
      return NextResponse.json(
        { error: 'Selected date has already passed. Please choose an upcoming date.' },
        { status: 400 }
      );
    }

    const consultationsCol = await getCollection('consultations');

    // Double-booking protection: ensure dateKey + timeSlot is not actively reserved
    const conflicts = await consultationsCol.find({
      dateKey: data.dateKey,
      timeSlot: data.timeSlot,
      status: { $ne: 'Cancelled' },
    });

    if (conflicts.length > 0) {
      return NextResponse.json(
        {
          error:
            'This time slot has already been booked. Please select another available time.',
        },
        { status: 409 }
      );
    }

    // Load agency consultant profile from settings
    const settingsCol = await getCollection('settings');
    const settingsRecord = await settingsCol.findOne({ key: 'main_settings' });
    const consultant = {
      ...INITIAL_SETTINGS.consultantProfile!,
      ...(settingsRecord?.value?.consultantProfile || {}),
    };

    const canonicalPlatform = mapPlatformToCanonical(data.platformName);
    const bookingCode = `CALL-${Math.floor(1000 + Math.random() * 9000)}`;
    const timestamp = new Date().toISOString();

    // Also record a linked lead entry in CRM inquiries so leads stay unified
    const inquiriesCol = await getCollection('inquiries');
    const inquiryPayload = {
      name: data.clientName,
      email: data.clientEmail,
      company: `Consultation (${bookingCode})`,
      websiteType: `${data.platformName} Strategy Call`,
      preferredPlatform: canonicalPlatform,
      budgetRange: '$2,500 – $5,000 USD',
      deadline: data.dateKey,
      description: `Scheduled ${consultant.meetingDurationMinutes}m ${consultant.meetingPlatformLabel} consultation on ${data.dateKey} at ${data.timeSlot} (${data.timezone}).${
        data.projectNotes ? ` Notes: ${data.projectNotes}` : ''
      }`,
      status: 'New',
      createdAt: timestamp,
      updatedAt: timestamp,
    };
    const inquiryRes = await inquiriesCol.insertOne(inquiryPayload);

    const meetingLink =
      consultant.meetingLink && consultant.meetingLink.trim().length > 0
        ? consultant.meetingLink.trim()
        : 'https://meet.google.com/new';

    const bookingDoc: ConsultationBooking = {
      bookingCode,
      clientName: data.clientName,
      clientEmail: data.clientEmail,
      projectNotes: data.projectNotes || '',
      platformId: data.platformId || canonicalPlatform.toLowerCase(),
      platformName: data.platformName,
      preferredPlatform: canonicalPlatform,
      dateKey: data.dateKey,
      timeSlot: data.timeSlot,
      timezone: data.timezone,
      durationMinutes: consultant.meetingDurationMinutes || 20,
      meetingLink,
      consultantName: consultant.name || 'Sam Harrison',
      status: 'Pending',
      inquiryId: inquiryRes.insertedId,
      createdAt: timestamp,
      updatedAt: timestamp,
    };

    const insertRes = await consultationsCol.insertOne(bookingDoc);

    return NextResponse.json(
      {
        success: true,
        message: 'Consultation slot reserved successfully.',
        booking: {
          ...bookingDoc,
          _id: insertRes.insertedId,
          id: insertRes.insertedId,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error booking consultation:', error);
    return NextResponse.json(
      { error: 'Failed to schedule consultation. Please try again.' },
      { status: 500 }
    );
  }
}

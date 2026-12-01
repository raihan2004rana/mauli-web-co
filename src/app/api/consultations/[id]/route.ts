import { NextRequest, NextResponse } from 'next/server';
import { getCollection } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';
import { ensureDbSeeded } from '@/lib/seed';
import { consultationUpdateSchema } from '@/lib/validations';

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await ensureDbSeeded();
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const id = params.id;
    const body = await req.json();
    const parseResult = consultationUpdateSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        { error: 'Invalid consultation update payload' },
        { status: 400 }
      );
    }

    const col = await getCollection('consultations');
    const existing = await col.findOne({ _id: id });
    if (!existing) {
      return NextResponse.json(
        { error: 'Consultation booking not found' },
        { status: 404 }
      );
    }

    const updates = parseResult.data;

    // If rescheduling date or time, ensure new slot is not already booked by someone else
    const targetDate = updates.dateKey || existing.dateKey;
    const targetSlot = updates.timeSlot || existing.timeSlot;
    const isSlotChanging =
      (updates.dateKey && updates.dateKey !== existing.dateKey) ||
      (updates.timeSlot && updates.timeSlot !== existing.timeSlot);

    if (isSlotChanging && updates.status !== 'Cancelled') {
      const conflicts = await col.find({
        dateKey: targetDate,
        timeSlot: targetSlot,
        status: { $ne: 'Cancelled' },
      });
      const otherConflict = conflicts.some(
        (c: any) => (c._id || c.id) !== (existing._id || existing.id)
      );
      if (otherConflict) {
        return NextResponse.json(
          { error: 'The new selected date and time slot is already booked.' },
          { status: 409 }
        );
      }
    }

    await col.updateOne({ _id: id }, { $set: updates });
    const updated = await col.findOne({ _id: id });

    return NextResponse.json({ success: true, consultation: updated });
  } catch (error) {
    console.error('Error updating consultation:', error);
    return NextResponse.json(
      { error: 'Failed to update consultation booking' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await ensureDbSeeded();
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const id = params.id;
    const col = await getCollection('consultations');
    await col.deleteOne({ _id: id });

    return NextResponse.json({
      success: true,
      message: 'Consultation booking deleted',
    });
  } catch (error) {
    console.error('Error deleting consultation:', error);
    return NextResponse.json(
      { error: 'Failed to delete consultation booking' },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { ensureTestimonialsSeeded } from '@/lib/site-content-server';

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const col = await ensureTestimonialsSeeded();
    const body = await req.json();
    const id = params.id;

    const existing = await col.findOne({ _id: id });
    if (!existing) {
      return NextResponse.json(
        { error: 'Testimonial not found' },
        { status: 404 }
      );
    }

    const allowedFields = [
      'clientName',
      'clientRole',
      'companyName',
      'platformUsed',
      'quote',
      'avatarUrl',
      'verified',
      'isPublished',
      'displayOrder',
    ];
    const updates: Record<string, any> = {};
    for (const key of allowedFields) {
      if (body[key] !== undefined) {
        updates[key] = body[key];
      }
    }

    await col.updateOne({ _id: id }, { $set: updates });
    const updated = await col.findOne({ _id: id });
    return NextResponse.json({ success: true, testimonial: updated });
  } catch (error) {
    console.error('Error updating testimonial:', error);
    return NextResponse.json(
      { error: 'Failed to update testimonial' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const col = await ensureTestimonialsSeeded();
    await col.deleteOne({ _id: params.id });
    return NextResponse.json({
      success: true,
      message: 'Testimonial deleted',
    });
  } catch (error) {
    console.error('Error deleting testimonial:', error);
    return NextResponse.json(
      { error: 'Failed to delete testimonial' },
      { status: 500 }
    );
  }
}

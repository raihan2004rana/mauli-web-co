import { NextRequest, NextResponse } from 'next/server';
import { getCollection } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';
import { inquiryStatusUpdateSchema } from '@/lib/validations';
import { ensureDbSeeded } from '@/lib/seed';

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await ensureDbSeeded();
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const id = params.id;
    const body = await req.json();
    const parseResult = inquiryStatusUpdateSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json({ error: 'Invalid update parameters' }, { status: 400 });
    }

    const col = await getCollection('inquiries');
    await col.updateOne({ _id: id }, { $set: parseResult.data });
    const updated = await col.findOne({ _id: id });

    return NextResponse.json({ success: true, inquiry: updated });
  } catch (error: any) {
    return NextResponse.json({ error: 'Failed to update inquiry' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await ensureDbSeeded();
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const id = params.id;
    const col = await getCollection('inquiries');
    await col.deleteOne({ _id: id });

    return NextResponse.json({ success: true, message: 'Inquiry record deleted' });
  } catch (error: any) {
    return NextResponse.json({ error: 'Failed to delete inquiry' }, { status: 500 });
  }
}

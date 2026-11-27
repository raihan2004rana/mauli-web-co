import { NextRequest, NextResponse } from 'next/server';
import { getCollection } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';
import { inquirySchema } from '@/lib/validations';
import { ensureDbSeeded } from '@/lib/seed';

export async function POST(req: NextRequest) {
  try {
    await ensureDbSeeded();
    const body = await req.json();
    const parseResult = inquirySchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        { error: 'Please correct the highlighted form errors', details: parseResult.error.format() },
        { status: 400 }
      );
    }

    const col = await getCollection('inquiries');
    const inquiryData = {
      ...parseResult.data,
      status: 'New',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const result = await col.insertOne(inquiryData);

    return NextResponse.json({
      success: true,
      message: 'Thank you! Your project inquiry has been received. Our agency partners will review and reach out within 24 business hours.',
      inquiryId: result.insertedId,
    }, { status: 201 });
  } catch (error: any) {
    console.error('Error submitting inquiry:', error);
    return NextResponse.json({ error: 'Failed to process inquiry submission' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    await ensureDbSeeded();
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized. Admin credentials required.' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status');

    const filter: Record<string, any> = {};
    if (status && status !== 'All') {
      filter.status = status;
    }

    const col = await getCollection('inquiries');
    const inquiries = await col.find(filter, { sort: { createdAt: -1 } });

    return NextResponse.json({ success: true, inquiries });
  } catch (error: any) {
    return NextResponse.json({ error: 'Failed to retrieve inquiries' }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { ensureTestimonialsSeeded } from '@/lib/site-content-server';

export async function GET(req: NextRequest) {
  try {
    const col = await ensureTestimonialsSeeded();
    const { searchParams } = new URL(req.url);
    const includeAll = searchParams.get('admin') === 'true';

    if (includeAll) {
      const session = await getAdminSession();
      if (!session) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
      const all = await col.find({}, { sort: { displayOrder: 1 } });
      return NextResponse.json({ success: true, testimonials: all });
    }

    const published = await col.find(
      { isPublished: true },
      { sort: { displayOrder: 1 } }
    );
    return NextResponse.json({ success: true, testimonials: published });
  } catch (error) {
    console.error('Error loading testimonials:', error);
    return NextResponse.json(
      { error: 'Failed to load testimonials' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    if (!body.clientName || !body.quote) {
      return NextResponse.json(
        { error: 'Client name and testimonial quote are required.' },
        { status: 400 }
      );
    }

    const col = await ensureTestimonialsSeeded();
    const doc = {
      clientName: String(body.clientName).trim(),
      clientRole: String(body.clientRole || 'Founder').trim(),
      companyName: String(body.companyName || '').trim(),
      platformUsed: body.platformUsed || 'Custom',
      quote: String(body.quote).trim(),
      avatarUrl: body.avatarUrl ? String(body.avatarUrl).trim() : '',
      verified: body.verified !== undefined ? Boolean(body.verified) : true,
      isPublished: body.isPublished !== undefined ? Boolean(body.isPublished) : true,
      displayOrder: Number(body.displayOrder || 10),
    };

    const res = await col.insertOne(doc);
    return NextResponse.json(
      { success: true, testimonial: res.doc },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating testimonial:', error);
    return NextResponse.json(
      { error: 'Failed to create testimonial' },
      { status: 500 }
    );
  }
}

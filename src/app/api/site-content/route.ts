import { NextRequest, NextResponse } from 'next/server';
import { getCollection } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';
import { ensureDbSeeded } from '@/lib/seed';
import { INITIAL_SITE_CONTENT, mergeSiteContent } from '@/lib/site-content';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await ensureDbSeeded();
    const col = await getCollection('settings');
    const record = await col.findOne({ key: 'site_content' });
    const content = mergeSiteContent(record?.value);
    return NextResponse.json({ success: true, content });
  } catch (error) {
    console.error('Error loading site content:', error);
    return NextResponse.json({ success: true, content: INITIAL_SITE_CONTENT });
  }
}

export async function PUT(req: NextRequest) {
  try {
    await ensureDbSeeded();
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const merged = mergeSiteContent(body);

    const col = await getCollection('settings');
    const existing = await col.findOne({ key: 'site_content' });

    if (existing) {
      await col.updateOne({ key: 'site_content' }, { $set: { value: merged } });
    } else {
      await col.insertOne({ key: 'site_content', value: merged });
    }

    return NextResponse.json({
      success: true,
      message: 'Frontend site content updated successfully.',
      content: merged,
    });
  } catch (error) {
    console.error('Error saving site content:', error);
    return NextResponse.json(
      { error: 'Failed to save site content' },
      { status: 500 }
    );
  }
}

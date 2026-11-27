import { NextRequest, NextResponse } from 'next/server';
import { getCollection } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';
import { projectSchema } from '@/lib/validations';
import { ensureDbSeeded } from '@/lib/seed';

export async function GET(req: NextRequest) {
  try {
    await ensureDbSeeded();
    const { searchParams } = new URL(req.url);
    const platform = searchParams.get('platform');
    const category = searchParams.get('category');
    const featured = searchParams.get('featured');
    const status = searchParams.get('status');
    const isAdminView = searchParams.get('admin') === 'true';

    const session = await getAdminSession();
    const isAuthorizedAdmin = Boolean(session);

    const filter: Record<string, any> = {};

    // If not authenticated admin requesting all statuses, only show published
    if (!isAuthorizedAdmin || !isAdminView) {
      filter.status = 'published';
    } else if (status && status !== 'all' && status !== 'All') {
      filter.status = status;
    }

    if (platform && platform !== 'All') {
      filter.platform = platform;
    }

    if (category && category !== 'All') {
      filter.category = category;
    }

    if (featured === 'true') {
      filter.isFeatured = true;
    }

    const col = await getCollection('projects');
    const projects = await col.find(filter, { sort: { displayOrder: 1, createdAt: -1 } });

    return NextResponse.json({ success: true, projects });
  } catch (error: any) {
    console.error('Error fetching projects:', error);
    return NextResponse.json({ error: 'Failed to retrieve portfolio projects' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await ensureDbSeeded();
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized. Admin session required.' }, { status: 401 });
    }

    const body = await req.json();
    const parseResult = projectSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        { error: 'Validation error', details: parseResult.error.format() },
        { status: 400 }
      );
    }

    const col = await getCollection('projects');
    // Ensure slug is unique
    const existing = await col.findOne({ slug: parseResult.data.slug });
    if (existing) {
      return NextResponse.json(
        { error: 'A project with this URL slug already exists. Please choose a unique slug.' },
        { status: 400 }
      );
    }

    const result = await col.insertOne(parseResult.data);
    return NextResponse.json({ success: true, project: result.doc }, { status: 201 });
  } catch (error: any) {
    console.error('Error creating project:', error);
    return NextResponse.json({ error: 'Failed to create project' }, { status: 500 });
  }
}

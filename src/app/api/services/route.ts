import { NextRequest, NextResponse } from 'next/server';
import { getCollection } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';
import { ensureDbSeeded } from '@/lib/seed';

export async function GET(req: NextRequest) {
  try {
    await ensureDbSeeded();
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const platform = searchParams.get('platform');
    const status = searchParams.get('status');

    const session = await getAdminSession();
    const isAdmin = Boolean(session);

    const filter: Record<string, any> = {};

    if (!isAdmin) {
      filter.status = 'published';
    } else if (status && status !== 'All') {
      filter.status = status;
    }

    if (platform && platform !== 'All') {
      filter.platform = platform;
    }

    if (category && category !== 'All') {
      filter.category = category;
    }

    const servicesCol = await getCollection('services');
    const services = await servicesCol.find(filter, { sort: { displayOrder: 1, createdAt: -1 } });

    return NextResponse.json({ success: true, services });
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to retrieve services' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await ensureDbSeeded();
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    if (!body.name || !body.slug) {
      return NextResponse.json({ error: 'Service name and slug are required' }, { status: 400 });
    }

    const servicesCol = await getCollection('services');
    const existing = await servicesCol.findOne({ slug: body.slug });
    if (existing) {
      return NextResponse.json({ error: 'A service with this slug already exists' }, { status: 400 });
    }

    const newService = {
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const result = await servicesCol.insertOne(newService);
    return NextResponse.json({ success: true, service: result.doc }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to create service' }, { status: 500 });
  }
}

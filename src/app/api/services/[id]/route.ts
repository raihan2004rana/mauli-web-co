import { NextRequest, NextResponse } from 'next/server';
import { getCollection } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';
import { ensureDbSeeded } from '@/lib/seed';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await ensureDbSeeded();
    const id = params.id;
    const servicesCol = await getCollection('services');

    let service = await servicesCol.findOne({ _id: id });
    if (!service) {
      service = await servicesCol.findOne({ id: id });
    }
    if (!service) {
      service = await servicesCol.findOne({ slug: id });
    }

    if (!service) {
      return NextResponse.json({ error: 'Service not found' }, { status: 404 });
    }

    // If draft and not admin, forbid
    if (service.status !== 'published') {
      const session = await getAdminSession();
      if (!session) {
        return NextResponse.json({ error: 'Service not found or inactive' }, { status: 404 });
      }
    }

    return NextResponse.json({ success: true, service });
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to retrieve service' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await ensureDbSeeded();
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const id = params.id;
    const body = await req.json();

    const servicesCol = await getCollection('services');
    await servicesCol.updateOne({ _id: id }, { $set: body });
    const updated = await servicesCol.findOne({ _id: id });

    return NextResponse.json({ success: true, service: updated });
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to update service' }, { status: 500 });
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
    const servicesCol = await getCollection('services');
    await servicesCol.deleteOne({ _id: id });

    return NextResponse.json({ success: true, message: 'Service removed successfully' });
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to delete service' }, { status: 500 });
  }
}

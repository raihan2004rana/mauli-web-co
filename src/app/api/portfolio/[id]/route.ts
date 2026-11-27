import { NextRequest, NextResponse } from 'next/server';
import { getCollection } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';
import { projectSchema } from '@/lib/validations';
import { ensureDbSeeded } from '@/lib/seed';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await ensureDbSeeded();
    const id = params.id;
    const col = await getCollection('projects');

    // Can lookup by ID or by slug
    let project = await col.findOne({ _id: id });
    if (!project) {
      project = await col.findOne({ slug: id });
    }

    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    // If draft and not admin, forbid
    if (project.status === 'draft') {
      const session = await getAdminSession();
      if (!session) {
        return NextResponse.json({ error: 'Project not published or not found' }, { status: 404 });
      }
    }

    return NextResponse.json({ success: true, project });
  } catch (error: any) {
    return NextResponse.json({ error: 'Failed to fetch project' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await ensureDbSeeded();
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized. Admin credentials required.' }, { status: 401 });
    }

    const id = params.id;
    const body = await req.json();
    const parseResult = projectSchema.partial().safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        { error: 'Validation error', details: parseResult.error.format() },
        { status: 400 }
      );
    }

    const col = await getCollection('projects');
    await col.updateOne({ _id: id }, { $set: parseResult.data });
    const updated = await col.findOne({ _id: id });

    return NextResponse.json({ success: true, project: updated });
  } catch (error: any) {
    return NextResponse.json({ error: 'Failed to update project' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await ensureDbSeeded();
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized. Admin credentials required.' }, { status: 401 });
    }

    const id = params.id;
    const col = await getCollection('projects');
    await col.deleteOne({ _id: id });

    return NextResponse.json({ success: true, message: 'Project removed successfully' });
  } catch (error: any) {
    return NextResponse.json({ error: 'Failed to delete project' }, { status: 500 });
  }
}

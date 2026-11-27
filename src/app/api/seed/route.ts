import { NextResponse } from 'next/server';
import { ensureDbSeeded } from '@/lib/seed';

export async function GET() {
  try {
    await ensureDbSeeded();
    return NextResponse.json({
      success: true,
      message: 'Database initialized and seeded successfully.',
    });
  } catch (error: any) {
    return NextResponse.json({ error: 'Seed failed', details: error.message }, { status: 500 });
  }
}

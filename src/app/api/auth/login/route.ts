import { NextRequest, NextResponse } from 'next/server';
import { getCollection } from '@/lib/db';
import { comparePassword, signAdminToken, setAdminCookie } from '@/lib/auth';
import { loginSchema } from '@/lib/validations';
import { ensureDbSeeded } from '@/lib/seed';

export async function POST(req: NextRequest) {
  try {
    await ensureDbSeeded();
    const body = await req.json();
    const parseResult = loginSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        { error: 'Invalid input', details: parseResult.error.format() },
        { status: 400 }
      );
    }

    const { email, password } = parseResult.data;
    const usersCol = await getCollection('users');
    const user = await usersCol.findOne({ email });

    if (!user || !user.passwordHash) {
      return NextResponse.json(
        { error: 'Invalid email or password credentials' },
        { status: 401 }
      );
    }

    const isMatch = comparePassword(password, user.passwordHash);
    if (!isMatch) {
      return NextResponse.json(
        { error: 'Invalid email or password credentials' },
        { status: 401 }
      );
    }

    const token = signAdminToken(user.email);
    setAdminCookie(token);

    return NextResponse.json({
      success: true,
      user: {
        email: user.email,
        name: user.name || 'Administrator',
        role: 'admin',
      },
    });
  } catch (error: any) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Server error during authentication' }, { status: 500 });
  }
}

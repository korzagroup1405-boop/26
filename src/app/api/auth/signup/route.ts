import { NextResponse } from 'next/server';
import { one } from '@/lib/db';
import { createSession, hashPassword } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name ?? '').trim();
    const email = String(body.email ?? '').trim().toLowerCase();
    const phone = String(body.phone ?? '').trim();
    const password = String(body.password ?? '');

    if (name.length < 2) {
      return NextResponse.json({ error: 'Lütfen tam adınızı girin.' }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Lütfen geçerli bir e-posta adresi girin.' }, { status: 400 });
    }
    if (password.length < 8) {
      return NextResponse.json(
        { error: 'Şifreniz en az 8 karakter olmalı.' },
        { status: 400 },
      );
    }

    const existing = await one('SELECT id FROM users WHERE email = $1', [email]);
    if (existing) {
      return NextResponse.json(
        { error: 'Bu e-posta ile bir hesap zaten var. Giriş yapmayı deneyin.' },
        { status: 409 },
      );
    }

    const passwordHash = await hashPassword(password);
    const user = await one<{ id: number; name: string; email: string; role: string }>(
      `INSERT INTO users (name, email, phone, password_hash, role)
       VALUES ($1, $2, $3, $4, 'CUSTOMER')
       RETURNING id, name, email, role`,
      [name, email, phone || null, passwordHash],
    );

    if (!user) {
      return NextResponse.json({ error: 'Hesabınız oluşturulamadı.' }, { status: 500 });
    }

    await createSession(user);
    return NextResponse.json({ user });
  } catch (error) {
    console.error('[signup]', error);
    return NextResponse.json({ error: 'Bir şeyler ters gitti. Lütfen tekrar deneyin.' }, { status: 500 });
  }
}

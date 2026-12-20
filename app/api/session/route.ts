import { NextResponse, type NextRequest } from 'next/server';
import { COOKIE, MAX_AGE, body, checkPassword, fail, newSession } from '@/lib/auth';

export async function POST(req: NextRequest) {
  if (!checkPassword((await body(req)).password)) return fail(401);
  const res = NextResponse.json({ ok: true });
  const secure = req.headers.get('x-forwarded-proto') === 'https';
  res.cookies.set(COOKIE, newSession(), { httpOnly: true, sameSite: 'strict', secure, path: '/', maxAge: MAX_AGE });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(COOKIE);
  return res;
}

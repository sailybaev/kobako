import { MongoServerError } from 'mongodb';
import { NextResponse, type NextRequest } from 'next/server';
import { body, fail, hashPassword, verifyPassword } from '@/lib/auth';
import { users } from '@/lib/db';
import { USER_AGE, USER_COOKIE, endSession, startSession, tooMany } from '@/lib/users';

export async function POST(req: NextRequest) {
  const { email: raw, password, register } = await body(req);
  const email = typeof raw === 'string' ? raw.trim().toLowerCase() : '';
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail(400);
  if (typeof password !== 'string' || password.length < 8 || password.length > 200) return fail(register ? 400 : 401);
  if (await tooMany(email)) return fail(429);

  if (register) {
    try { await users().insertOne({ _id: email, pass: await hashPassword(password), at: Date.now() }) } catch (e) {
      if (e instanceof MongoServerError && e.code === 11000) return fail(409);
      throw e;
    }
  } else if (!await verifyPassword(password, (await users().findOne({ _id: email }))?.pass)) return fail(401);

  const res = NextResponse.json({ ok: true });
  const secure = req.headers.get('x-forwarded-proto') === 'https';
  res.cookies.set(USER_COOKIE, await startSession(email), { httpOnly: true, sameSite: 'strict', secure, path: '/', maxAge: USER_AGE });
  return res;
}

export async function DELETE(req: NextRequest) {
  await endSession(req);
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(USER_COOKIE);
  return res;
}

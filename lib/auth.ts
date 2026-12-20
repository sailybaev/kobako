import { createHmac, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import type { NextRequest } from 'next/server';

export const COOKIE = 'kobako-admin';
export const MAX_AGE = 12 * 60 * 60;
const sign = (s: string) => createHmac('sha256', process.env.ADMIN_PASSWORD || '').update(s).digest();

// без ADMIN_PASSWORD вход закрыт для всех
// shortcut: число попыток не ограничено, добавить лимит, если пароль будет коротким
export const checkPassword = (p: unknown) =>
  !!process.env.ADMIN_PASSWORD && typeof p === 'string' && timingSafeEqual(sign(p), sign(process.env.ADMIN_PASSWORD));

export const newSession = (now = Date.now()) => {
  const exp = String(now + MAX_AGE * 1000);
  return exp + '.' + sign('session:' + exp).toString('hex');
};
export const validSession = (token = '') => {
  const [exp, mac = ''] = token.split('.'), got = Buffer.from(mac, 'hex'), want = sign('session:' + exp);
  return !!process.env.ADMIN_PASSWORD && Number(exp) > Date.now() && got.length === want.length && timingSafeEqual(got, want);
};

// пароли покупателей: соль и scrypt
const derive = promisify<string, Buffer, number, Buffer>(scrypt);
export const hashPassword = async (p: string) => {
  const salt = randomBytes(16);
  return salt.toString('hex') + ':' + (await derive(p, salt, 64)).toString('hex');
};
// без записи считаем хеш всё равно: по времени ответа не видно, есть ли такой email
export const verifyPassword = async (p: string, stored = '00:' + '00'.repeat(64)) => {
  const [salt, hash] = stored.split(':').map(x => Buffer.from(x, 'hex'));
  return timingSafeEqual(await derive(p, salt, 64), hash);
};

export const isAdmin = (req: NextRequest) => validSession(req.cookies.get(COOKIE)?.value);
export const fail = (status: number) => Response.json({ ok: false }, { status });
export const body = async (req: Request): Promise<Record<string, unknown>> => {
  const b = await req.json().catch(() => null);
  return b && typeof b === 'object' ? b : {};
};

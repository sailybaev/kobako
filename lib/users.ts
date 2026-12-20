import { createHash, randomBytes } from 'node:crypto';
import type { NextRequest } from 'next/server';
import { attempts, orders, sessions } from './db';

export const USER_COOKIE = 'kobako-user';
export const USER_AGE = 30 * 24 * 60 * 60;
const WINDOW = 15 * 60 * 1000;
// в базе лежит только хеш токена: утечка базы не даёт войти
const key = (token: string) => createHash('sha256').update(token).digest('hex');

export async function startSession(email: string) {
  // повторный createIndex ничего не делает
  await Promise.all([
    sessions().createIndex({ exp: 1 }, { expireAfterSeconds: 0 }),
    attempts().createIndex({ exp: 1 }, { expireAfterSeconds: 0 }),
    orders().createIndex({ email: 1, at: -1 }),
  ]);
  const token = randomBytes(32).toString('hex');
  await sessions().insertOne({ _id: key(token), email, exp: new Date(Date.now() + USER_AGE * 1000) });
  return token;
}
export async function endSession(req: NextRequest) {
  const token = req.cookies.get(USER_COOKIE)?.value;
  if (token) await sessions().deleteOne({ _id: key(token) });
}
export async function currentUser(req: NextRequest) {
  const token = req.cookies.get(USER_COOKIE)?.value;
  return token ? (await sessions().findOne({ _id: key(token), exp: { $gt: new Date() } }))?.email : undefined;
}

// не больше 10 попыток на один email за 15 минут
export async function tooMany(email: string) {
  const slot = Math.floor(Date.now() / WINDOW);
  const r = await attempts().findOneAndUpdate({ _id: email + ':' + slot },
    { $inc: { n: 1 }, $setOnInsert: { exp: new Date((slot + 1) * WINDOW) } }, { upsert: true, returnDocument: 'after' });
  return r!.n > 10;
}

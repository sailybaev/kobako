import type { NextRequest } from 'next/server';
import { body, fail, isAdmin } from '@/lib/auth';
import { STATUS, cleanOrders, sid } from '@/lib/data';
import { orders } from '@/lib/db';
import { currentUser } from '@/lib/users';

export async function POST(req: NextRequest) {
  const [o] = cleanOrders([await body(req)]);
  if (!o.oid || !o.name || !o.phone || !o.addr || !o.lines.length || o.lines.some(l => !l.qty)) return fail(400);
  const email = await currentUser(req);
  await orders().insertOne({ ...o, ...(email && { email }), _id: o.oid, at: Date.now(), status: 'new' });
  return Response.json({ ok: true }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  if (!isAdmin(req)) return fail(401);
  const { id, status } = await body(req);
  if (typeof status !== 'string' || !Object.hasOwn(STATUS, status)) return fail(400);
  const r = await orders().updateOne({ _id: sid(id) }, { $set: { status } });
  return r.matchedCount ? Response.json({ ok: true }) : fail(404);
}

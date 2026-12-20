import type { NextRequest } from 'next/server';
import { body, fail, isAdmin } from '@/lib/auth';
import { cleanLots, sid } from '@/lib/data';
import { lots } from '@/lib/db';

export async function POST(req: NextRequest) {
  const [l] = cleanLots([await body(req)]);
  if (!l.lid || !l.name || !l.seller || !l.price) return fail(400);
  await lots().insertOne({ ...l, _id: l.lid, at: Date.now(), status: 'wait' });
  return Response.json({ ok: true }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  if (!isAdmin(req)) return fail(401);
  const { id, status } = await body(req);
  if (status !== 'ok' && status !== 'no' && status !== 'off') return fail(400);
  const r = await lots().updateOne({ _id: sid(id) }, { $set: { status } });
  return r.matchedCount ? Response.json({ ok: true }) : fail(404);
}

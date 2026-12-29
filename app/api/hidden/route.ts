import type { NextRequest } from 'next/server';
import { body, fail, isAdmin } from '@/lib/auth';
import { sid } from '@/lib/data';
import { hidden } from '@/lib/db';

export async function PUT(req: NextRequest) {
  if (!isAdmin(req)) return fail(401);
  const { id, off } = await body(req), _id = sid(id, 33);
  if (!_id || typeof off !== 'boolean') return fail(400);
  if (off) await hidden().replaceOne({ _id }, {}, { upsert: true });
  else await hidden().deleteOne({ _id });
  return Response.json({ ok: true });
}

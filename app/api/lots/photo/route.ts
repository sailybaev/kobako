import type { NextRequest } from 'next/server';
import { fail, isAdmin } from '@/lib/auth';
import { sid } from '@/lib/data';
import { hidden, lots } from '@/lib/db';
import { currentUser } from '@/lib/users';

export async function GET(req: NextRequest) {
  const id = sid(req.nextUrl.searchParams.get('id'));
  const slot = req.nextUrl.searchParams.get('slot');
  if (!id || (slot !== 'figure' && slot !== 'box')) return fail(404);
  const l = await lots().findOne({ _id: id }, { projection: { [`images.${slot}`]: 1, status: 1, owner: 1 } });
  const image = l?.images?.[slot];
  if (!image) return fail(404);
  const published = l.status === 'ok' && !await hidden().findOne({ _id: 'u' + id });
  if (!published && !isAdmin(req) && (!l.owner || l.owner !== await currentUser(req))) return fail(404);
  return new Response(new Uint8Array(Buffer.from(image.data, 'base64')), {
    headers: { 'Content-Type': image.type, 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'private, no-store' },
  });
}

import { randomUUID } from 'node:crypto';
import type { NextRequest } from 'next/server';
import { body, fail, isAdmin } from '@/lib/auth';
import { PHOTO_LIMIT, PHOTO_SLOTS, cleanLots, sid, type LotStatus } from '@/lib/data';
import { lots } from '@/lib/db';
import { currentUser } from '@/lib/users';

async function readLot(req: Request) {
  const reader = req.body?.getReader();
  if (!reader) return;
  const chunks: Uint8Array<ArrayBuffer>[] = [];
  let bytes = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    bytes += value.byteLength;
    if (bytes > PHOTO_LIMIT * 2 + 16384) {
      await reader.cancel();
      return;
    }
    chunks.push(new Uint8Array(value));
  }
  const form = await new Response(new Blob(chunks), { headers: { 'Content-Type': req.headers.get('content-type') ?? '' } }).formData().catch(() => null);
  if (!form) return;
  const fields = Object.fromEntries([...form].filter(([, value]) => typeof value === 'string'));
  const [lot] = cleanLots([{ ...fields, c: fields.cat }]);
  if (!lot.name.trim() || !lot.seller.trim() || lot.price < 500 || lot.price > 10_000_000) return;

  const photos: typeof PHOTO_SLOTS[number][] = [];
  const images: Partial<Record<typeof PHOTO_SLOTS[number], { type: string; data: string }>> = {};
  for (const slot of PHOTO_SLOTS) {
    const file = form.get(slot);
    if (!file || (file instanceof File && !file.size && !file.name)) continue;
    if (!(file instanceof File) || !file.size || file.size > PHOTO_LIMIT) return;
    const data = Buffer.from(await file.arrayBuffer());
    const type = file.type;
    const valid = (type === 'image/jpeg' && data.subarray(0, 3).toString('hex') === 'ffd8ff') ||
      (type === 'image/png' && data.subarray(0, 8).toString('hex') === '89504e470d0a1a0a') ||
      (type === 'image/webp' && data.toString('ascii', 0, 4) === 'RIFF' && data.toString('ascii', 8, 12) === 'WEBP');
    if (!valid) return;
    photos.push(slot);
    images[slot] = { type, data: data.toString('base64') };
  }
  return { lot, photos, images };
}

export async function POST(req: NextRequest) {
  const owner = await currentUser(req);
  if (!owner) return fail(401);
  const data = await readLot(req);
  if (!data) return fail(400);
  const lid = randomUUID().replaceAll('-', '');
  await lots().insertOne({ ...data.lot, _id: lid, lid, owner, photos: data.photos, images: data.images, at: Date.now(), status: 'wait' });
  return Response.json({ ok: true }, { status: 201 });
}

export async function PUT(req: NextRequest) {
  const owner = await currentUser(req);
  if (!owner) return fail(401);
  const data = await readLot(req);
  if (!data) return fail(400);
  const { lot, photos, images } = data;
  const existing = await lots().findOne({ _id: lot.lid, owner, status: 'no' }, { projection: { photos: 1, revision: 1 } });
  if (!existing) return fail(409);
  const { lid, at, ...fields } = lot;
  const replacements = Object.fromEntries(Object.entries(images).map(([slot, photo]) => [`images.${slot}`, photo]));
  const r = await lots().updateOne({ _id: lid, owner, status: 'no', revision: existing.revision ?? { $exists: false } }, {
    $set: { ...fields, ...replacements, photos: [...new Set([...(existing.photos ?? []), ...photos])], status: 'wait' },
    $unset: { rejection: '' },
  });
  return r.matchedCount ? Response.json({ ok: true }) : fail(409);
}

export async function PATCH(req: NextRequest) {
  const { id, status, reason, own } = await body(req);
  const admin = own !== true && isAdmin(req);
  const owner = admin ? undefined : await currentUser(req);
  if (!admin && !owner) return fail(401);
  if (status !== 'off' && (!admin || (status !== 'ok' && status !== 'no'))) return fail(400);
  const next: LotStatus = status;
  const rejection = typeof reason === 'string' ? reason.trim() : '';
  if (next === 'no' && (!rejection || rejection.length > 300)) return fail(400);
  const at = Date.now(), revision = randomUUID();
  const r = await lots().updateOne(
    { _id: sid(id), ...(owner && { owner }), status: next === 'off' ? 'ok' : 'wait' },
    {
      $set: { status: next, revision, ...(next === 'no' && { rejection }) },
      ...(next !== 'off' && { $push: { notices: { id: revision, status: next, at } } }),
    },
  );
  return r.matchedCount ? Response.json({ ok: true }) : fail(409);
}

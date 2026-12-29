import { createHash, randomUUID } from 'node:crypto';
import { MongoServerError } from 'mongodb';
import type { NextRequest } from 'next/server';
import { body, fail, isAdmin } from '@/lib/auth';
import { PRODUCTS, canCancelOrder, cleanOrders, lotToProduct, orderTransitions, sid } from '@/lib/data';
import { hidden, lots, mongoSession, orders } from '@/lib/db';
import { currentUser } from '@/lib/users';

class Unavailable extends Error {}

export async function POST(req: NextRequest) {
  const raw = await body(req);
  const [o] = cleanOrders([raw]);
  if (!o.oid || !o.name.trim() || !o.phone.trim() || !o.addr.trim() || !o.lines.length ||
      !Array.isArray(raw.lines) || raw.lines.length !== o.lines.length ||
      raw.lines.some(l => !Number.isInteger(l?.qty) || l.qty < 1 || l.qty > 99) ||
      new Set(o.lines.map(l => l.id)).size !== o.lines.length) return fail(400);

  const email = await currentUser(req);
  const requestKey = createHash('sha256').update(JSON.stringify([o.name, o.phone, o.addr, o.lines.map(l => [l.id, l.qty, l.price])])).digest('hex');
  const session = mongoSession();
  try {
    const order = await session.withTransaction(async () => {
      const existing = await orders().findOne({ _id: o.oid }, { session });
      if (existing) {
        if (existing.email !== email || existing.requestKey !== requestKey) throw new Unavailable();
        return existing;
      }
      const ids = o.lines.map(l => l.id);
      if (await hidden().findOne({ _id: { $in: ids } }, { session })) throw new Unavailable();
      const lines = [];
      for (const line of o.lines) {
        let product = PRODUCTS.find(p => p.id === line.id);
        if (line.id.startsWith('u') && line.qty === 1) {
          const lot = await lots().findOneAndUpdate(
            { _id: line.id.slice(1), status: 'ok', reservedBy: { $exists: false }, price: line.price },
            { $set: { reservedBy: o.oid } }, { session, projection: { images: 0, notices: 0 } },
          );
          if (lot) product = lotToProduct(lot);
        }
        if (!product?.stock || product.price !== line.price) throw new Unavailable();
        lines.push({ id: product.id, name: product.name, u: product.u, qty: line.qty, price: product.price });
      }
      const order = {
        ...o, ...(email && { email }), _id: o.oid, at: Date.now(), lines,
        total: lines.reduce((sum, l) => sum + l.qty * l.price, 0), status: 'new', requestKey,
      };
      await orders().insertOne(order, { session });
      return order;
    });
    return Response.json({ oid: order.oid, total: order.total }, { status: 201 });
  } catch (e) {
    if (e instanceof Unavailable) return fail(409);
    if (e instanceof MongoServerError && e.code === 11000) {
      const existing = await orders().findOne({ _id: o.oid });
      if (existing?.requestKey !== requestKey || existing.email !== email) return fail(409);
      return Response.json({ oid: existing.oid, total: existing.total }, { status: 201 });
    }
    throw e;
  } finally {
    await session.endSession();
  }
}

export async function PATCH(req: NextRequest) {
  const { id, status, tracking, own } = await body(req);
  const admin = own !== true && isAdmin(req);
  const email = admin ? undefined : await currentUser(req);
  if (!admin && !email) return fail(401);
  if (typeof status !== 'string' || (!admin && status !== 'cancel')) return fail(400);
  const number = typeof tracking === 'string' ? tracking.trim() : '';
  if (status === 'sent' && (!number || number.length > 100)) return fail(400);
  const session = mongoSession();
  try {
    const result = await session.withTransaction(async () => {
      const match = { _id: sid(id), ...(email && { email }) };
      const order = await orders().findOne(match, { session });
      if (!order) return 404;
      if (order.status === status) return 200;
      if (!orderTransitions(order.status).includes(status) || (!admin && !canCancelOrder(order.status))) return 409;
      await orders().updateOne(match, {
        $set: { status, ...(status === 'sent' && { tracking: number }) },
        ...((status === 'sent' || status === 'cancel') && order.email && {
          $push: { notices: { id: randomUUID(), status, at: Date.now() } },
        }),
      }, { session });
      if (status === 'cancel') {
        const ids = order.lines.filter(l => l.id.startsWith('u')).map(l => l.id.slice(1));
        await lots().updateMany({ _id: { $in: ids }, reservedBy: order.oid }, { $unset: { reservedBy: '' } }, { session });
      }
      return 200;
    });
    return result === 200 ? Response.json({ ok: true }) : fail(result);
  } finally {
    await session.endSession();
  }
}

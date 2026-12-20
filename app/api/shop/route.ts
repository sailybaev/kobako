import type { NextRequest } from 'next/server';
import { isAdmin } from '@/lib/auth';
import { hidden, lots, orders } from '@/lib/db';
import { currentUser } from '@/lib/users';

// посетителю — одобренные лоты и свои заказы, админу — все лоты и заказы
// shortcut: отдаём всё сразу, постраничная загрузка нужна после нескольких тысяч записей
export async function GET(req: NextRequest) {
  const admin = isAdmin(req), opts = { projection: { _id: 0 }, sort: { at: -1 } } as const;
  const email = await currentUser(req);
  const [l, h, o, mine] = await Promise.all([
    lots().find(admin ? {} : { status: 'ok' }, opts).toArray(),
    hidden().find().toArray(),
    admin ? orders().find({}, opts).toArray() : [],
    email ? orders().find({ email }, opts).toArray() : [],
  ]);
  return Response.json({ admin, lots: l, hidden: h.map(x => x._id), orders: o, account: email ? { email, orders: mine } : null });
}

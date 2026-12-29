import type { NextRequest } from 'next/server';
import { isAdmin } from '@/lib/auth';
import type { AccountNotice } from '@/lib/data';
import { hidden, lots, orders } from '@/lib/db';
import { currentUser } from '@/lib/users';

// shortcut: отдаём всё сразу, постраничная загрузка нужна после нескольких тысяч записей
export async function GET(req: NextRequest) {
  const admin = isAdmin(req), sort = { at: -1 } as const;
  const email = await currentUser(req);
  const [list, h, all, mine, myLots] = await Promise.all([
    lots().find(admin ? {} : { status: 'ok' }, { projection: { images: 0, notices: 0, owner: 0, revision: 0, _id: 0 }, sort }).toArray(),
    hidden().find().toArray(),
    admin ? orders().find({}, { projection: { _id: 0, requestKey: 0, notices: 0 }, sort }).toArray() : [],
    email ? orders().find({ email }, { projection: { _id: 0, requestKey: 0, email: 0 }, sort }).toArray() : [],
    email ? lots().find({ owner: email }, { projection: { _id: 0, owner: 0, images: 0, revision: 0 }, sort }).toArray() : [],
  ]);
  const notices: AccountNotice[] = [
    ...mine.flatMap(o => (o.notices ?? []).map(n => ({ ...n, kind: 'order' as const, target: o.oid, title: '№' + o.oid }))),
    ...myLots.flatMap(l => (l.notices ?? []).map(n => ({ ...n, kind: 'lot' as const, target: l.lid, title: l.name }))),
  ];
  return Response.json({
    admin,
    lots: list.map(({ reservedBy, rejection, ...l }) => ({ ...l, reserved: !!reservedBy, ...(admin && { rejection }) })),
    hidden: h.map(x => x._id),
    orders: all,
    account: email ? {
      email,
      orders: mine.map(({ notices, ...o }) => o),
      lots: myLots.map(({ reservedBy, notices, ...l }) => ({ ...l, reserved: !!reservedBy })),
      notices: notices.sort((a, b) => b.at - a.at),
    } : null,
  }, { headers: { 'Cache-Control': 'private, no-store' } });
}

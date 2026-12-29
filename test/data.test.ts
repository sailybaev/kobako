import assert from 'node:assert/strict';
import test from 'node:test';
import { PRODUCTS, cleanLots, cleanOrders, filterProducts, orderMismatch, type Filters } from '../lib/data.ts';

const all: Filters = { q: '', cat: 'all', sort: 'new', ex: false, stock: false, fav: false, min: '', max: '' };
const find = (f: Partial<Filters>, fav = {}) => filterProducts(PRODUCTS, { ...all, ...f }, fav, s => s === 'Зоро' ? 'Zoro' : s);

test('фильтры каталога', () => {
  assert.equal(find({}).length, 21);
  assert.equal(find({ stock: true }).length, 20);
  assert.deepEqual(find({ q: ' zoro ' }).map(p => p.name), ['Зоро']);
  assert.deepEqual(find({ fav: true }, { l3: 1 }).map(p => p.id), ['l3']);
  assert.ok(find({ min: '12000', max: '15000' }).every(p => p.price >= 12000 && p.price <= 15000));
  assert.equal(find({ sort: 'exp' })[0].price, 32990);
  assert.equal(find({ sort: 'cheap' })[0].price, 9990);
});

test('чужие данные приводятся к безопасному виду', () => {
  const [l] = cleanLots([{ lid: '<b>1', col: '"><script>', c: 'all', price: -5, status: 'zzz' }, null]);
  assert.deepEqual([l.lid, l.col, l.c, l.price, l.status], ['b1', '#2f8f7a', 'other', 0, 'wait']);
  assert.deepEqual(cleanLots('мусор'), []);
  assert.equal(cleanOrders([{ lines: [{ qty: 1000 }] }])[0].lines[0].qty, 99);
});

test('подмена цены в заказе заметна', () => {
  const order = (price: number, total: number) => cleanOrders([{ oid: 'A', lines: [{ id: 'l0', price, qty: 2 }], total }])[0];
  assert.equal(orderMismatch(order(11490, 22980), PRODUCTS), false);
  assert.equal(orderMismatch(order(1, 2), PRODUCTS), true);
  assert.equal(orderMismatch(order(11490, 100), PRODUCTS), true);
});

test('идентификатор лота сохраняется в заказе целиком', () => {
  const id = 'u' + 'a'.repeat(32);
  const [order] = cleanOrders([{ lines: [{ id, qty: 1 }, { id: { toString: null } }] }]);
  assert.equal(order.lines[0].id, id);
  assert.equal(order.lines[1].id, '');
});

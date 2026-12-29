'use client';
import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { PRODUCTS, lotToProduct, type AccountNotice, type Lot, type Order } from './data';
import { translate, type Lang } from './i18n';

// Заказы, лоты и скрытые товары лежат в MongoDB за /api.
// Вход покупателя и админа — cookie, которые ставит сервер. Корзина, избранное и язык — только в этом браузере.
type Server = { admin: boolean; lots: Lot[]; hidden: string[]; orders: Order[]; account: { email: string; orders: Order[]; lots: Lot[]; notices: AccountNotice[] } | null };

const read = <V,>(k: string, d: V): V => { try { return JSON.parse(localStorage.getItem(k) || 'null') ?? d } catch { return d } };
const write = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { } };
const api = async (method: string, path: string, data?: object | FormData) => {
  const r = await fetch('/api/' + path, { method, headers: data instanceof FormData ? undefined : { 'Content-Type': 'application/json' }, body: data instanceof FormData ? data : data && JSON.stringify(data) });
  if (!r.ok) throw Object.assign(new Error(r.status === 401 ? 'нет доступа' : 'ошибка сервера ' + r.status), { status: r.status });
  return r.text();
};

function useStore() {
  const [lang, setLangState] = useState<Lang>('ru');
  const [cart, setCartState] = useState<Record<string, number>>({});
  const [fav, setFav] = useState<Record<string, 1>>({});
  const [server, setServer] = useState<Server>({ admin: false, lots: [], hidden: [], orders: [], account: null });
  const [offline, setOffline] = useState(false);
  const last = useRef('');
  const loadVersion = useRef(0);
  const { admin, lots, orders, account } = server;

  const load = async () => {
    const version = ++loadVersion.current;
    try {
      const text = await api('GET', 'shop');
      if (version !== loadVersion.current) return;
      setOffline(false);
      // без изменений не перерисовываем каталог
      if (text !== last.current) { last.current = text; setServer(JSON.parse(text)) }
    } catch (e) { console.warn(e); if (version === loadVersion.current) setOffline(true) }
  };

  useEffect(() => {
    try { const l = localStorage.getItem('polka-lang'); if (l === 'kk' || l === 'en') setLangState(l) } catch { }
    setCartState(read('polka-cart', {}));
    setFav(read('polka-fav', {}));
    load();
    const id = setInterval(() => { if (!document.hidden) load() }, 15000);
    return () => clearInterval(id);
  }, []);

  const hidden = useMemo<Record<string, boolean>>(() => Object.fromEntries(server.hidden.map(id => [id, true])), [server]);
  const catalog = useMemo(() => [...PRODUCTS, ...lots.filter(l => l.status === 'ok').map(lotToProduct)], [lots]);
  const visible = useMemo(() => catalog.filter(p => !hidden[p.id]), [catalog, hidden]);

  const setCart = (c: Record<string, number>) => { setCartState(c); write('polka-cart', c) };

  return {
    lang, cart, fav, hidden, lots, catalog, visible, orders, admin, account, offline,
    t: (s: string) => translate(lang, s),
    setLang(l: Lang) { setLangState(l); try { localStorage.setItem('polka-lang', l) } catch { } },
    addToCart(id: string, by = 1) {
      const c = { ...cart, [id]: (cart[id] || 0) + by };
      if (c[id] < 1) delete c[id];
      setCart(c);
    },
    clearCart: () => setCart({}),
    toggleFav(id: string) {
      const f = { ...fav };
      if (f[id]) delete f[id]; else f[id] = 1;
      setFav(f); write('polka-fav', f);
    },
    async saveOrder(o: Order) {
      try {
        return JSON.parse(await api('POST', 'orders', o)) as Pick<Order, 'oid' | 'total'>;
      } finally { void load() }
    },
    async saveLot(form: FormData, edit: boolean) {
      await api(edit ? 'PUT' : 'POST', 'lots', form);
      await load();
    },
    async markRead(n: AccountNotice) {
      await api('PATCH', 'account', { id: n.id, target: n.target, kind: n.kind });
      await load();
    },
    async signIn(email: string, password: string, register: boolean) { await api('POST', 'account', { email, password, register }); await load() },
    async signOut() { await api('DELETE', 'account'); await load() },
    async login(password: string) { await api('POST', 'session', { password }); await load() },
    async logout() { await api('DELETE', 'session'); await load() },
    async setLotStatus(id: string, status: 'ok' | 'no' | 'off', reason?: string, own?: boolean) { await api('PATCH', 'lots', { id, status, reason, own }); await load() },
    async setOrderStatus(id: string, status: string, tracking?: string, own?: boolean) { await api('PATCH', 'orders', { id, status, tracking, own }); await load() },
    async setHidden(id: string, off: boolean) {
      await api('PUT', 'hidden', { id, off });
      await load();
      if (off && cart[id]) { const c = { ...cart }; delete c[id]; setCart(c) }
    },
  };
}

const Ctx = createContext<ReturnType<typeof useStore> | null>(null);
export const StoreProvider = ({ children }: { children: ReactNode }) => <Ctx value={useStore()}>{children}</Ctx>;
export const useShop = () => useContext(Ctx)!;

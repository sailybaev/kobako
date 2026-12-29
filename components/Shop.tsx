'use client';
import { useEffect, useRef, useState } from 'react';
import type { Filters, Lot } from '@/lib/data';
import type { Lang } from '@/lib/i18n';
import { petalBurst, still } from '@/lib/motion';
import { useShop } from '@/lib/store';
import Account from './Account';
import Admin from './Admin';
import Cart from './Cart';
import Catalog from './Catalog';
import Detail from './Detail';
import Header from './Header';
import Hero from './Hero';
import { Footer, Help, Safe, Sell } from './Sections';
import SellForm from './SellForm';

export default function Shop() {
  const { lang, setLang, t, visible } = useShop();
  const [filters, setFilters] = useState<Filters>({ q: '', cat: 'all', sort: 'new', ex: false, stock: true, fav: false, min: '', max: '' });
  const [overlay, setOverlay] = useState<null | 'cart' | 'detail' | 'sell' | 'admin' | 'account'>(null);
  const [editing, setEditing] = useState<Lot>();
  const openSell = (lot?: Lot) => { setEditing(lot); setOverlay('sell') };
  const [detail, setDetail] = useState<{ id: string; from: DOMRect } | null>(null);
  const [picked, setPicked] = useState<Lang | null>(null);
  const [swap, setSwap] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const product = visible.find(p => p.id === detail?.id);
  // открытую фигурку мог удалить админ
  const active = overlay === 'detail' && !product ? null : overlay;
  const close = () => setOverlay(null);
  const patch = (f: Partial<Filters>) => setFilters(old => ({ ...old, ...f }));
  const openDetail = (id: string, el: Element) => { setDetail({ id, from: el.getBoundingClientRect() }); setOverlay('detail') };

  const title = t('Кобако — маркетплейс фигурок');
  useEffect(() => { document.documentElement.lang = lang; document.title = title }, [lang, title]);

  useEffect(() => { document.body.classList.toggle('lock', !!active) }, [active]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') close() };
    const hash = () => { if (location.hash === '#admin') setOverlay('admin') };
    hash();
    document.addEventListener('keydown', key);
    addEventListener('hashchange', hash);
    return () => { document.removeEventListener('keydown', key); removeEventListener('hashchange', hash) };
  }, []);
  useEffect(() => {
    if (overlay !== 'admin') return;
    return () => { if (location.hash === '#admin') history.replaceState(null, '', location.pathname + location.search) };
  }, [overlay]);

  const changeLang = (l: Lang, btn: Element) => {
    if (l === (picked ?? lang)) return;
    if (still()) return setLang(l);
    clearTimeout(timer.current);
    setPicked(l);
    setSwap('swap-out');
    petalBurst(btn);
    timer.current = setTimeout(() => {
      setLang(l); setPicked(null); setSwap('swap-in');
      timer.current = setTimeout(() => setSwap(''), 450);
    }, 220);
  };

  return (
    <div id="app" className={swap}>
      <Header q={filters.q} onSearch={q => patch({ q })} picked={picked ?? lang} onLang={changeLang} onCart={() => setOverlay('cart')} onAccount={() => setOverlay('account')} />
      <Hero />
      <Catalog filters={filters} patch={patch} onOpen={openDetail} />
      <Sell onSell={() => openSell()} />
      <Safe />
      <Help />
      <Footer onAdmin={() => setOverlay('admin')} />
      <Detail open={active === 'detail'} product={product} from={detail?.from} onOpen={openDetail} onClose={close} />
      {active === 'sell' && <SellForm lot={editing} onClose={() => setOverlay(editing ? 'account' : null)} onAccount={() => setOverlay('account')} />}
      <Account open={active === 'account'} onClose={close} onSell={openSell} />
      {active === 'admin' && <Admin onClose={close} />}
      <Cart open={active === 'cart'} onClose={close} onAccount={() => setOverlay('account')} />
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import type { Lang } from '@/lib/i18n';
import { useShop } from '@/lib/store';
import { Mark } from './Art';

const LANGS: [Lang, string][] = [['ru', 'РУ'], ['kk', 'ҚАЗ'], ['en', 'EN']];

export function Logo() {
  const { t } = useShop();
  return <a className="logo" href="#" aria-label={t('Кобако — на главную')}><Mark /><span className="wm">{t('Кобако')}</span></a>;
}

export default function Header({ q, onSearch, picked, onLang, onCart, onAccount }: {
  q: string; onSearch(q: string): void; picked: Lang; onLang(l: Lang, btn: Element): void; onCart(): void; onAccount(): void;
}) {
  const { t, lang, cart, visible, account } = useShop();
  const [slim, setSlim] = useState(false);
  const box = useRef<HTMLDivElement>(null), ind = useRef<HTMLElement>(null);
  const count = visible.reduce((n, p) => n + (cart[p.id] || 0), 0);

  // шапка сжимается при прокрутке
  useEffect(() => {
    const f = () => setSlim(scrollY > 30);
    f();
    addEventListener('scroll', f, { passive: true });
    return () => removeEventListener('scroll', f);
  }, []);
  useEffect(() => {
    const ro = new ResizeObserver(() => {
      const b = box.current!.querySelector<HTMLElement>(`[data-l="${picked}"]`)!;
      ind.current!.style.width = b.offsetWidth + 'px';
      ind.current!.style.transform = `translateX(${b.offsetLeft - 4}px)`;
    });
    ro.observe(box.current!);
    return () => ro.disconnect();
  }, [picked]);

  return (
    <header className={slim ? 'top slim' : 'top'}><div className="in">
      <Logo />
      <input type="search" value={q} onChange={e => onSearch(e.target.value)} placeholder={t('Найти фигурку, персонажа или аниме')} aria-label={t('Поиск')} />
      <nav><a href="#shop">{t('Каталог')}</a><a href="#sell">{t('Продать')}</a><a href="#safe">{t('Гарантии')}</a><a href="#help">{t('Помощь')}</a></nav>
      <div className="lang" role="radiogroup" aria-label="Язык · Тіл · Language" ref={box}>
        <i className="lind" ref={ind} />
        {LANGS.map(([l, label]) => <button key={l} type="button" role="radio" data-l={l} aria-checked={l === lang} onClick={e => onLang(l, e.currentTarget)}>{label}</button>)}
      </div>
      <button type="button" className={account ? 'cartb accb in-acc' : 'cartb accb'} aria-label={t(account ? 'Аккаунт' : 'Войти')} title={account?.email ?? t('Войти')} onClick={onAccount}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M4 20c1-4 4-6 8-6s7 2 8 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      </button>
      <button className="cartb" id="openCart" aria-label={t('Открыть корзину')} onClick={onCart}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2.2l2.1 10.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.5L20.6 8H6.4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><circle cx="10" cy="20" r="1.6" fill="currentColor" /><circle cx="17" cy="20" r="1.6" fill="currentColor" /></svg>
        <span className="ctx">{t('Корзина')}</span> <b>{count}</b>
      </button>
    </div></header>
  );
}

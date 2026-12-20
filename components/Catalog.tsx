import { useState, type CSSProperties, type PointerEvent } from 'react';
import { CATS, filterProducts, rub, type Filters, type Product } from '@/lib/data';
import { bump, still } from '@/lib/motion';
import { useShop } from '@/lib/store';
import AddButton from './AddButton';
import { Box, ExBadge } from './Art';

const SORTS: [Filters['sort'], string][] = [['new', 'Новые'], ['cheap', 'Дешевле'], ['exp', 'Дороже']];
type Open = (id: string, el: Element) => void;

// коробка наклоняется вслед за курсором
function tilt(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== 'mouse' || still()) return;
  const r = e.currentTarget.querySelector('.ph')!.getBoundingClientRect();
  e.currentTarget.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 14).toFixed(1) + 'deg');
  e.currentTarget.style.setProperty('--rx', (-((e.clientY - r.top) / r.height - .5) * 10).toFixed(1) + 'deg');
}
function untilt(e: PointerEvent<HTMLElement>) {
  e.currentTarget.style.removeProperty('--rx');
  e.currentTarget.style.removeProperty('--ry');
}

function Card({ p, n, onOpen }: { p: Product; n: number; onOpen: Open }) {
  const { t, fav, toggleFav } = useShop();
  const liked = !!fav[p.id];
  const onButton = (target: EventTarget) => !!(target as Element).closest('button');
  return (
    <article className={p.ex ? 'p pex' : 'p'} style={{ '--i': Math.min(n, 11) } as CSSProperties} tabIndex={0} aria-label={`${t('Подробнее')}: ${t(p.name)}`}
      onClick={e => { if (!onButton(e.target)) onOpen(p.id, e.currentTarget) }}
      onKeyDown={e => { if (e.key === 'Enter' && !onButton(e.target)) onOpen(p.id, e.currentTarget) }}
      onPointerMove={tilt} onPointerLeave={untilt}>
      <div className="ph" style={{ '--fc': p.col } as CSSProperties}>
        <i className="burst" /><i className="glowb" /><Box p={p} />
        <button type="button" className={liked ? 'hrt on' : 'hrt'} aria-label={t('В избранное')} aria-pressed={liked}
          onClick={e => { toggleFav(p.id); if (!liked) bump(e.currentTarget, [1, 1.5, 1], 400) }}>♥</button>
        {p.ex && <ExBadge ex={p.ex} name={p.name} />}
        {p.no && <span className="no">{p.no}</span>}
      </div>
      <div className="pb">
        <small>{t(p.u)}</small><h3>{t(p.name)}</h3>
        <div className="pr">{rub(p.price)}{p.old > 0 && <s>{rub(p.old)}</s>}</div>
        <div className="sel">{t('Продавец')}: {t(p.s)}</div><span className="cond">{t('Коробка')}: {t(p.cond)}</span>
        <AddButton p={p} />
      </div>
    </article>
  );
}

export default function Catalog({ filters: f, patch, onOpen }: { filters: Filters; patch(f: Partial<Filters>): void; onOpen: Open }) {
  const { t, fav, visible } = useShop();
  const items = filterProducts(visible, f, fav, t);
  const key = JSON.stringify(f);
  const [initialKey] = useState(key);
  return (
    <section id="shop" className="band"><div className="in">
      <h2>{t('Каталог')}</h2>
      <div className="cats">{CATS.map(([k, l]) => <button key={k} type="button" aria-pressed={k === f.cat} onClick={() => patch({ cat: k })}>{t(l)}</button>)}</div>
      <div className="bar">
        <label><input type="checkbox" checked={f.ex} onChange={e => patch({ ex: e.target.checked })} /> {t('Только эксклюзивы')}</label>
        <label><input type="checkbox" checked={f.stock} onChange={e => patch({ stock: e.target.checked })} /> {t('В наличии')}</label>
        <label><input type="checkbox" checked={f.fav} onChange={e => patch({ fav: e.target.checked })} /> {t('Избранное')} <b className="favn">{Object.keys(fav).length}</b></label>
        <div className="price" role="group" aria-label={t('Цена, тенге')}>
          <input type="number" inputMode="numeric" min="0" step="500" value={f.min} onChange={e => patch({ min: e.target.value })} placeholder={t('Цена от')} aria-label={t('Цена от')} />
          <span>—</span>
          <input type="number" inputMode="numeric" min="0" step="500" value={f.max} onChange={e => patch({ max: e.target.value })} placeholder={t('до, ₸')} aria-label={t('Цена до')} />
        </div>
        <div className="srt" role="group" aria-label={t('Сортировка')}>
          <span>{t('Сортировка')}</span>
          {SORTS.map(([s, l]) => <button key={s} type="button" aria-pressed={s === f.sort} onClick={() => patch({ sort: s })}>{t(l)}</button>)}
        </div>
      </div>
      {/* новый key при смене фильтров заново проигрывает появление карточек */}
      <div key={key} className={key === initialKey ? 'grid' : 'grid enter'}>
        {items.map((p, n) => <Card key={p.id} p={p} n={n} onOpen={onOpen} />)}
        {!items.length && <div className="none">{t('Ничего не нашлось. Попробуйте другой запрос или уберите фильтры.')}</div>}
      </div>
      <p className="smp">{t('Лоты, цены и продавцы на этой странице — пример для макета.')}</p>
    </div></section>
  );
}

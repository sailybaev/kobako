import { Fragment, useLayoutEffect, useRef } from 'react';
import { boxSVG, fig, sceneArt } from '@/lib/art';
import { rub, type Product } from '@/lib/data';
import { BIO, type Lang, type T } from '@/lib/i18n';
import { still, wow } from '@/lib/motion';
import { useShop } from '@/lib/store';
import AddButton from './AddButton';
import { Box, ExBadge, LotPhotos, Svg } from './Art';

const exText = (s: string, lang: Lang, t: T) => lang === 'ru' ? s : s.replace(/Эксклюзив/, t('Эксклюзив'))
  .replace(/металлик/i, t('Металлик').toLowerCase()).replace(/флок/i, t('Флок').toLowerCase());
const relTitle = (u: string, lang: Lang) => lang === 'en' ? `More from ${u}` : lang === 'kk' ? `«${u}» аниме-сінен тағы` : `Ещё из «${u}»`;

export default function Detail({ open, product: p, from, onOpen, onClose }: {
  open: boolean; product?: Product; from?: DOMRect; onOpen(id: string, el: Element): void; onClose(): void;
}) {
  const { t, lang, visible } = useShop();
  const box = useRef<HTMLDivElement>(null), x = useRef<HTMLButtonElement>(null);

  // from — новый объект при каждом открытии, поэтому анимация не повторяется от других обновлений
  useLayoutEffect(() => {
    if (!open || !from) return;
    box.current!.scrollTop = 0;
    x.current!.focus({ preventScroll: true });
    if (!still()) wow(box.current!, from);
  }, [open, from]);

  const related = visible.filter(r => r.u === p?.u && r.id !== p.id);
  const spec = p ? [
    ['Номер в серии', p.no || t('не указан')], ['Выпуск', p.ex ? exText(p.ex, lang, t) : t('обычный')],
    ['Высота', t(/25 см/.test(p.name) ? 'около 25 см' : 'около 9,5 см')], ['Материал', t('винил, коробка с окном')],
    ['Коробка', t(p.cond).toLowerCase()], ['Продавец', t(p.s)],
    ['Наличие', t(p.stock ? 'в наличии, 1 шт' : 'продано')], ['Доставка', t('2–7 дней по Казахстану')],
  ] : [];

  return (
    <div className={open ? 'md on' : 'md'} role="dialog" aria-modal="true" aria-labelledby="mdT" onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className={open ? 'mbox flip' : 'mbox'} ref={box}>
        {p && <Fragment key={p.id}>
          <button type="button" className="mx" ref={x} aria-label={t('Закрыть')} onClick={onClose}>×</button>
          {p.photos?.length ? <LotPhotos id={p.id.slice(1)} photos={p.photos} /> : <div className="mimg">
            <div className={'scene sc-' + p.c}><i className="sm" /><Svg html={sceneArt(p.c)} /></div>
            <i className="glow" />
            <div className="bx"><Svg html={boxSVG(p.col, false)} /></div>
            <div className="fg"><Svg html={fig(p.col, p.id)} /></div>
            {p.no && <span className="no">{p.no}</span>}
            {p.ex && <ExBadge ex={p.ex} name={p.name} />}
          </div>}
          <div className="minfo">
            <small>{t(p.u)}</small><h2 id="mdT">{t(p.name)}</h2>
            <div className="pr">{rub(p.price)}{p.old > 0 && <s>{rub(p.old)}</s>}</div>
            <AddButton p={p} big />
            <h3>{t('О персонаже')}</h3><p>{p.bi !== undefined && lang !== 'ru' ? BIO[lang][p.bi] : t(p.bio)}</p>
            <h3>{t('Характеристики')}</h3>
            <dl>{spec.map(([k, v]) => <div key={k}><dt>{t(k)}</dt><dd>{v}</dd></div>)}</dl>
            {related.length > 0 && <>
              <h3>{relTitle(t(p.u), lang)}</h3>
              <div className="rel">{related.map(r => (
                <button key={r.id} type="button" className={r.ex ? 'rc rex' : 'rc'} aria-label={t(r.name)} onClick={e => onOpen(r.id, e.currentTarget)}>
                  <span className="rt"><Box p={r} /></span><b>{t(r.name)}</b><small>{r.stock ? rub(r.price) : t('Продано')}</small>
                </button>
              ))}</div>
            </>}
            <p className="mnote">{t('Цена, продавец и доставка — пример.')}</p>
          </div>
        </Fragment>}
      </div>
    </div>
  );
}

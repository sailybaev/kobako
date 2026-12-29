import { IC, ICON, boxSVG } from '@/lib/art';
import { photoUrl, type PhotoSlot } from '@/lib/data';
import { useShop } from '@/lib/store';

// display:contents — обёртка не участвует в раскладке, стили видят svg как прямого потомка
export const Svg = ({ html }: { html: string }) =>
  <span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: html }} />;

export function LotPhotos({ id, photos }: { id: string; photos: PhotoSlot[] }) {
  const { t } = useShop();
  return <div className="lot-photos">{photos.map(slot => (
    <img key={slot} loading="lazy" src={photoUrl(id, slot)} alt={t(slot === 'figure' ? 'Фото фигурки' : 'Фото коробки')} />
  ))}</div>;
}

export const Box = ({ p }: { p: { id: string; col: string; photos?: PhotoSlot[] } }) =>
  p.photos?.length ? <LotPhotos id={p.id.slice(1)} photos={[p.photos.includes('figure') ? 'figure' : p.photos[0]]} /> : <Svg html={boxSVG(p.col, true, p.id)} />;

export const Mark = () => <span className="mark"><Svg html={ICON} /></span>;

export function ExBadge({ ex, name }: { ex: string; name: string }) {
  const { t } = useShop();
  const low = (ex + ' ' + name).toLowerCase();
  const tags: [keyof typeof IC, string, string][] = [];
  if (low.includes('chase')) tags.push(['gem', 'Chase', 'k-chase']);
  if (low.includes('светит')) tags.push(['moon', t('Светится'), 'k-glow']);
  if (low.includes('металлик')) tags.push(['metal', t('Металлик'), 'k-metal']);
  if (low.includes('флок')) tags.push(['flock', t('Флок'), 'k-flock']);
  for (const s of ex.replace(/^Эксклюзив,?\s*/i, '').split(',').map(s => s.trim()))
    if (s && !/chase|светит|металлик|флок/i.test(s)) tags.push(['shop', s, 'k-shop']);
  return (
    <span className="exs">
      <span className="exb"><Svg html={IC.star} />{t('Эксклюзив')}</span>
      {tags.map(([icon, text, cls], i) => <span key={i} className={'exk ' + cls}><Svg html={IC[icon]} />{text}</span>)}
    </span>
  );
}

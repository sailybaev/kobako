import type { Product } from '@/lib/data';
import { bump, fly } from '@/lib/motion';
import { useShop } from '@/lib/store';

export default function AddButton({ p, big }: { p: Product; big?: boolean }) {
  const { t, cart, addToCart } = useShop();
  const n = cart[p.id];
  const single = p.id.startsWith('u');
  return (
    <button type="button" className={'add' + (n ? ' in-c' : '')} disabled={!p.stock || !!(single && n)}
      onClick={e => { addToCart(p.id); fly(e.currentTarget); bump(e.currentTarget, [.92, 1.04, 1]) }}>
      {!p.stock ? t('Продано') : n ? `${t('В корзине')} · ${n} ${t('шт')}${big && !single ? ' — ' + t('добавить ещё') : ''}` : t('В корзину')}
    </button>
  );
}

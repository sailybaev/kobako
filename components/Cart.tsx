import { useState, type FormEvent } from 'react';
import { rub, type Order } from '@/lib/data';
import type { Lang } from '@/lib/i18n';
import { useShop } from '@/lib/store';
import { Box } from './Art';

const orderMsg = (id: string, n: string, s: string, ok: boolean): Record<Lang, [string, string]> => ({
  ru: [`Заказ №${id} оформлен`, `Спасибо, ${n}! Сумма ${s}. ${ok ? 'Мы свяжемся с вами по телефону, чтобы подтвердить заказ.' : 'Не получилось отправить заказ на сервер, он сохранён только в этом браузере.'}`],
  kk: [`№${id} тапсырыс рәсімделді`, `Рақмет, ${n}! Сомасы ${s}. ${ok ? 'Тапсырысты растау үшін сізге телефон арқылы хабарласамыз.' : 'Тапсырысты серверге жіберу мүмкін болмады, ол тек осы браузерде сақталды.'}`],
  en: [`Order #${id} placed`, `Thank you, ${n}! Total ${s}. ${ok ? 'We will call you to confirm the order.' : 'Couldn’t send the order to the server; it is saved in this browser only.'}`],
});

export default function Cart({ open, onClose, onAccount }: { open: boolean; onClose(): void; onAccount(): void }) {
  const { t, lang, account, cart, visible, addToCart, clearCart, saveOrder } = useShop();
  const [busy, setBusy] = useState(false);
  const [placed, setPlaced] = useState<{ order: Order; ok: boolean } | null>(null);
  const items = visible.filter(p => cart[p.id]);
  const total = items.reduce((s, p) => s + p.price * cart[p.id], 0);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!items.length || busy) return;
    const form = e.currentTarget, f = new FormData(form), val = (k: string) => String(f.get(k)).trim();
    const order: Order = {
      oid: Date.now().toString(36).toUpperCase(), at: Date.now(), name: val('name'), phone: val('phone'), addr: val('addr'),
      lines: items.map(p => ({ id: p.id, name: p.name, u: p.u, price: p.price, qty: cart[p.id] })), total, status: 'new',
    };
    setBusy(true);
    const ok = await saveOrder(order);
    setBusy(false);
    clearCart();
    form.reset();
    setPlaced({ order, ok });
  };
  const [title, text] = placed ? orderMsg(placed.order.oid, placed.order.name, rub(placed.order.total), placed.ok)[lang] : [];

  return <>
    <div className={open ? 'ov on' : 'ov'} onClick={onClose} />
    <aside className={open ? 'dr on' : 'dr'} aria-label={t('Корзина')} inert={!open}>
      <div className="dh"><h2>{t('Корзина')}</h2><button type="button" className="x" aria-label={t('Закрыть')} onClick={onClose}>×</button></div>
      <div className="db">
        {items.map(p => (
          <div key={p.id} className="ci"><div className="t"><Box p={p} /></div>
            <div><b>{t(p.name)}</b><small>{t(p.u)} · {rub(p.price)}</small></div>
            <div className="q">
              <button type="button" aria-label={t('Меньше')} onClick={() => addToCart(p.id, -1)}>−</button><span>{cart[p.id]}</span>
              <button type="button" aria-label={t('Больше')} onClick={() => addToCart(p.id)}>+</button>
            </div>
          </div>
        ))}
        {!items.length && (placed
          ? <div className="ok" role="status"><h3>{title}</h3><p>{text}</p></div>
          : <p style={{ color: 'var(--mute)', padding: '24px 0' }}>{t('Корзина пока пустая. Загляните в каталог.')}</p>)}
      </div>
      <form className="df" onSubmit={submit}>
        <div className="tot"><span>{t('Итого')}</span><span>{rub(total)}</span></div>
        {!account && <button type="button" className="alink" onClick={onAccount}>{t('Войдите, чтобы видеть заказ в аккаунте')}</button>}
        <input name="name" required placeholder={t('Имя')} autoComplete="name" />
        <input name="phone" required type="tel" placeholder={t('Телефон')} autoComplete="tel" />
        <input name="addr" required placeholder={t('Город и адрес доставки')} autoComplete="street-address" />
        <button className="go" type="submit" disabled={busy || !items.length}>{t(busy ? 'Отправляем…' : 'Оформить заказ')}</button>
        <small style={{ color: 'var(--mute)', fontSize: 13 }}>{t('Онлайн-оплата пока не подключена: после заказа продавец свяжется с вами по телефону.')}</small>
      </form>
    </aside>
  </>;
}

import { useRef, useState, type FormEvent } from 'react';
import { rub, type Order } from '@/lib/data';
import type { Lang } from '@/lib/i18n';
import { useShop } from '@/lib/store';
import { Box } from './Art';

const orderMsg = (id: string, n: string, s: string): Record<Lang, [string, string]> => ({
  ru: [`Заказ №${id} оформлен`, `Спасибо, ${n}! Сумма ${s}. Мы свяжемся с вами по телефону, чтобы подтвердить заказ.`],
  kk: [`№${id} тапсырыс рәсімделді`, `Рақмет, ${n}! Сомасы ${s}. Тапсырысты растау үшін сізге телефон арқылы хабарласамыз.`],
  en: [`Order #${id} placed`, `Thank you, ${n}! Total ${s}. We will call you to confirm the order.`],
});

export default function Cart({ open, onClose, onAccount }: { open: boolean; onClose(): void; onAccount(): void }) {
  const { t, lang, account, cart, catalog, visible, addToCart, clearCart, saveOrder } = useShop();
  const [busy, setBusy] = useState(false);
  const [placed, setPlaced] = useState<Order | null>(null);
  const [error, setError] = useState('');
  const [pending, setPending] = useState<{ order: Order; email?: string } | null>(null);
  const attempt = useRef<{ key: string; id: string } | null>(null);
  const items = catalog.filter(p => cart[p.id]);
  const missing = Object.keys(cart).filter(id => !catalog.some(p => p.id === id));
  const available = new Set(visible.filter(p => p.stock).map(p => p.id));
  const unavailable = missing.length > 0 || items.some(p => !available.has(p.id));
  const remove = (id: string) => addToCart(id, -cart[id]);
  const total = items.reduce((s, p) => s + p.price * cart[p.id], 0);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!items.length || busy || unavailable) return;
    const form = e.currentTarget, f = new FormData(form), val = (k: string) => String(f.get(k)).trim();
    const order: Order = {
      oid: '', at: Date.now(), name: val('name'), phone: val('phone'), addr: val('addr'),
      lines: items.map(p => ({ id: p.id, name: p.name, u: p.u, price: p.price, qty: cart[p.id] })), total, status: 'new',
    };
    const key = JSON.stringify([account?.email, order.name, order.phone, order.addr, order.lines]);
    if (attempt.current?.key !== key) {
      const bytes = crypto.getRandomValues(new Uint8Array(8));
      attempt.current = { key, id: Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('').toUpperCase() };
    }
    order.oid = attempt.current.id;
    await send(order, form);
  };
  const send = async (order: Order, form?: HTMLFormElement) => {
    setBusy(true);
    setError('');
    setPlaced(null);
    setPending(null);
    try {
      const result = await saveOrder(order);
      if (Object.keys(cart).length === order.lines.length && order.lines.every(l => cart[l.id] === l.qty)) clearCart();
      form?.reset();
      setPlaced({ ...order, ...result });
      attempt.current = null;
    } catch (e) {
      const status = (e as { status?: number }).status;
      if (status === 409) setError('Наличие или цена изменились. Проверьте корзину.');
      else {
        setError('Не удалось оформить заказ. Попробуйте ещё раз.');
        if (!status || status >= 500) setPending({ order, email: account?.email });
      }
    } finally { setBusy(false) }
  };
  const [title, text] = placed ? orderMsg(placed.oid, placed.name, rub(placed.total))[lang] : [];

  return <>
    <div className={open ? 'ov on' : 'ov'} onClick={onClose} />
    <aside className={open ? 'dr on' : 'dr'} aria-label={t('Корзина')} inert={!open}>
      <div className="dh"><h2>{t('Корзина')}</h2><button type="button" className="x" aria-label={t('Закрыть')} onClick={onClose}>×</button></div>
      <div className="db">
        {items.map(p => (
          <div key={p.id} className="ci"><div className="t"><Box p={p} /></div>
            <div><b>{t(p.name)}</b><small>{t(p.u)} · {rub(p.price)}</small></div>
            {!available.has(p.id) ? <button type="button" disabled={busy} onClick={() => remove(p.id)}>{t('Убрать недоступный лот')}</button> :
              <div className="q">
                <button type="button" disabled={busy} aria-label={t('Меньше')} onClick={() => addToCart(p.id, -1)}>−</button><span>{cart[p.id]}</span>
                <button type="button" disabled={busy || cart[p.id] >= (p.id.startsWith('u') ? 1 : 99)} aria-label={t('Больше')} onClick={() => addToCart(p.id)}>+</button>
              </div>}

          </div>
        ))}
        {missing.map(id => <div className="ci" key={id}><span>{t('Недоступный лот')}</span><button type="button" disabled={busy} onClick={() => remove(id)}>{t('Убрать недоступный лот')}</button></div>)}
        {placed && <div className="ok" role="status"><h3>{title}</h3><p>{text}</p></div>}
        {!items.length && !missing.length && !placed && <p style={{ color: 'var(--mute)', padding: '24px 0' }}>{t('Корзина пока пустая. Загляните в каталог.')}</p>}
      </div>
      <form className="df" onSubmit={submit}>
        <div className="tot"><span>{t('Итого')}</span><span>{rub(total)}</span></div>
        {!account && <button type="button" className="alink" onClick={onAccount}>{t('Войдите, чтобы видеть заказ в аккаунте')}</button>}
        <input name="name" required placeholder={t('Имя')} autoComplete="name" />
        <input name="phone" required type="tel" placeholder={t('Телефон')} autoComplete="tel" />
        <input name="addr" required placeholder={t('Город и адрес доставки')} autoComplete="street-address" />
        <button className="go" type="submit" disabled={busy || unavailable || !items.length}>{t(busy ? 'Отправляем…' : 'Оформить заказ')}</button>
        {pending && pending.email === account?.email && <button type="button" className="alink" disabled={busy}
          onClick={e => { void send(pending.order, e.currentTarget.form ?? undefined) }}>
          {t('Проверить отправку заказа')}
        </button>}
        {error && <p className="smsg" role="alert">{t(error)}</p>}
        <small style={{ color: 'var(--mute)', fontSize: 13 }}>{t('Онлайн-оплата пока не подключена: после заказа продавец свяжется с вами по телефону.')}</small>
      </form>
    </aside>
  </>;
}

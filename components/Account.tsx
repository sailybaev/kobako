import { useEffect, useRef, useState, type FormEvent } from 'react';
import { LOT_STATUS, STATUS, canCancelOrder, catName, rub, type AccountNotice, type Lot } from '@/lib/data';
import { useShop } from '@/lib/store';
import { Bell, Package, ShoppingBag, X } from 'lucide-react';
import { DashboardButton, DashboardShell } from './block/dashboard-shell';
import { LotPhotos } from './Art';

const ERRORS: Record<number, string> = {
  400: 'Проверьте email и пароль', 401: 'Неверный email или пароль',
  409: 'Такой email уже зарегистрирован', 429: 'Слишком много попыток. Подождите 15 минут.',
};
const LOCALE = { ru: 'ru-RU', kk: 'kk-KZ', en: 'en-GB' };

export default function Account({ open, onClose, onSell }: { open: boolean; onClose(): void; onSell(lot?: Lot): void }) {
  const { t, account } = useShop();
  return (
    <div className={open ? 'md on' : 'md'} role="dialog" aria-modal="true" aria-labelledby="accT" inert={!open} onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      {account ? <Cabinet key={account.email} open={open} onClose={onClose} onSell={onSell} /> : <div className="sbox">
        <button className="mx" type="button" aria-label={t('Закрыть')} onClick={onClose}>×</button>
        <SignIn open={open} />
      </div>}
    </div>
  );
}

function SignIn({ open }: { open: boolean }) {
  const { t, signIn } = useShop();
  const [register, setRegister] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const email = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setErr('');
    // окно ещё проявляется: сразу поставить фокус нельзя
    const id = setTimeout(() => email.current?.focus(), 50);
    return () => clearTimeout(id);
  }, [open]);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    const f = new FormData(e.currentTarget);
    setBusy(true);
    setErr('');
    try { await signIn(String(f.get('email')), String(f.get('password')), register) } catch (e) {
      setErr(ERRORS[(e as { status?: number }).status ?? 0] ?? 'Нет связи с сервером. Попробуйте ещё раз чуть позже.');
    }
    setBusy(false);
  };
  return (
    <form className="acc" onSubmit={submit}>
      <h2 id="accT">{t(register ? 'Регистрация' : 'Войти')}</h2>
      <label>Email<input ref={email} name="email" type="email" required maxLength={254} autoComplete="email" /></label>
      <label>{t('Пароль')}<input name="password" type="password" required minLength={register ? 8 : undefined} maxLength={200}
        autoComplete={register ? 'new-password' : 'current-password'} placeholder={register ? t('Не меньше 8 символов') : undefined} /></label>
      <button className="go" type="submit" disabled={busy}>{t(register ? 'Создать аккаунт' : 'Войти')}</button>
      <p className="smsg" role="alert">{t(err)}</p>
      <button type="button" className="alink" onClick={() => { setRegister(!register); setErr('') }}>{t(register ? 'Уже есть аккаунт? Войти' : 'Нет аккаунта? Зарегистрироваться')}</button>
    </form>
  );
}

function Cabinet({ open, onClose, onSell }: { open: boolean; onClose(): void; onSell(lot?: Lot): void }) {
  const { t, lang, account, setLotStatus, setOrderStatus, signOut, markRead } = useShop();
  const [tab, setTab] = useState('orders');
  const [target, setTarget] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const heading = useRef<HTMLSpanElement>(null);
  const { email, orders, lots, notices } = account!;
  const unread = notices.filter(n => !n.read).length;

  useEffect(() => {
    if (open) heading.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open || !target) return;
    const item = document.getElementById(target);
    item?.focus({ preventScroll: true });
    item?.scrollIntoView({ block: 'nearest' });
  }, [open, tab, target]);

  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    setErr('');
    try { await action() } catch { setErr('Не удалось сохранить изменения. Попробуйте ещё раз.') }
    finally { setBusy(false) }
  };
  const openNotice = (n: AccountNotice) => {
    const section = n.kind === 'lot' ? 'lots' : 'orders';
    setTab(section);
    setTarget('cabinet-' + section + '-' + n.target);
    if (!n.read) void run(() => markRead(n));
  };

  return <div className="cabinet">
    <DashboardShell
      navigationLabel={t('Аккаунт')}
      brand={{ name: t('Кобако'), description: email }}
      navigation={[{ id: 'account', items: [
        { id: 'orders', label: t('Мои заказы'), icon: ShoppingBag },
        { id: 'lots', label: t('Мои лоты'), icon: Package },
        { id: 'notices', label: t('Уведомления'), icon: Bell, count: unread || undefined },
      ] }]}
      activeItemId={tab}
      onActiveItemChange={id => { setTab(id); setTarget(''); setErr('') }}
      title={<span id="accT" tabIndex={-1} ref={heading}>{t(tab === 'orders' ? 'Мои заказы' : tab === 'lots' ? 'Мои лоты' : 'Уведомления')}</span>}
      headingLevel={2}
      headerActions={<>
        <DashboardButton variant="ghost" disabled={busy} onClick={() => run(signOut)}>{t('Выйти')}</DashboardButton>
        <DashboardButton variant="ghost" size="icon" aria-label={t('Закрыть')} onClick={onClose}><X /></DashboardButton>
      </>}
      toolbarActions={tab === 'lots' ? <DashboardButton variant="primary" onClick={() => onSell()}>{t('Выставить лот')}</DashboardButton> : undefined}
    >
      <div className="cabinet-content">
        {err && <p className="smsg" role="alert">{t(err)}</p>}
        {tab === 'orders' && <>
          {orders.map(o => (
            <article key={o.oid} id={'cabinet-orders-' + o.oid} tabIndex={-1} className={'ord st-' + o.status}>
              <div className="oh"><b>№{o.oid}</b><span>{new Date(o.at).toLocaleDateString(LOCALE[lang])}</span><b className="ost">{t(STATUS[o.status])}</b></div>
              <ul>{o.lines.map((l, i) => <li key={i}>{t(l.name)} <span>× {l.qty}</span><b>{rub(l.price * l.qty)}</b></li>)}</ul>
              <div className="ot">{t('Итого')} <b>{rub(o.total)}</b></div>
              {o.tracking && <p>{t('Трек-номер')} <b>{o.tracking}</b></p>}
              {canCancelOrder(o.status) && <DashboardButton variant="secondary" disabled={busy}
                onClick={() => { if (confirm(t('Отменить этот заказ?'))) void run(() => setOrderStatus(o.oid, 'cancel', undefined, true)) }}>
                {t('Отменить заказ')}
              </DashboardButton>}
            </article>
          ))}
          {!orders.length && <p className="aempty">{t('Заказов пока нет.')}</p>}
        </>}
        {tab === 'lots' && <>
          {lots.map(l => <article key={l.lid} id={'cabinet-lots-' + l.lid} tabIndex={-1} className="cabinet-lot">
            {l.photos?.length ? <LotPhotos id={l.lid} photos={[l.photos[0]]} /> : null}
            <div>
              <h3>{l.name}</h3>
              <p>{t(catName(l.c))} · {rub(l.price)}</p>
              <span className={'cabinet-status lot-' + l.status}>{t(l.status === 'ok' && l.reserved ? 'Недоступен для покупки' : LOT_STATUS[l.status])}</span>
              {l.rejection && <p className="warn">{l.rejection}</p>}
            </div>
            {l.status === 'no' && <DashboardButton variant="secondary" onClick={() => onSell(l)}>{t('Редактировать лот')}</DashboardButton>}
            {l.status === 'ok' && <DashboardButton variant="secondary" disabled={busy}
              onClick={() => { if (confirm(t('Снять этот лот с продажи?'))) void run(() => setLotStatus(l.lid, 'off', undefined, true)) }}>
              {t('Снять с продажи')}
            </DashboardButton>}
          </article>)}
          {!lots.length && <p className="aempty">{t('У вас пока нет лотов.')}</p>}
        </>}
        {tab === 'notices' && <>
          {notices.map(n => <button key={n.id} type="button" className="cabinet-notice" disabled={busy} onClick={() => openNotice(n)}>
            <span><b>{n.title}</b> · {t(n.kind === 'lot' ? LOT_STATUS[n.status as 'ok' | 'no'] : STATUS[n.status])}
              {!n.read && <small>{t('Новое')}</small>}
            </span>
            <time dateTime={new Date(n.at).toISOString()}>{new Date(n.at).toLocaleDateString(LOCALE[lang])}</time>
          </button>)}
          {!notices.length && <p className="aempty">{t('Уведомлений пока нет.')}</p>}
        </>}
      </div>
    </DashboardShell>
  </div>;
}

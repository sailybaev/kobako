import { useEffect, useRef, useState, type FormEvent } from 'react';
import { STATUS, rub } from '@/lib/data';
import { useShop } from '@/lib/store';

const ERRORS: Record<number, string> = {
  400: 'Проверьте email и пароль', 401: 'Неверный email или пароль',
  409: 'Такой email уже зарегистрирован', 429: 'Слишком много попыток. Подождите 15 минут.',
};
const LOCALE = { ru: 'ru-RU', kk: 'kk-KZ', en: 'en-GB' };

export default function Account({ open, onClose }: { open: boolean; onClose(): void }) {
  const { t, account } = useShop();
  return (
    <div className={open ? 'md on' : 'md'} role="dialog" aria-modal="true" aria-labelledby="accT" inert={!open} onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="sbox">
        <button className="mx" type="button" aria-label={t('Закрыть')} onClick={onClose}>×</button>
        {account ? <Orders /> : <SignIn open={open} />}
      </div>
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

function Orders() {
  const { t, lang, account, signOut } = useShop();
  const [err, setErr] = useState('');
  const { email, orders } = account!;
  const leave = () => signOut().catch(() => setErr('Нет связи с сервером. Попробуйте ещё раз чуть позже.'));
  return <>
    <h2 id="accT">{t('Мои заказы')}</h2>
    <p className="smute">{email} · <button type="button" className="alink" onClick={leave}>{t('Выйти')}</button></p>
    {err && <p className="smsg" role="alert">{t(err)}</p>}
    {orders.map(o => (
      <article key={o.oid} className={'ord st-' + o.status}>
        <div className="oh"><b>№{o.oid}</b><span>{new Date(o.at).toLocaleDateString(LOCALE[lang], { day: 'numeric', month: 'long', year: 'numeric' })}</span><b className="ost">{t(STATUS[o.status])}</b></div>
        <ul>{o.lines.map((l, i) => <li key={i}>{t(l.name)} <span>× {l.qty}</span><b>{rub(l.price * l.qty)}</b></li>)}</ul>
        <div className="ot">{t('Итого')} <b>{rub(o.total)}</b></div>
      </article>
    ))}
    {!orders.length && <p className="aempty">{t('Заказов пока нет.')}</p>}
  </>;
}

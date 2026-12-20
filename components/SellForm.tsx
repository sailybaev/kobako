import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import { CATS, COLS, CONDS } from '@/lib/data';
import { useShop } from '@/lib/store';

export default function SellForm({ open, onClose }: { open: boolean; onClose(): void }) {
  const { t, saveLot } = useShop();
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const name = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setMsg('');
    // окно ещё проявляется: сразу поставить фокус нельзя
    const id = setTimeout(() => name.current?.focus(), 50);
    return () => clearTimeout(id);
  }, [open]);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget, f = new FormData(form), val = (k: string) => String(f.get(k)).trim();
    setBusy(true);
    const ok = await saveLot({
      lid: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), at: Date.now(), name: val('name'), c: val('cat'),
      price: Math.round(Number(val('price'))), cond: val('cond'), ex: val('ex'), seller: val('seller'), col: val('col'), status: 'wait',
    });
    setBusy(false);
    setMsg(ok ? 'Готово! Заявка отправлена на проверку. После одобрения лот появится в каталоге.' : 'Не получилось отправить заявку. Попробуйте ещё раз чуть позже.');
    if (ok) form.reset();
  };

  return (
    <div className={open ? 'md on' : 'md'} role="dialog" aria-modal="true" aria-labelledby="smT" onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <form className="sbox" onSubmit={submit}>
        <button className="mx" type="button" aria-label={t('Закрыть')} onClick={onClose}>×</button>
        <h2 id="smT">{t('Выставить лот')}</h2>
        <p className="smute">{t('Заявка уходит на проверку. После одобрения лот появится в каталоге.')}</p>
        <label>{t('Персонаж')}<input ref={name} name="name" required maxLength={60} placeholder={t('Например, Танджиро Камадо')} /></label>
        <div className="two">
          <label>{t('Аниме')}<select name="cat">{CATS.slice(1).map(([k, l]) => <option key={k} value={k}>{t(l)}</option>)}</select></label>
          <label>{t('Цена, ₸')}<input name="price" required type="number" inputMode="numeric" min="500" step="10" placeholder="11 490" /></label>
        </div>
        <div className="two">
          <label>{t('Коробка')}<select name="cond">{CONDS.map(c => <option key={c} value={c}>{t(c)}</option>)}</select></label>
          <label>{t('Эксклюзив')}<input name="ex" maxLength={40} placeholder={t('Если есть: магазин, chase')} /></label>
        </div>
        <label>{t('Ваше имя или магазин')}<input name="seller" required maxLength={40} placeholder={t('Как подписать продавца')} /></label>
        <fieldset className="cols"><legend>{t('Цвет фигурки на карточке')}</legend><div id="sCols">{COLS.map((c, i) => (
          <label key={c} className="sw" style={{ '--c': c } as CSSProperties}><input type="radio" name="col" value={c} defaultChecked={!i} aria-label={`${t('Цвет')} ${i + 1}`} /><i /></label>
        ))}</div></fieldset>
        <button className="go" type="submit" disabled={busy}>{t('Отправить на проверку')}</button>
        <p className="smsg" role="status">{t(msg)}</p>
      </form>
    </div>
  );
}

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import { CATS, COLS, CONDS, PHOTO_LIMIT, PHOTO_SLOTS, type Lot } from '@/lib/data';
import { useShop } from '@/lib/store';
import { LotPhotos } from './Art';

export default function SellForm({ lot, onClose, onAccount }: { lot?: Lot; onClose(): void; onAccount(): void }) {
  const { t, saveLot, account } = useShop();
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const name = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const id = setTimeout(() => name.current?.focus(), 50);
    return () => clearTimeout(id);
  }, [account?.email]);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget, f = new FormData(form);
    if (PHOTO_SLOTS.some(slot => ((f.get(slot) as File | null)?.size ?? 0) > PHOTO_LIMIT)) {
      setMsg('Фото должно быть не больше 1 МБ.');
      return;
    }
    if (lot) f.set('lid', lot.lid);
    setBusy(true);
    setMsg('');
    try {
      await saveLot(f, !!lot);
      if (lot) onClose();
      else {
        form.reset();
        setMsg('Готово! Заявка отправлена на проверку. После одобрения лот появится в каталоге.');
      }
    } catch (e) {
      const status = (e as { status?: number }).status;
      setMsg(status === 400 ? 'Проверьте данные и формат фото.' : status === 409 ? 'Статус лота изменился. Откройте его заново.' : 'Не получилось отправить заявку. Попробуйте ещё раз чуть позже.');
    } finally { setBusy(false) }
  };

  return (
    <div className="md on" role="dialog" aria-modal="true" aria-labelledby="smT" onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <form className="sbox" onSubmit={submit}>
        <button className="mx" type="button" aria-label={t('Закрыть')} onClick={onClose}>×</button>
        <h2 id="smT">{t(lot ? 'Редактировать лот' : 'Выставить лот')}</h2>
        {!account ? <button className="go" type="button" onClick={onAccount}>{t('Войдите, чтобы выставить лот')}</button> : <>
          <p className="smute">{t('Заявка уходит на проверку. После одобрения лот появится в каталоге.')}</p>
          <label>{t('Персонаж')}<input ref={name} name="name" required maxLength={60} defaultValue={lot?.name} placeholder={t('Например, Танджиро Камадо')} /></label>
          <div className="two">
            <label>{t('Аниме')}<select name="cat" defaultValue={lot?.c}>{CATS.slice(1).map(([k, l]) => <option key={k} value={k}>{t(l)}</option>)}</select></label>
            <label>{t('Цена, ₸')}<input name="price" required type="number" inputMode="numeric" min="500" max="10000000" step="1" defaultValue={lot?.price} /></label>
          </div>
          <div className="two">
            <label>{t('Коробка')}<select name="cond" defaultValue={lot?.cond}>{CONDS.map(c => <option key={c} value={c}>{t(c)}</option>)}</select></label>
            <label>{t('Эксклюзив')}<input name="ex" maxLength={40} defaultValue={lot?.ex} /></label>
          </div>
          <label>{t('Ваше имя или магазин')}<input name="seller" required maxLength={40} defaultValue={lot?.seller} /></label>
          {lot?.photos?.length ? <LotPhotos id={lot.lid} photos={lot.photos} /> : null}
          <div className="two">{PHOTO_SLOTS.map(slot =>
            <label key={slot}>{t(slot === 'figure' ? 'Фото фигурки' : 'Фото коробки')}<input name={slot} type="file" accept="image/jpeg,image/png,image/webp" aria-describedby="photo-help" /></label>,
          )}</div>
          <small id="photo-help">{t('JPEG, PNG или WebP, до 1 МБ на фото.')}</small>
          <fieldset className="cols"><legend>{t('Цвет фигурки на карточке')}</legend><div id="sCols">{COLS.map((c, i) => (
            <label key={c} className="sw" style={{ '--c': c } as CSSProperties}><input type="radio" name="col" value={c} defaultChecked={c === (lot?.col ?? COLS[0])} aria-label={`${t('Цвет')} ${i + 1}`} /><i /></label>
          ))}</div></fieldset>
          <button className="go" type="submit" disabled={busy}>{t('Отправить на проверку')}</button>
          <p className="smsg" role="status">{t(msg)}</p>
        </>}
      </form>
    </div>
  );
}

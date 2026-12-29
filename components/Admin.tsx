import { useEffect, useState, type FormEvent } from 'react';
import { STATUS, catName, orderMismatch, orderTransitions, rub, type Order, type Product } from '@/lib/data';
import { useShop } from '@/lib/store';
import { Box, LotPhotos, Mark } from './Art';

const reason = (e: unknown, def: string) => e instanceof Error && e.message || def;
const date = (ms: number) => new Date(ms).toLocaleString('ru-RU', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

export default function Admin({ onClose }: { onClose(): void }) {
  const { admin } = useShop();
  return (
    <div className="adm on" role="dialog" aria-modal="true" aria-label="Админ-панель">
      {admin ? <Panel onClose={onClose} /> : <Login onClose={onClose} />}
    </div>
  );
}

function Login({ onClose }: { onClose(): void }) {
  const { login } = useShop();
  const [err, setErr] = useState('');
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    try { await login(String(new FormData(form).get('pass'))) } catch (e) {
      const msg = reason(e, 'ошибка');
      setErr(msg === 'нет доступа' ? 'Неверный пароль' : 'Не удалось войти: ' + msg);
      form.reset();
      form.animate([0, -10, 10, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 300 });
    }
  };
  return (
    <form className="alog" onSubmit={submit}><Mark /><h2>Вход для администратора</h2>
      <input name="pass" type="password" autoComplete="current-password" placeholder="Пароль" aria-label="Пароль" autoFocus />
      <button className="go" type="submit">Войти</button><p className="smsg" role="status">{err}</p>
      <button type="button" className="alink" onClick={onClose}>Вернуться на сайт</button>
    </form>
  );
}

function Panel({ onClose }: { onClose(): void }) {
  const { orders, lots, visible, offline, logout } = useShop();
  const [tab, setTab] = useState<'orders' | 'lots' | 'cat'>('orders');
  const [err, setErr] = useState('');

  const run = async (action: Promise<void>) => {
    try { await action; setErr('') } catch (e) { setErr('Не удалось сохранить: ' + reason(e, 'ошибка')) }
  };
  const tabs = [['orders', 'Заказы', orders.length], ['lots', 'Лоты на проверке', lots.filter(l => l.status === 'wait').length], ['cat', 'Каталог', visible.length]] as const;
  return (
    <div className="ain">
      <header className="ahead"><Mark /><h2>Админ-панель</h2>
        <div className="atabs">{tabs.map(([k, l, n]) => <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)}>{l} <b>{n}</b></button>)}</div>
        <button type="button" className="alink" onClick={() => run(logout())}>Выйти</button><button type="button" className="mx" aria-label="Закрыть" onClick={onClose}>×</button>
      </header>
      {err && <p className="aerr" role="alert">{err}</p>}
      {offline && <p className="aerr">Нет связи с базой: данные могли устареть.</p>}
      {tab === 'orders' ? <Orders run={run} /> : tab === 'lots' ? <Lots run={run} /> : <CatalogTab run={run} />}
    </div>
  );
}

type Run = { run(action: Promise<void>): Promise<void> };

function Orders({ run }: Run) {
  const { orders } = useShop();
  const live = orders.filter(o => o.status !== 'cancel'), lines = live.flatMap(o => o.lines);
  const counts: Record<string, number> = {};
  for (const l of lines) counts[l.name] = (counts[l.name] || 0) + l.qty;
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
  return <>
    <div className="kpi">
      <div><b>{orders.length}</b>заказов</div><div><b>{rub(live.reduce((s, o) => s + o.total, 0))}</b>выручка</div>
      <div><b>{lines.reduce((s, l) => s + l.qty, 0)}</b>фигурок продано</div><div><b>{orders.filter(o => o.status === 'new').length}</b>новых, ждут ответа</div>
    </div>
    {top.length > 0 && <><h3>Что покупают чаще всего</h3><div className="tops">{top.map(([n, q]) => <div key={n}><span>{n}</span><i style={{ width: q / top[0][1] * 100 + '%' }} /><b>{q} шт</b></div>)}</div></>}
    <h3>Все заказы</h3>
    {orders.length ? <div className="olist">{orders.map(o => <OrderCard key={o.oid + o.status} o={o} run={run} />)}</div>
      : <p className="aempty">Заказов пока нет. Когда кто-то оформит заказ в корзине, он появится здесь.</p>}
  </>;
}

function OrderCard({ o, run }: { o: Order } & Run) {
  const { catalog, setOrderStatus } = useShop();
  const [status, setStatus] = useState(o.status);
  const change = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const tracking = String(new FormData(e.currentTarget).get('tracking') ?? '');
    void run(setOrderStatus(o.oid, status, tracking));
  };
  const transitions = orderTransitions(o.status);
  return (
    <article className={'ord st-' + o.status}>
      <div className="oh"><b>№{o.oid}</b><span>{date(o.at)}</span>
        <b className="ost">{STATUS[o.status]}</b>
      </div>
      <div className="ob"><div><small>Покупатель</small>{o.name}{o.email && <em>аккаунт: {o.email}</em>}</div><div><small>Телефон</small>{o.phone}</div><div><small>Адрес</small>{o.addr}</div></div>
      <ul>{o.lines.map((l, i) => <li key={i}>{l.name} <span>× {l.qty}</span><b>{rub(l.price * l.qty)}</b></li>)}</ul>
      {o.tracking && <p>Трек-номер <b>{o.tracking}</b></p>}
      {transitions.length > 0 && <form className="workflow-form" onSubmit={change}>
        <select aria-label="Статус заказа" value={status} onChange={e => setStatus(e.target.value)}>
          <option value={o.status}>{STATUS[o.status]}</option>
          {transitions.map(next => <option key={next} value={next}>{STATUS[next]}</option>)}
        </select>
        {status === 'sent' && <label>Трек-номер <input name="tracking" maxLength={100} required /></label>}
        <button type="submit" disabled={status === o.status}>Сохранить</button>
      </form>}
      {orderMismatch(o, catalog) && <p className="warn">Внимание: цены или сумма в заказе не совпадают с каталогом. Проверьте перед подтверждением.</p>}
      <div className="ot">Итого <b>{rub(o.total)}</b></div>
    </article>
  );
}

function Lots({ run }: Run) {
  const { lots, setLotStatus } = useShop();
  const wait = lots.filter(l => l.status === 'wait'), ok = lots.filter(l => l.status === 'ok');
  return <>
    {wait.length ? <div className="lgrid">{wait.map(l => (
      <article key={l.lid} className="lot"><div className="lt">{l.photos?.length ? <LotPhotos id={l.lid} photos={l.photos} /> : <Box p={{ id: 'u' + l.lid, col: l.col }} />}</div>
        <div><b>{l.name}</b><small>{catName(l.c)} · {rub(l.price)}</small><small>Коробка: {l.cond}{l.ex && ' · ' + l.ex}</small><small>Продавец: {l.seller}</small>
          <div className="lb"><button type="button" className="ok" onClick={() => run(setLotStatus(l.lid, 'ok'))}>Одобрить</button></div>
          <form className="workflow-form" onSubmit={e => {
            e.preventDefault();
            const reason = String(new FormData(e.currentTarget).get('reason')).trim();
            if (reason) void run(setLotStatus(l.lid, 'no', reason));
          }}>
            <label>Причина отклонения <input name="reason" maxLength={300} required /></label>
            <button type="submit">Отклонить</button>
          </form>
        </div>
      </article>
    ))}</div> : <p className="aempty">Новых заявок нет.</p>}
    <h3>Одобренные лоты продавцов</h3>
    {ok.map(l => <div key={l.lid} className="lrow"><span>{l.name} · {rub(l.price)} · {l.seller}</span><button type="button" onClick={() => run(setLotStatus(l.lid, 'off'))}>Снять с витрины</button></div>)}
    {!ok.length && <p className="aempty">Пока нет.</p>}
  </>;
}

function CatalogTab({ run }: Run) {
  const { catalog, visible, hidden, setHidden } = useShop();
  const [ask, setAsk] = useState<string | null>(null);
  const gone = catalog.filter(p => hidden[p.id]);

  // подтверждение удаления сбрасывается через 4 секунды
  useEffect(() => {
    if (!ask) return;
    const id = setTimeout(() => setAsk(null), 4000);
    return () => clearTimeout(id);
  }, [ask]);

  const remove = (id: string) => { if (ask !== id) return setAsk(id); setAsk(null); run(setHidden(id, true)) };
  const info = (p: Product) => <><span className="ct"><Box p={p} /></span><div><b>{p.name}</b><small>{p.u} · {rub(p.price)}{p.ex && ' · ' + p.ex}</small></div></>;
  return <>
    <p className="ahint">Удалённая фигурка пропадает с сайта у всех посетителей за несколько секунд. Её можно вернуть внизу списка.</p>
    <h3>На сайте <span className="cnum">{visible.length}</span></h3>
    <div className="clist">{visible.map(p => <div key={p.id} className="crow">{info(p)}<button type="button" className={ask === p.id ? 'cdel ask' : 'cdel'} onClick={() => remove(p.id)}>{ask === p.id ? 'Точно удалить?' : 'Удалить'}</button></div>)}
      {!visible.length && <p className="aempty">Каталог пуст.</p>}</div>
    <h3>Удалённые <span className="cnum">{gone.length}</span></h3>
    <div className="clist">{gone.map(p => <div key={p.id} className="crow gone">{info(p)}<button type="button" className="cback" onClick={() => run(setHidden(p.id, false))}>Вернуть</button></div>)}
      {!gone.length && <p className="aempty">Пока ничего не удалено.</p>}</div>
  </>;
}

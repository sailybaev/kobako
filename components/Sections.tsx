import { useState } from 'react';
import { useShop } from '@/lib/store';
import { Logo } from './Header';

const STEPS = [
  ['Сфотографируйте коробку', 'Все грани, окно и дно фигурки со штампом партии. Отметьте дефекты коробки, если есть.'],
  ['Назначьте цену', 'Подскажем средние цены по этой фигурке на площадке, чтобы не продешевить.'],
  ['Отправьте заказ', 'Упакуйте коробку в пупырку и отдайте в службу доставки. Деньги придут после подтверждения получения.'],
];
const GUARANTEES = [
  ['Проверка подлинности', 'Модератор сверяет фото коробки, наклейку эксклюзива и штамп на фигурке. Сомнительные лоты не попадают на витрину.'],
  ['Безопасная сделка', 'Оплата хранится на площадке, пока вы не подтвердите получение. Если пришла подделка или не то, деньги вернутся.'],
  ['Честное состояние', 'У каждого лота указано состояние коробки: идеальная, мелкие потёртости или заметный дефект.'],
];
const FAQ = [
  ['Как купить фигурку?', 'Положите лот в корзину, укажите имя, телефон и адрес и оплатите заказ. Продавец отправит посылку в течение трёх рабочих дней.'],
  ['Как работает безопасная сделка?', 'Деньги хранятся на площадке, пока вы не подтвердите, что заказ пришёл и всё в порядке. Только после этого их получает продавец.'],
  ['Что делать, если пришла подделка или повреждённая коробка?', 'Не подтверждайте получение, сфотографируйте коробку и фигурку и откройте спор в заказе. Если проверка подтвердит проблему, деньги вернутся полностью.'],
  ['Сколько стоит доставка?', 'Стоимость считается при оформлении и зависит от города и службы доставки. Её платит покупатель, если продавец не указал бесплатную доставку.'],
  ['Как стать продавцом?', 'Нажмите «Продать», сфотографируйте фигурку и укажите цену. Размещение бесплатное, комиссия берётся только с проданных лотов.'],
];
const NAVS: [string, string, [string, string][]][] = [
  ['Покупателям', 'Покупателям', [['#help', 'Как купить'], ['#help', 'Доставка и оплата'], ['#help', 'Возврат и споры'], ['#safe', 'Безопасная сделка'], ['#help', 'Частые вопросы']]],
  ['Продавцам', 'Продавцам', [['#sell', 'Начать продавать'], ['#sell', 'Комиссия и тарифы'], ['#safe', 'Проверка подлинности'], ['#', 'Правила площадки']]],
  ['Компания', 'Кобако', [['#', 'О нас'], ['#', 'Блог коллекционера'], ['#', 'Вакансии'], ['#', 'Контакты']]],
];

export function Sell({ onSell }: { onSell(): void }) {
  const { t } = useShop();
  return (
    <section id="sell" className="band"><div className="in">
      <div>
        <h2>{t('Продавайте свою коллекцию')}</h2>
        <p>{t('Дубли, фигурки без места на полке, целые коллекции. Выставить лот можно за пару минут, а деньги приходят после того, как покупатель получит заказ.')}</p>
        <div className="fee"><div><strong>0 ₸</strong>{t('за размещение')}</div><div><strong>7%</strong>{t('с продажи')}</div></div>
        <button className="sellb" type="button" onClick={onSell}>{t('Выставить лот')}</button>
      </div>
      <div className="steps">{STEPS.map(([h, p]) => <div key={h}><h3>{t(h)}</h3>{t(p)}</div>)}</div>
    </div></section>
  );
}

export function Safe() {
  const { t } = useShop();
  return (
    <section id="safe" className="band"><div className="in">
      <h2>{t('Почему здесь безопасно покупать')}</h2>
      <div className="g3">{GUARANTEES.map(([h, p]) => <div key={h}><h3>{t(h)}</h3><p>{t(p)}</p></div>)}</div>
    </div></section>
  );
}

export function Help() {
  const { t } = useShop();
  return (
    <section id="help" className="band"><div className="in">
      <h2>{t('Помощь')}</h2>
      <div className="faq">{FAQ.map(([q, a]) => <details key={q}><summary>{t(q)}</summary><p>{t(a)}</p></details>)}</div>
    </div></section>
  );
}

export function Footer({ onAdmin }: { onAdmin(): void }) {
  const { t } = useShop();
  const [subscribed, setSubscribed] = useState(false);
  return (
    <footer className="foot band"><div className="in">
      <div className="fgrid">
        <div className="fbrand">
          <Logo />
          <p>{t('Маркетплейс коллекционных аниме-фигурок.')}</p>
          <form className="sub" onSubmit={e => { e.preventDefault(); e.currentTarget.reset(); setSubscribed(true) }}>
            <input type="email" required placeholder={t('Ваш e-mail')} aria-label={t('E-mail для рассылки')} /><button type="submit">{t('Подписаться')}</button>
          </form>
          <small role="status">{t(subscribed ? 'Готово! Это макет, поэтому письма пока не придут.' : 'Новые редкие лоты раз в неделю.')}</small>
        </div>
        {NAVS.map(([label, title, links]) => (
          <nav key={label} aria-label={t(label)}><h3>{t(title)}</h3>{links.map(([href, l]) => <a key={l} href={href}>{t(l)}</a>)}</nav>
        ))}
        <div><h3>{t('Мы в соцсетях')}</h3>
          <div className="soc">{['Telegram', 'ВКонтакте', 'YouTube', 'Дзен'].map(s => <a key={s} href="#">{t(s)}</a>)}</div>
          <h3 style={{ marginTop: 20 }}>{t('Поддержка')}</h3>
          <p className="ct">help@kobako.example<br />+7 700 555-01-23<br />{t('Ежедневно 9:00–21:00 по Астане')}</p>
        </div>
      </div>
      <div className="fbot">
        <span>{t('© 2026 Кобако')}</span>
        <a href="#">{t('Пользовательское соглашение')}</a><a href="#">{t('Политика конфиденциальности')}</a>
        <a href="#admin" onClick={e => { e.preventDefault(); onAdmin() }}>{t('Вход для администратора')}</a>
        <button id="up" type="button" onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}>{t('Наверх ↑')}</button>
      </div>
      <p className="legal">{t('Площадка не связана с производителями фигурок и правообладателями; названия персонажей и вселенных принадлежат их владельцам. Контакты, ссылки и иллюстрации на этой странице — пример для макета.')}</p>
    </div></footer>
  );
}

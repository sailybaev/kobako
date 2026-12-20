// Кобако — маркетплейс коллекционных фигурок
// Вся страница собирается здесь: разметка, данные товаров, корзина.

const layout = `
<header class="top"><div class="in">
  <a class="logo" href="#" aria-label="Кобако — на главную"><span class="mark"></span><span class="wm">Кобако</span></a>
  <input id="q" type="search" placeholder="Найти фигурку, персонажа или аниме" aria-label="Поиск">
  <nav><a href="#shop">Каталог</a><a href="#sell">Продать</a><a href="#safe">Гарантии</a><a href="#help">Помощь</a></nav>
  <div id="lang" class="lang" role="radiogroup" aria-label="Язык · Тіл · Language"><i class="lind"></i><button type="button" role="radio" data-l="ru">РУ</button><button type="button" role="radio" data-l="kk">ҚАЗ</button><button type="button" role="radio" data-l="en">EN</button></div>
  <button class="cartb" id="openCart" aria-label="Открыть корзину"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2.2l2.1 10.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.5L20.6 8H6.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="20" r="1.6" fill="currentColor"/><circle cx="17" cy="20" r="1.6" fill="currentColor"/></svg><span class="ctx">Корзина</span> <b id="cnt">0</b></button>
</div></header>
<section class="hero band"><div class="br l" id="brL"></div><div class="br r" id="brR"></div><div id="petals"></div><div class="in">
  <div>
    <h1>Маркетплейс коллекционных аниме-фигурок</h1>
    <p>Только аниме: «Клинок», «Наруто», «Ван-Пис», «Магическая битва» и ещё десятки тайтлов. Покупайте у коллекционеров и магазинов или выставляйте свои дубли: каждый лот проверяем по фото до публикации.</p>
    <div class="hb"><a href="#shop">Смотреть каталог</a><a href="#sell">Начать продавать</a></div>
    <div class="facts">
      <div><strong id="fN">0</strong>лотов на витрине</div>
      <div><strong id="fS">0</strong>продавцов</div>
      <div><strong id="fU">0</strong>тайтлов</div>
    </div>
  </div>
  <div class="stage" role="img" aria-label="Коробки фигурок летают по орбитам вокруг главной коробки на подиуме под кровавой луной">
    <div class="ring" style="--rx:30;--ry:9"></div>
    <div class="ring" style="--rx:42;--ry:14"></div>
    <div class="moon"></div>
    <div class="pod"></div>
    <div class="big" id="big" style="--c:#ff4d2e"></div>
    <div id="hbx"></div>
  </div>
</div></section>
<section id="shop" class="band"><div class="in">
  <h2>Каталог</h2>
  <div class="cats" id="cats"></div>
  <div class="bar">
    <label><input type="checkbox" id="fEx"> Только эксклюзивы</label>
    <label><input type="checkbox" id="fStock" checked> В наличии</label>
    <label><input type="checkbox" id="fFav"> Избранное <b class="favn" id="favN">0</b></label>
    <div class="price" role="group" aria-label="Цена, тенге"><input id="pMin" type="number" inputmode="numeric" min="0" step="500" placeholder="Цена от" aria-label="Цена от"><span>—</span><input id="pMax" type="number" inputmode="numeric" min="0" step="500" placeholder="до, ₸" aria-label="Цена до"></div>
    <div class="srt" id="sort" role="group" aria-label="Сортировка">
      <span>Сортировка</span>
      <button type="button" data-s="new" aria-pressed="true">Новые</button>
      <button type="button" data-s="cheap" aria-pressed="false">Дешевле</button>
      <button type="button" data-s="exp" aria-pressed="false">Дороже</button>
    </div>
  </div>
  <div class="grid" id="grid"></div>
  <p class="smp">Лоты, цены и продавцы на этой странице — пример для макета.</p>
</div></section>
<section id="sell" class="band"><div class="in">
  <div>
    <h2>Продавайте свою коллекцию</h2>
    <p>Дубли, фигурки без места на полке, целые коллекции. Выставить лот можно за пару минут, а деньги приходят после того, как покупатель получит заказ.</p>
    <div class="fee"><div><strong>0 ₸</strong>за размещение</div><div><strong>7%</strong>с продажи</div></div>
    <button class="sellb" id="sellBtn" type="button">Выставить лот</button>
  </div>
  <div class="steps">
    <div><h3>Сфотографируйте коробку</h3>Все грани, окно и дно фигурки со штампом партии. Отметьте дефекты коробки, если есть.</div>
    <div><h3>Назначьте цену</h3>Подскажем средние цены по этой фигурке на площадке, чтобы не продешевить.</div>
    <div><h3>Отправьте заказ</h3>Упакуйте коробку в пупырку и отдайте в службу доставки. Деньги придут после подтверждения получения.</div>
  </div>
</div></section>
<section id="safe" class="band"><div class="in">
  <h2>Почему здесь безопасно покупать</h2>
  <div class="g3">
    <div><h3>Проверка подлинности</h3><p>Модератор сверяет фото коробки, наклейку эксклюзива и штамп на фигурке. Сомнительные лоты не попадают на витрину.</p></div>
    <div><h3>Безопасная сделка</h3><p>Оплата хранится на площадке, пока вы не подтвердите получение. Если пришла подделка или не то, деньги вернутся.</p></div>
    <div><h3>Честное состояние</h3><p>У каждого лота указано состояние коробки: идеальная, мелкие потёртости или заметный дефект.</p></div>
  </div>
</div></section>
<section id="help" class="band"><div class="in">
  <h2>Помощь</h2>
  <div class="faq">
    <details><summary>Как купить фигурку?</summary><p>Положите лот в корзину, укажите имя, телефон и адрес и оплатите заказ. Продавец отправит посылку в течение трёх рабочих дней.</p></details>
    <details><summary>Как работает безопасная сделка?</summary><p>Деньги хранятся на площадке, пока вы не подтвердите, что заказ пришёл и всё в порядке. Только после этого их получает продавец.</p></details>
    <details><summary>Что делать, если пришла подделка или повреждённая коробка?</summary><p>Не подтверждайте получение, сфотографируйте коробку и фигурку и откройте спор в заказе. Если проверка подтвердит проблему, деньги вернутся полностью.</p></details>
    <details><summary>Сколько стоит доставка?</summary><p>Стоимость считается при оформлении и зависит от города и службы доставки. Её платит покупатель, если продавец не указал бесплатную доставку.</p></details>
    <details><summary>Как стать продавцом?</summary><p>Нажмите «Продать», сфотографируйте фигурку и укажите цену. Размещение бесплатное, комиссия берётся только с проданных лотов.</p></details>
  </div>
</div></section>
<footer class="foot band"><div class="in">
  <div class="fgrid">
    <div class="fbrand">
      <a class="logo" href="#" aria-label="Кобако — на главную"><span class="mark"></span><span class="wm">Кобако</span></a>
      <p>Маркетплейс коллекционных аниме-фигурок.</p>
      <form id="sub" class="sub"><input id="subMail" type="email" required placeholder="Ваш e-mail" aria-label="E-mail для рассылки"><button type="submit">Подписаться</button></form>
      <small id="subMsg">Новые редкие лоты раз в неделю.</small>
    </div>
    <nav aria-label="Покупателям"><h3>Покупателям</h3><a href="#help">Как купить</a><a href="#help">Доставка и оплата</a><a href="#help">Возврат и споры</a><a href="#safe">Безопасная сделка</a><a href="#help">Частые вопросы</a></nav>
    <nav aria-label="Продавцам"><h3>Продавцам</h3><a href="#sell">Начать продавать</a><a href="#sell">Комиссия и тарифы</a><a href="#safe">Проверка подлинности</a><a href="#">Правила площадки</a></nav>
    <nav aria-label="Компания"><h3>Кобако</h3><a href="#">О нас</a><a href="#">Блог коллекционера</a><a href="#">Вакансии</a><a href="#">Контакты</a></nav>
    <div><h3>Мы в соцсетях</h3>
      <div class="soc"><a href="#">Telegram</a><a href="#">ВКонтакте</a><a href="#">YouTube</a><a href="#">Дзен</a></div>
      <h3 style="margin-top:20px">Поддержка</h3>
      <p class="ct">help@kobako.example<br>+7 700 555-01-23<br>Ежедневно 9:00–21:00 по Астане</p>
    </div>
  </div>
  <div class="fbot">
    <span>© 2026 Кобако</span>
    <a href="#">Пользовательское соглашение</a><a href="#">Политика конфиденциальности</a>
    <a href="#admin" id="admLink">Вход для администратора</a>
    <button id="up" type="button">Наверх ↑</button>
  </div>
  <p class="legal">Площадка не связана с производителями фигурок и правообладателями; названия персонажей и вселенных принадлежат их владельцам. Контакты, ссылки и иллюстрации на этой странице — пример для макета.</p>
</div></footer>
<div class="ov" id="ov"></div>
<div class="md" id="md" role="dialog" aria-modal="true" aria-labelledby="mdT"><div class="mbox" id="mbox"></div></div>
<div class="md" id="sm" role="dialog" aria-modal="true" aria-labelledby="smT"><form class="sbox" id="sform">
  <button class="mx" type="button" id="smx" aria-label="Закрыть">×</button>
  <h2 id="smT">Выставить лот</h2>
  <p class="smute">Заявка уходит на проверку. После одобрения лот появится в каталоге.</p>
  <label>Персонаж<input id="sName" required maxlength="60" placeholder="Например, Танджиро Камадо"></label>
  <div class="two"><label>Аниме<select id="sCat"></select></label><label>Цена, ₸<input id="sPrice" required type="number" inputmode="numeric" min="500" step="10" placeholder="11 490"></label></div>
  <div class="two"><label>Коробка<select id="sCond"><option value="Идеальная">Идеальная</option><option value="Мелкие потёртости">Мелкие потёртости</option><option value="Заметный дефект">Заметный дефект</option></select></label><label>Эксклюзив<input id="sEx" maxlength="40" placeholder="Если есть: магазин, chase"></label></div>
  <label>Ваше имя или магазин<input id="sSeller" required maxlength="40" placeholder="Как подписать продавца"></label>
  <fieldset class="cols"><legend>Цвет фигурки на карточке</legend><div id="sCols"></div></fieldset>
  <button class="go" type="submit">Отправить на проверку</button>
  <p class="smsg" id="sMsg" role="status"></p>
</form></div>
<div class="adm" id="adm" role="dialog" aria-modal="true" aria-label="Админ-панель"></div>
<aside class="dr" id="dr" aria-label="Корзина">
  <div class="dh"><h2>Корзина</h2><button class="x" id="cls" aria-label="Закрыть">×</button></div>
  <div class="db" id="items"></div>
  <form class="df" id="form">
    <div class="tot"><span>Итого</span><span id="sum">0 ₸</span></div>
    <input id="nm" required placeholder="Имя" autocomplete="name">
    <input id="ph" required type="tel" placeholder="Телефон" autocomplete="tel">
    <input id="ct" required placeholder="Город и адрес доставки" autocomplete="street-address">
    <button class="go" id="go" type="submit">Оформить заказ</button>
    <small style="color:var(--mute);font-size:13px">Онлайн-оплата пока не подключена: после заказа продавец свяжется с вами по телефону.</small>
  </form>
</aside>
`;

document.getElementById('app').innerHTML = layout;

// ===== языки =====
let lang='ru';try{const v=localStorage.getItem('polka-lang');if(v==='kk'||v==='en')lang=v}catch(e){}
const t=s=>lang==='ru'?s:((I18N[lang]||{})[s]??s);
const nm=p=>t(p.name),au=u=>t(u);
const bioOf=p=>p.bi!==undefined&&lang!=='ru'?BIO[lang][p.bi]:t(p.bio);
const exText=s=>lang==='ru'?s:s.replace(/Эксклюзив/,t('Эксклюзив')).replace(/металлик/i,t('Металлик').toLowerCase()).replace(/флок/i,t('Флок').toLowerCase());
const inCart=(n,more)=>`${t('В корзине')} · ${n} ${t('шт')}${more?' — '+t('добавить ещё'):''}`;
const relTitle=u=>lang==='en'?`More from ${u}`:lang==='kk'?`«${u}» аниме-сінен тағы`:`Ещё из «${u}»`;
const orderMsg=(id,n,s,ok)=>({
  ru:[`Заказ №${id} оформлен`,`Спасибо, ${n}! Сумма ${s}. ${ok?'Мы свяжемся с вами по телефону, чтобы подтвердить заказ.':'Не получилось отправить заказ на сервер, он сохранён только в этом браузере.'}`],
  kk:[`№${id} тапсырыс рәсімделді`,`Рақмет, ${n}! Сомасы ${s}. ${ok?'Тапсырысты растау үшін сізге телефон арқылы хабарласамыз.':'Тапсырысты серверге жіберу мүмкін болмады, ол тек осы браузерде сақталды.'}`],
  en:[`Order #${id} placed`,`Thank you, ${n}! Total ${s}. ${ok?'We will call you to confirm the order.':'Couldn’t send the order to the server; it is saved in this browser only.'}`]}[lang]);
// перевод неизменной разметки: запоминаем русский оригинал у каждого текста
function trDOM(root){
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
  while(n=w.nextNode()){
    if(n.parentElement.closest('#grid,#items,#mbox,#adm,#cats,svg,script,style'))continue;
    if(n._ru===undefined){if(!/[а-яё]/i.test(n.nodeValue))continue;n._ru=n.nodeValue}
    const k=n._ru.trim();n.nodeValue=n._ru.replace(k,t(k));
  }
  for(const e of root.querySelectorAll('[placeholder],[aria-label]')){
    if(e.closest('#grid,#items,#mbox,#adm,#cats'))continue;
    e._ra=e._ra||{};
    for(const at of ['placeholder','aria-label']){const v=e.getAttribute(at);if(v==null)continue;if(e._ra[at]===undefined){if(!/[а-яё]/i.test(v))continue;e._ra[at]=v}
      const o=e._ra[at],m=o.match(/^Цвет (\d+)$/);e.setAttribute(at,m?t('Цвет')+' '+m[1]:t(o))}
  }
}
const P=[
['Танджиро Камадо','Клинок, рассекающий демонов','ds',11490,0,'867','','Аниме-лавка','Идеальная','#2f8f7a'],
['Нэдзуко Камадо','Клинок, рассекающий демонов','ds',11990,0,'868','','Аниме-лавка','Идеальная','#d96a8a'],
['Зеницу Агацума','Клинок, рассекающий демонов','ds',10490,12990,'869','','Коллекция Ильи','Мелкие потёртости','#e0b43c'],
['Кёджуро Рэнгоку, 25 см','Клинок, рассекающий демонов','ds',32990,0,'','Эксклюзив Target','ToyHunter','Идеальная','#e2672a'],
['Наруто Узумаки','Наруто','naruto',9990,0,'','','Ниндзя-шоп','Идеальная','#f08a24'],
['Саске Учиха','Наруто','naruto',10490,0,'','','Ниндзя-шоп','Идеальная','#4a4a7a'],
['Какаси Хатакэ','Наруто','naruto',11490,0,'','','Ниндзя-шоп','Мелкие потёртости','#5f6f7f'],
['Луффи, светится в темноте','Ван-Пис','op',19490,0,'','Эксклюзив, chase','ToyHunter','Идеальная','#d23a32'],
['Зоро','Ван-Пис','op',11990,0,'','','Гранд Лайн','Идеальная','#3f8f4f'],
['Сатору Годзё','Магическая битва','jjk',12990,0,'','','Аниме-лавка','Мелкие потёртости','#3c4a8f'],
['Юдзи Итадори','Магическая битва','jjk',10490,0,'','','Аниме-лавка','Идеальная','#c45a5a'],
['Гоку','Dragon Ball Z','db',11490,0,'','','Коллекция Ильи','Идеальная','#f28c28'],
['Вегета, металлик','Dragon Ball Z','db',16490,0,'','Эксклюзив, металлик','ToyHunter','Идеальная','#3d5bd6'],
['Эрен Йегер','Атака титанов','aot',11490,0,'','','Разведкорпус','Идеальная','#6b5a3c'],
['Леви Аккерман','Атака титанов','aot',13490,15490,'','','Разведкорпус','Мелкие потёртости','#3a3f4f'],
['Изуку Мидория','Моя геройская академия','mha',9990,0,'','','Аниме-лавка','Идеальная','#2e8f6a'],
['Дэндзи','Человек-бензопила','csm',12490,0,'','','Гранд Лайн','Идеальная','#e07a2a'],
['Пауэр','Человек-бензопила','csm',12990,0,'','','Гранд Лайн','Идеальная','#c43a4a'],
['Аня Форджер','Семья шпиона','other',11490,0,'','','Коллекция Ильи','Идеальная','#e88aa8'],
['Гон Фрикс','Охотник х Охотник','other',9990,0,'','','Ниндзя-шоп','Идеальная','#2f8f4a'],
['Рюк','Тетрадь смерти','other',14990,0,'','','Разведкорпус','Идеальная','#2d2d35']
].map((r,i,all)=>({id:'l'+i,name:r[0],u:r[1],c:r[2],price:r[3],old:r[4],no:r[5],ex:r[6],s:r[7],cond:r[8],col:r[9],stock:i!==all.length-1}));

const B=[
'Добрый юноша из горной деревни. После гибели семьи стал охотником на демонов, чтобы вернуть сестре человеческий облик. Владеет дыханием воды, а позже танцем бога огня.',
'Младшая сестра Танджиро, превращённая в демона. Не ест людей, днём прячется в деревянном коробе за спиной брата, а в бою дерётся ногами и умеет менять размер.',
'Охотник, который вечно трусит и плачет, но во сне превращается в мастера дыхания грома. Знаменит молниеносным первым приёмом.',
'Столп Пламени — один из сильнейших охотников корпуса. Наставник Танджиро в арке «Бесконечный поезд», громкий, прямой и бесконечно преданный долгу.',
'Шумный ниндзя из Деревни Скрытого Листа, внутри которого запечатан девятихвостый лис. Мечтает стать Хокаге и никогда не сдаётся.',
'Один из последних выживших клана Учиха. Гений с шаринганом, вечный соперник и лучший друг Наруто.',
'Учитель команды номер 7, «ниндзя-копировщик» с шаринганом в левом глазу. Спокоен, ленив на вид и почти не расстаётся с любимой книжкой.',
'Капитан пиратов Соломенной шляпы. Съел дьявольский плод, и его тело стало резиновым. Мечтает найти Ван-Пис и стать королём пиратов.',
'Первый член команды Луффи, мечник, сражающийся сразу тремя клинками. Хочет стать величайшим фехтовальщиком мира и постоянно теряется.',
'Сильнейший маг современности и учитель Токийского техникума магии. Носит повязку на глазах и обладает техникой «Безграничность».',
'Школьник с невероятной физической силой. Проглотил палец Сукуны, стал сосудом Короля проклятий и поступил учиться на мага.',
'Сайян, выросший на Земле. Добродушный, обожает поесть и всегда ищет противника посильнее. Известен приёмом «камехамеха».',
'Гордый принц сайянов и вечный соперник Гоку. Начинал злодеем, а стал одним из защитников Земли.',
'Юноша, поклявшийся истребить всех титанов, и узнавший, что сам умеет превращаться в титана.',
'Капитан Разведкорпуса, которого называют сильнейшим солдатом человечества. Мастер пространственного манёвра и чистоплотен до крайности.',
'Мальчик, родившийся без причуды в мире, где они есть почти у всех. Получил силу One For All от Всемогущего и учится в академии героев.',
'Парень в долгах, который слился со своим демоном-бензопилой Почитой. Теперь работает охотником на демонов и мечтает о простых радостях.',
'Демон крови и напарница Дэндзи. Хвастливая, капризная и непредсказуемая, но в бою на неё можно положиться.',
'Маленькая девочка-телепат, которую удочерил шпион Лойд. Читает мысли окружающих и изо всех сил помогает «миссии» семьи.',
'Весёлый мальчик с удочкой, сдавший экзамен на охотника, чтобы найти своего отца. Невероятно упорный и честный.',
'Бог смерти, который от скуки уронил Тетрадь смерти в мир людей. Обожает яблоки и наблюдает за происходящим со стороны.'];
P.forEach((p,i)=>{p.bio=B[i]||'';p.bi=i});
const C=[['all','Всё аниме'],['ds','Клинок'],['naruto','Наруто'],['op','Ван-Пис'],['jjk','Магическая битва'],['db','Dragon Ball'],['aot','Атака титанов'],['csm','Человек-бензопила'],['mha','Геройская академия'],['other','Другое']];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rub=n=>(Number(n)||0).toLocaleString('ru-RU')+' ₸';
const $=id=>document.getElementById(id);
let cart={};try{cart=JSON.parse(localStorage.getItem('polka-cart')||'{}')}catch(e){}
let hidden={},cur=null; // удалённые админом фигурки; открытая карточка
let fav={};try{fav=JSON.parse(localStorage.getItem('polka-fav')||'{}')}catch(e){}
const keepFav=()=>{try{localStorage.setItem('polka-fav',JSON.stringify(fav))}catch(e){}};
const keep=()=>{try{localStorage.setItem('polka-cart',JSON.stringify(cart))}catch(e){}};
let cat='all',sortBy='new';



// фоны под каждое аниме (только настроение, без символов из самих аниме)
function sceneArt(c){
  const S=b=>`<svg class="art" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${b}</svg>`;
  const rnd=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  switch(c){
  case 'ds': return `<div class="sb">${branchSVG}</div>`+S(
    `<path d="M0 330q100-30 200-10t200-5v85H0z" fill="#12070c" opacity=".8"/>`+
    rnd(7,i=>{const x=20+i*58,h=50+(i*37)%60;return `<g fill="#b48ae0" opacity=".75">${rnd(6,k=>`<ellipse cx="${x+(k%2?5:-5)}" cy="${-6+k*h/6}" rx="${7-k*.8}" ry="5"/>`)}</g>`}));
  case 'naruto': return S(
    `<path d="M0 300q60-50 130-20t140-30 130 10v140H0z" fill="#2d5a2a"/><path d="M0 330q90-30 180-5t220-10v85H0z" fill="#1d3f1e"/>`+
    rnd(9,i=>`<path d="M${30+i*42} ${40+(i*53)%180}q8-10 16 0q-8 10-16 0z" fill="#5fa84a" transform="rotate(${i*40} ${38+i*42} ${40+(i*53)%180})" opacity=".85"/>`));
  case 'op': return S(
    `<path d="M0 270h400v130H0z" fill="#1e74b8"/><path d="M0 270q25-10 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0v12H0z" fill="#e9f6ff" opacity=".85"/>`+
    `<path d="M0 320q30-8 60 0t60 0 60 0 60 0 60 0 60 0 60 0v8H0z" fill="#bfe3ff" opacity=".5"/>`+
    rnd(4,i=>`<path d="M${60+i*80} ${60+(i%2)*30}q10-10 20 0q10-10 20 0" fill="none" stroke="#1d2b3a" stroke-width="3" stroke-linecap="round"/>`)+
    `<g fill="#fff" opacity=".9"><ellipse cx="80" cy="150" rx="46" ry="14"/><ellipse cx="320" cy="120" rx="56" ry="16"/></g>`);
  case 'jjk': return S(
    rnd(5,i=>`<circle cx="200" cy="230" r="${60+i*40}" fill="none" stroke="${i%2?'#7b5cff':'#3fd0ff'}" stroke-width="${3-i*.4}" opacity="${.5-i*.07}" stroke-dasharray="${20+i*12} ${14+i*6}"/>`)+
    `<path d="M0 340h400v60H0z" fill="#0a0716"/>`+rnd(10,i=>`<circle cx="${20+i*40}" cy="${60+(i*71)%220}" r="${2+(i%3)}" fill="#9b8bff" opacity=".7"/>`));
  case 'db': return S(
    rnd(12,i=>`<path d="M200 240L${200+Math.cos(i*Math.PI/6)*400} ${240+Math.sin(i*Math.PI/6)*400}L${200+Math.cos(i*Math.PI/6+.18)*400} ${240+Math.sin(i*Math.PI/6+.18)*400}z" fill="#fff3b0" opacity=".14"/>`)+
    `<g fill="#fff" opacity=".85"><ellipse cx="70" cy="300" rx="70" ry="22"/><ellipse cx="130" cy="320" rx="60" ry="18"/><ellipse cx="330" cy="310" rx="80" ry="24"/><ellipse cx="300" cy="90" rx="44" ry="12"/></g>`);
  case 'aot': return S(
    `<path d="M0 210h400v190H0z" fill="#6b6a70"/>`+rnd(20,i=>`<rect x="${i*20}" y="210" width="19" height="14" fill="#7c7b82"/><rect x="${i*20+10}" y="225" width="19" height="14" fill="#5d5c63"/>`)+
    `<path d="M0 205h400v10H0z" fill="#4a494f"/><path d="M0 330q100-20 200 0t200 0v70H0z" fill="#3a3d2e"/>`+
    rnd(5,i=>`<path d="M${50+i*70} ${70+(i%3)*25}q7-7 14 0q7-7 14 0" fill="none" stroke="#2a2a30" stroke-width="2.5" stroke-linecap="round"/>`));
  case 'csm': return S(
    rnd(9,i=>{const w=36+(i*13)%30,h=120+(i*47)%140,x=i*46-10;return `<rect x="${x}" y="${400-h}" width="${w}" height="${h}" fill="${i%2?'#160d12':'#1f1218'}"/>`+rnd(6,k=>`<rect x="${x+6+(k%2)*14}" y="${410-h+Math.floor(k/2)*24}" width="7" height="10" fill="${(i+k)%3?'#ff9a3c':'#3a2028'}" opacity=".9"/>`)})+
    `<path d="M0 0l400 120v-120z" fill="#d7264a" opacity=".12"/>`);
  case 'mha': return S(
    rnd(18,i=>`<path d="M${i*24} 0l12 0-${40+i*3} 400h-6z" fill="#fff" opacity=".1"/>`)+
    rnd(8,i=>{const w=40+(i*17)%26,h=90+(i*53)%120,x=i*52-6;return `<rect x="${x}" y="${400-h}" width="${w}" height="${h}" fill="#2d6fb8"/><rect x="${x+w-8}" y="${400-h}" width="8" height="${h}" fill="#1f5590"/>`})+
    `<path d="M200 150l18 40 44 4-34 28 10 44-38-24-38 24 10-44-34-28 44-4z" fill="#ffd23f" opacity=".35"/>`);
  default: return `<div class="sb">${branchSVG}</div>`;
  }
}

// значки эксклюзивов
const IC={
 star:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5l2.6 6.3 6.8.5-5.2 4.4 1.6 6.6L12 15.8l-5.8 3.5 1.6-6.6L2.6 8.3l6.8-.5z" fill="currentColor"/></svg>',
 gem:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12l4 6-10 12L2 9z" fill="currentColor"/><path d="M2 9h20M9 3l3 18 3-18M6 3l3 6m9-6l-3 6" stroke="#fff" stroke-opacity=".55" stroke-width="1.2" fill="none"/></svg>',
 moon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 15.5A8.5 8.5 0 0 1 8.5 4a8.5 8.5 0 1 0 11.5 11.5z" fill="currentColor"/><circle cx="17" cy="5" r="1.3" fill="currentColor"/><circle cx="20.5" cy="9" r=".9" fill="currentColor"/></svg>',
 metal:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l8.7 5v10L12 22l-8.7-5V7z" fill="currentColor"/><path d="M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17" stroke="#fff" stroke-opacity=".5" stroke-width="1"/></svg>',
 flock:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="9" r="4" fill="currentColor"/><circle cx="16" cy="9" r="4" fill="currentColor"/><circle cx="12" cy="15" r="5" fill="currentColor"/></svg>',
 shop:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 12.5H6.2z" fill="currentColor"/><path d="M9 10V6a3 3 0 0 1 6 0v4" stroke="currentColor" stroke-width="2" fill="none"/></svg>'};
function exBadge(ex,name=''){
  const low=(ex+' '+name).toLowerCase(),k=[];
  if(low.includes('chase'))k.push(['gem','Chase','k-chase']);
  if(low.includes('светит'))k.push(['moon',t('Светится'),'k-glow']);
  if(low.includes('металлик'))k.push(['metal',t('Металлик'),'k-metal']);
  if(low.includes('флок'))k.push(['flock',t('Флок'),'k-flock']);
  const shop=ex.replace(/^Эксклюзив,?\s*/i,'').split(',').map(s=>s.trim()).filter(s=>s&&!/chase|светит|металлик|флок/i.test(s));
  for(const s of shop)k.push(['shop',s,'k-shop']);
  return `<span class="exs"><span class="exb">${IC.star}${t('Эксклюзив')}</span>${k.map(([i,txt,c])=>`<span class="exk ${c}">${IC[i]}${esc(txt)}</span>`).join('')}</span>`;
}
// фигурка: внешний вид выбирается случайно по номеру лота (причёска, одежда, улыбка), а не по персонажу
const hsh=s=>{let h=7;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))|0;return Math.abs(h)};

const fig=(c,seed='')=>{
  const v=hsh(seed+c),hs=v%5,os=(v>>3)%4,ms=(v>>6)%3;
  const D='#000';const sh=(d,o=.22)=>`<path d="${d}" fill="${D}" opacity="${o}"/>`;
  const back=[
    '',
    `<path d="M12 36q0-30 38-30t38 30v24q-6 6-12 2V40H24v22q-6 4-12-2z" fill="${c}"/>`+sh('M12 36q0-30 38-30t38 30v24q-6 6-12 2V40H24v22q-6 4-12-2z',.3),
    `<path d="M80 22q18 6 14 32q-2 12-10 16q4-14-4-26z" fill="${c}"/>`+sh('M80 22q18 6 14 32q-2 12-10 16q4-14-4-26z',.3)+`<circle cx="82" cy="20" r="4" fill="#d7264a"/>`,
    `<circle cx="24" cy="10" r="10" fill="${c}"/><circle cx="76" cy="10" r="10" fill="${c}"/>`+sh('M14 10a10 10 0 0 0 20 0z',.25)+sh('M66 10a10 10 0 0 0 20 0z',.25),
    ''][hs];
  const fr=[
    'M14 34q2-30 36-30t36 30q-6-8-14-10l-4 8-6-9-8 8-6-8-8 8-6-7q-14 4-20 10z',
    'M14 36q2-32 36-32t36 32q-10-14-36-14t-36 14z',
    'M14 34q2-30 36-30t36 30q-8-12-22-14q-6 10-20 10q-12 0-20-4q-6 3-10 8z',
    'M14 34q2-30 36-30t36 30q-4-10-12-12l-6 6-6-7-6 7-6-7-6 7-6-6q-8 2-12 12z',
    'M14 34q2-30 36-30t36 30q-6-8-16-10q-2 8-10 10q2-6 0-12q-8 10-20 12q2-5 0-8q-10 2-16 8z'][hs];
  const tuft=hs===4?`<path d="M48 6q-4-10 6-12q-2 6 4 8z" fill="${c}"/>`:'';
  const side=hs===1?'':`<path d="M14 40q-1-12 4-20l3 26q-5-1-7-6z" fill="${c}"/><path d="M86 40q1-12-4-20l-3 26q5-1 7-6z" fill="${c}"/>`;
  const outfit=[
    `<path d="M36 62q14 10 28 0v6q-14 8-28 0z" fill="#fff" opacity=".35"/><rect x="40" y="80" width="20" height="9" rx="3" fill="${D}" opacity=".18"/>`,
    `<path d="M44 62h12l-6 26z" fill="#f4efe9"/><path d="M38 62l12 26-14-4zM62 62l-12 26 14-4z" fill="${D}" opacity=".25"/>`,
    `<path d="M33 64l34 22M67 64L42 80" stroke="#fff" stroke-opacity=".45" stroke-width="2.2"/><rect x="31" y="80" width="38" height="7" fill="${D}" opacity=".35"/>`,
    `<path d="M40 62l10 7 10-7" fill="#fff" opacity=".85"/><g fill="#fff" opacity=".8"><circle cx="50" cy="74" r="1.6"/><circle cx="50" cy="81" r="1.6"/><circle cx="50" cy="88" r="1.6"/></g>`][os];
  const mouth=['<path d="M46.5 55.5q3.5 3 7 0" fill="none" stroke="#8a3a44" stroke-width="1.6" stroke-linecap="round"/>',
    '<path d="M46 54.5h8q-1 5-4 5t-4-5z" fill="#8a3a44"/><path d="M47.5 57.5q2.5 1.6 5 0" fill="#ff8fa3"/>',
    '<path d="M45.5 54.5q2.2 2.4 4.5 0q2.3 2.4 4.5 0" fill="none" stroke="#8a3a44" stroke-width="1.5" stroke-linecap="round"/>'][ms];
  return `<svg viewBox="0 -8 100 124" aria-hidden="true"><ellipse cx="50" cy="108" rx="34" ry="7" fill="#000" opacity=".12"/><path d="M18 102h64v6a32 6 0 0 1-64 0z" fill="#16161d"/><ellipse cx="50" cy="102" rx="32" ry="6" fill="#33343f"/><ellipse cx="44" cy="101" rx="14" ry="2" fill="#fff" opacity=".15"/>
${back}
<rect x="36" y="93" width="11" height="8" rx="4" fill="#2a1d22"/><rect x="53" y="93" width="11" height="8" rx="4" fill="#2a1d22"/>
<rect x="23" y="64" width="11" height="24" rx="5.5" fill="${c}"/><rect x="66" y="64" width="11" height="24" rx="5.5" fill="${c}"/>${sh('M23 70a5.5 5.5 0 0 1 11 0v12h-11z',.25)}${sh('M66 70a5.5 5.5 0 0 1 11 0v12h-11z',.12)}
<circle cx="28.5" cy="88" r="5" fill="#f6dcc6"/><circle cx="71.5" cy="88" r="5" fill="#f6dcc6"/>
<rect x="30" y="60" width="40" height="38" rx="12" fill="${c}"/>${sh('M42 60h-0a12 12 0 0 0-12 12v14a12 12 0 0 0 12 12z',.16)}${outfit}
<rect x="14" y="6" width="72" height="62" rx="26" fill="#f6dcc6"/><path d="M18 50q4 16 32 18q28-2 32-18v6q-4 12-32 12t-32-12z" fill="#e8c2a8" opacity=".6"/>
${side}<path d="${fr}" fill="${c}"/>${sh(fr)}${tuft}
<path d="M28 15q12-8 30-5" fill="none" stroke="#fff" stroke-opacity=".38" stroke-width="3" stroke-linecap="round"/>
<path d="M29 33.5q6-3 11 0M60 33.5q5-3 11 0" fill="none" stroke="#5a3340" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round"/>
<ellipse cx="36" cy="44" rx="6.6" ry="8.2" fill="#24151c"/><ellipse cx="36" cy="45" rx="5.2" ry="6.6" fill="${c}"/><ellipse cx="36" cy="47.5" rx="4.4" ry="3.6" fill="#fff" opacity=".28"/><ellipse cx="36" cy="44.5" rx="2.6" ry="3.4" fill="#24151c"/><circle cx="33.6" cy="40.6" r="2.3" fill="#fff"/><circle cx="38.2" cy="48.6" r="1.1" fill="#fff"/><ellipse cx="64" cy="44" rx="6.6" ry="8.2" fill="#24151c"/><ellipse cx="64" cy="45" rx="5.2" ry="6.6" fill="${c}"/><ellipse cx="64" cy="47.5" rx="4.4" ry="3.6" fill="#fff" opacity=".28"/><ellipse cx="64" cy="44.5" rx="2.6" ry="3.4" fill="#24151c"/><circle cx="61.6" cy="40.6" r="2.3" fill="#fff"/><circle cx="66.2" cy="48.6" r="1.1" fill="#fff"/><ellipse cx="25" cy="54" rx="5.5" ry="2.8" fill="#ff8fa3" opacity=".45"/><ellipse cx="75" cy="54" rx="5.5" ry="2.8" fill="#ff8fa3" opacity=".45"/>${mouth}</svg>`};
// коробка с окошком; inner=true — фигурка внутри
const boxSVG=(c,inner,seed='')=>`<svg class="boxsvg" viewBox="0 0 124 156" aria-hidden="true">
<ellipse cx="62" cy="151" rx="52" ry="4.5" fill="#000" opacity=".14"/>
<path d="M112 12l8 5v128l-8 5z" fill="#d9d2c7"/>
<rect class="lid" x="8" y="2" width="104" height="9" rx="3" fill="#efe9e0"/>
<rect x="8" y="9" width="104" height="141" rx="5" fill="#fbf8f2"/>
<rect x="16" y="17" width="88" height="17" rx="3" fill="${c}"/>
<circle cx="94" cy="25.5" r="6.5" fill="#fff"/><rect x="22" y="22" width="36" height="3" rx="1.5" fill="#fff" opacity=".7"/><rect x="22" y="28" width="22" height="2.4" rx="1.2" fill="#fff" opacity=".5"/>
<rect class="winr" x="16" y="39" width="88" height="90" rx="4" fill="#20212b"/>
${inner?fig(c,seed).replace('<svg ','<svg x="21" y="43" width="78" height="84" '):''}
<path d="M18 41l30 0-22 86h-8z" fill="#fff" opacity=".08"/>
<rect x="16" y="134" width="88" height="9" rx="1.5" fill="#16161d"/>
</svg>`;

const renderCats=()=>{$('cats').innerHTML=C.map(([k,l])=>`<button data-c="${k}" aria-pressed="${k===cat}">${t(l)}</button>`).join('')};renderCats();
$('fN').textContent=P.filter(p=>p.stock).length;
$('fS').textContent=new Set(P.map(p=>p.s)).size;
$('fU').textContent=new Set(P.map(p=>p.u)).size;

function grid(anim){
  $('grid').classList.toggle('enter',!!anim);
  const q=$('q').value.trim().toLowerCase();
  const lo=+$('pMin').value||0,hi=+$('pMax').value||Infinity;
  let L=P.filter(p=>!hidden[p.id]&&(cat==='all'||p.c===cat)&&(!$('fEx').checked||p.ex)&&(!$('fStock').checked||p.stock)&&(!$('fFav').checked||fav[p.id])&&p.price>=lo&&p.price<=hi&&(!q||(p.name+' '+p.u+' '+p.no+' '+p.s+' '+nm(p)+' '+au(p.u)).toLowerCase().includes(q)));
  $('favN').textContent=Object.keys(fav).length;
  const s=sortBy;if(s==='new')L=[...L].sort((a,b)=>(b.at||0)-(a.at||0));if(s==='cheap')L=[...L].sort((a,b)=>a.price-b.price);if(s==='exp')L=[...L].sort((a,b)=>b.price-a.price);
  $('grid').innerHTML=L.length?L.map((p,n)=>`<article class="p${p.ex?' pex':''}" style="--i:${Math.min(n,11)}" data-open="${p.id}" tabindex="0" aria-label="${t('Подробнее')}: ${esc(nm(p))}">
   <div class="ph" style="--fc:${p.col}"><i class="burst"></i><i class="glowb"></i>${boxSVG(p.col,1,p.id)}<button class="hrt${fav[p.id]?' on':''}" data-f="${p.id}" aria-label="${t('В избранное')}" aria-pressed="${!!fav[p.id]}">♥</button>${p.ex?exBadge(p.ex,p.name):''}${p.no?`<span class="no">${esc(p.no)}</span>`:''}</div>
   <div class="pb"><small>${esc(au(p.u))}</small><h3>${esc(nm(p))}</h3>
   <div class="pr">${rub(p.price)}${p.old?`<s>${rub(p.old)}</s>`:''}</div>
   <div class="sel">${t('Продавец')}: ${esc(t(p.s))}</div><span class="cond">${t('Коробка')}: ${esc(t(p.cond))}</span>
   <button class="add${cart[p.id]?' in-c':''}" data-id="${p.id}" ${p.stock?'':'disabled'}>${!p.stock?t('Продано'):cart[p.id]?inCart(cart[p.id]):t('В корзину')}</button></div></article>`).join('')
   :`<div class="none">${t('Ничего не нашлось. Попробуйте другой запрос или уберите фильтры.')}</div>`;
}
function drawer(){
  const ids=Object.keys(cart).filter(id=>P.find(p=>p.id===id)&&!hidden[id]);
  const n=ids.reduce((a,id)=>a+cart[id],0),sum=ids.reduce((a,id)=>a+cart[id]*P.find(p=>p.id===id).price,0);
  $('cnt').textContent=n;$('sum').textContent=rub(sum);$('go').disabled=!n;
  $('items').innerHTML=ids.length?ids.map(id=>{const p=P.find(x=>x.id===id);return`<div class="ci"><div class="t">${boxSVG(p.col,1,p.id)}</div>
   <div><b>${esc(nm(p))}</b><small>${esc(au(p.u))} · ${rub(p.price)}</small></div>
   <div class="q"><button data-d="-1" data-id="${id}" aria-label="${t('Меньше')}">−</button><span>${cart[id]}</span><button data-d="1" data-id="${id}" aria-label="${t('Больше')}">+</button></div></div>`}).join('')
   :`<p style="color:var(--mute);padding:24px 0">${t('Корзина пока пустая. Загляните в каталог.')}</p>`;
}
const all=()=>{grid();drawer()};
const open=v=>{$('dr').classList.toggle('on',v);$('ov').classList.toggle('on',v);document.body.classList.toggle('lock',v)};

function fly(btn){
  if(still.matches)return;
  const f=btn.getBoundingClientRect(),t=$('openCart').getBoundingClientRect();
  const d=document.createElement('div');d.className='flyer';
  d.style.left=(f.left+f.width/2-14)+'px';d.style.top=(f.top+f.height/2-14)+'px';document.body.appendChild(d);
  const dx=t.left+t.width-30-(f.left+f.width/2),dy=t.top+t.height/2-(f.top+f.height/2);
  d.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${dx*.5}px,${dy*.5-80}px) scale(1.2)`,opacity:1,offset:.5},{transform:`translate(${dx}px,${dy}px) scale(.4)`,opacity:.6}],{duration:650,easing:'cubic-bezier(.5,0,.4,1)'}).onfinish=()=>{d.remove();
    $('cnt').animate([{transform:'scale(1)'},{transform:'scale(1.5)'},{transform:'scale(1)'}],{duration:350,easing:'ease-out'})};
}
$('grid').addEventListener('click',e=>{const h=e.target.closest('.hrt');if(h){const id=h.dataset.f;if(fav[id])delete fav[id];else fav[id]=1;keepFav();grid();
    const nh=document.querySelector(`.hrt[data-f="${id}"]`);if(nh&&fav[id]&&!still.matches)nh.animate([{transform:'scale(1)'},{transform:'scale(1.5)'},{transform:'scale(1)'}],{duration:400,easing:'ease-out'});return}
  const b=e.target.closest('.add');if(!b||b.disabled)return;const id=b.dataset.id;cart[id]=(cart[id]||0)+1;keep();fly(b);all();
  const nb=document.querySelector(`.add[data-id="${id}"]`);if(nb&&!still.matches)nb.animate([{transform:'scale(.92)'},{transform:'scale(1.04)'},{transform:'scale(1)'}],{duration:350,easing:'ease-out'})});
$('items').addEventListener('click',e=>{const b=e.target.closest('button[data-d]');if(!b)return;const id=b.dataset.id;cart[id]+=+b.dataset.d;if(cart[id]<1)delete cart[id];keep();all()});
$('cats').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cat=b.dataset.c;for(const x of $('cats').children)x.setAttribute('aria-pressed',x===b);grid(true)});
for(const id of ['q','fEx','fStock','fFav','pMin','pMax'])$(id).addEventListener('input',()=>grid(true));
$('sort').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sortBy=b.dataset.s;for(const x of $('sort').querySelectorAll('button'))x.setAttribute('aria-pressed',x===b);grid(true)});
$('openCart').addEventListener('click',()=>open(true));$('cls').addEventListener('click',()=>open(false));$('ov').addEventListener('click',()=>open(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});
$('form').addEventListener('submit',async e=>{e.preventDefault();
  const lines=Object.keys(cart).map(id=>{const p=P.find(x=>x.id===id);return p&&{id,name:p.name,u:p.u,price:p.price,qty:cart[id]}}).filter(Boolean);
  if(!lines.length)return;
  const o={oid:Date.now().toString(36).toUpperCase(),at:Date.now(),name:$('nm').value.trim(),phone:$('ph').value.trim(),addr:$('ct').value.trim(),lines,total:lines.reduce((s,l)=>s+l.price*l.qty,0),status:'new'};
  $('go').disabled=true;$('go').textContent=t('Отправляем…');
  const ok=await saveOrder(o);
  $('go').textContent=t('Оформить заказ');cart={};keep();all();$('form').reset();
  {const [h,m]=orderMsg(esc(o.oid),esc(o.name),rub(o.total),ok);$('items').innerHTML=`<div class="ok"><h3>${h}</h3><p>${m}</p></div>`}});

// орбиты: цвет, радиус по X, радиус по Y (в % ширины сцены), скорость (оборотов в минуту), стартовый угол
const hb=[['#2f8f7a',30,9,6,0],['#d23a32',30,9,6,180],['#2a2a33',42,14,4,60],['#f5c518',42,14,4,180],['#3d7bd6',42,14,4,300]];
const stage=document.querySelector('.stage');
$('hbx').innerHTML=hb.map(([c],i)=>`<div class="pl" style="--c:${c}"><i class="hd"></i><div class="win">${fig(c,'hero'+i)}</div><i class="ft"></i></div>`).join('');
const pls=[...document.querySelectorAll('.pl')];
const ICON=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#1d0f17"/><circle cx="40" cy="24" r="15" fill="#d7264a"/><circle cx="36" cy="20" r="9" fill="#ff6b5a" opacity=".45"/><path d="M-2 62C8 56 14 50 22 42" stroke="#8a3a44" stroke-width="3.5" fill="none" stroke-linecap="round"/><g transform="translate(23 41) rotate(12)"><g fill="#ffd1dc" stroke="#f39bb5" stroke-width=".8"><path d="M0 0C-6.1 -4.4 -6.6 -11.6 -2.4 -13.8L0 -11.6L2.4 -13.8C6.6 -11.6 6.1 -4.4 0 0Z" transform="rotate(0)"/><path d="M0 0C-6.1 -4.4 -6.6 -11.6 -2.4 -13.8L0 -11.6L2.4 -13.8C6.6 -11.6 6.1 -4.4 0 0Z" transform="rotate(72)"/><path d="M0 0C-6.1 -4.4 -6.6 -11.6 -2.4 -13.8L0 -11.6L2.4 -13.8C6.6 -11.6 6.1 -4.4 0 0Z" transform="rotate(144)"/><path d="M0 0C-6.1 -4.4 -6.6 -11.6 -2.4 -13.8L0 -11.6L2.4 -13.8C6.6 -11.6 6.1 -4.4 0 0Z" transform="rotate(216)"/><path d="M0 0C-6.1 -4.4 -6.6 -11.6 -2.4 -13.8L0 -11.6L2.4 -13.8C6.6 -11.6 6.1 -4.4 0 0Z" transform="rotate(288)"/></g><circle r="3.2" fill="#d7264a"/></g><ellipse cx="9" cy="47" rx="2.6" ry="3.6" fill="#f06c92" transform="rotate(-30 9 47)"/></svg>`;
for(const m of document.querySelectorAll('.mark'))m.innerHTML=ICON;
$('big').innerHTML=`<i class="hd"></i><div class="win">${fig('#ff4d2e','lot')}</div><i class="ft"></i><span class="tagd" id="tagd">${t('Лот дня')}</span>`;
let W=stage.clientWidth;
const stRO=new ResizeObserver(()=>{W=stage.clientWidth;orbit(performance.now())});stRO.observe(stage);
const still=matchMedia('(prefers-reduced-motion: reduce)');
function orbit(t){
  const u=W/100;
  hb.forEach(([c,rx,ry,rpm,a0],i)=>{
    const a=(a0+(still.matches?0:t/60000*rpm*360))*Math.PI/180;
    const depth=(Math.sin(a)+1)/2; // 0 — за солнцем, 1 — перед ним
    const s=.62+.38*depth;
    pls[i].style.transform=`translate(${50*u+Math.cos(a)*rx*u}px,${35*u+Math.sin(a)*ry*u}px) translate(-50%,-50%) scale(${s})`;
    pls[i].style.zIndex=Math.round(depth*100);
    pls[i].style.opacity=.55+.45*depth;
  });
}
(function loop(t){orbit(t);if(!still.matches)requestAnimationFrame(loop)})(performance.now());

all();

document.getElementById('up').addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
document.getElementById('sub').addEventListener('submit',e=>{e.preventDefault();document.getElementById('subMsg').textContent=t('Готово! Это макет, поэтому письма пока не придут.');e.target.reset()});

// ветки сакуры по краям
const flower=(x,y,r,rot)=>{let p='';for(let k=0;k<5;k++)p+=`<path d="M0 0C${-r*.55} ${-r*.4} ${-r*.6} ${-r*1.05} ${-r*.22} ${-r*1.25}L0 ${-r*1.05}L${r*.22} ${-r*1.25}C${r*.6} ${-r*1.05} ${r*.55} ${-r*.4} 0 0Z" transform="rotate(${k*72})"/>`;
  return`<g transform="translate(${x} ${y}) rotate(${rot})"><g fill="#ffd1dc" stroke="#f39bb5" stroke-width=".8">${p}</g><circle r="${r*.28}" fill="#d7264a"/><g fill="#8a1230">${[0,72,144,216,288].map(d=>`<circle cx="${Math.cos(d*Math.PI/180)*r*.45}" cy="${Math.sin(d*Math.PI/180)*r*.45}" r="${r*.07}"/>`).join('')}</g></g>`};
const bud=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="3.5" ry="5" fill="#f06c92"/>`;
const branchSVG=`<svg viewBox="0 0 380 300" aria-hidden="true">
<g fill="none" stroke="#6b3038" stroke-linecap="round">
<path d="M-10 18C70 30 130 50 190 92S300 150 352 176" stroke-width="9"/>
<path d="M90 40C110 80 100 120 118 160" stroke-width="5"/>
<path d="M190 92C200 130 190 170 210 214" stroke-width="4"/>
<path d="M270 136C300 120 330 128 360 112" stroke-width="3.5"/>
<path d="M118 160C130 190 124 220 140 246" stroke-width="2.5"/>
<path d="M40 24C50 6 70 0 90 -4" stroke-width="4"/>
</g>
${[[60,30,14,10],[96,58,16,40],[124,44,12,-20],[108,118,15,5],[150,70,17,30],[122,168,13,60],[200,110,16,15],[188,150,14,-30],[214,206,15,20],[240,122,13,50],[262,150,16,0],[300,128,14,35],[336,172,15,-10],[136,236,12,25],[352,114,11,40],[78,4,12,0]].map(f=>flower(...f)).join('')}
${[[140,90],[176,128],[230,180],[320,150],[100,90],[205,240],[282,166],[66,50]].map(b=>bud(...b)).join('')}
</svg>`;
$('brL').innerHTML=branchSVG;$('brR').innerHTML=branchSVG;
if(!still.matches)$('petals').innerHTML=Array.from({length:16},(_,i)=>`<span class="pt" style="left:${(i*37+11)%100}%;--dx:${(i%2?1:-1)*(40+i*7)}px;animation-duration:${9+(i*5)%8}s;animation-delay:${-(i*1.3)}s;transform:scale(${.7+(i%4)*.15})"></span>`).join('');

// окно с характеристиками
function detail(id,from){
  const fromR=from&&from.getBoundingClientRect();
  const p=P.find(x=>x.id===id);if(!p)return;cur=id;
  const spec=[['Номер в серии',p.no||t('не указан')],['Выпуск',p.ex?exText(p.ex):t('обычный')],['Высота',t(/25 см/.test(p.name)?'около 25 см':'около 9,5 см')],['Материал',t('винил, коробка с окном')],['Коробка',t(p.cond).toLowerCase()],['Продавец',t(p.s)],['Наличие',t(p.stock?'в наличии, 1 шт':'продано')],['Доставка',t('2–7 дней по Казахстану')]];
  $('mbox').innerHTML=`<button class="mx" id="mx" aria-label="${t('Закрыть')}">×</button>
  <div class="mimg"><div class="scene sc-${p.c}"><i class="sm"></i>${sceneArt(p.c)}</div><i class="glow"></i><div class="bx">${boxSVG(p.col,0)}</div><div class="fg">${fig(p.col,p.id)}</div>${p.no?`<span class="no">${esc(p.no)}</span>`:''}${p.ex?exBadge(p.ex,p.name):''}</div>
  <div class="minfo"><small>${esc(au(p.u))}</small><h2 id="mdT">${esc(nm(p))}</h2>
  <div class="pr">${rub(p.price)}${p.old?`<s>${rub(p.old)}</s>`:''}</div>
  <button class="add mad${cart[p.id]?' in-c':''}" data-id="${p.id}" ${p.stock?'':'disabled'}>${!p.stock?t('Продано'):cart[p.id]?inCart(cart[p.id],1):t('В корзину')}</button>
  <h3>${t('О персонаже')}</h3><p>${esc(bioOf(p))}</p>
  <h3>${t('Характеристики')}</h3><dl>${spec.map(([k,v])=>`<div><dt>${t(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
  ${(()=>{const rel=P.filter(x=>x.u===p.u&&x.id!==p.id&&!hidden[x.id]);return rel.length?`<h3>${relTitle(esc(au(p.u)))}</h3><div class="rel">${rel.map(r=>`<button type="button" class="rc${r.ex?' rex':''}" data-rel="${r.id}" aria-label="${esc(nm(r))}"><span class="rt">${boxSVG(r.col,1,r.id)}</span><b>${esc(nm(r))}</b><small>${r.stock?rub(r.price):t('Продано')}</small></button>`).join('')}</div>`:''})()}
  <p class="mnote">${t('Цена, продавец и доставка — пример.')}</p></div>`;
  $('mbox').scrollTop=0;
  $('md').classList.add('on');document.body.classList.add('lock');$('mx').focus({preventScroll:true});
  if(fromR&&!still.matches)wow(fromR);
}
const closeMd=()=>{if(!cur)return;cur=null;const done=()=>{$('md').classList.remove('on');$('mbox').classList.remove('flip');document.body.classList.remove('lock')};
  if(still.matches)return done();
  $('mbox').animate([{transform:'none',opacity:1},{transform:'translateY(40px) scale(.9)',opacity:0}],{duration:220,easing:'ease-in',fill:'forwards'}).onfinish=function(){done();this.cancel()};
  $('md').animate([{opacity:1},{opacity:0}],{duration:240,easing:'ease-in'})};
$('grid').addEventListener('click',e=>{if(e.target.closest('.add,.hrt'))return;const c=e.target.closest('[data-open]');if(c)detail(c.dataset.open,c)});
$('grid').addEventListener('keydown',e=>{if(e.key!=='Enter'||e.target.closest('.add,.hrt'))return;const c=e.target.closest('[data-open]');if(c)detail(c.dataset.open,c)});
$('md').addEventListener('click',e=>{
  if(e.target===$('md')||e.target.closest('#mx'))return closeMd();
  const r=e.target.closest('[data-rel]');if(r)return detail(r.dataset.rel,r);
  const b=e.target.closest('.mad');if(!b||b.disabled)return;
  cart[b.dataset.id]=(cart[b.dataset.id]||0)+1;keep();fly(b);all();detail(b.dataset.id);
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&cur)closeMd()});

// крутое появление: карточка раскрывается в окно, фигурка падает с вращением, взрыв лепестков
function wow(from){
  const box=$('mbox');box.classList.add('flip');
  const to=box.getBoundingClientRect(),fr=from;
  box.animate([
    {transformOrigin:'0 0',transform:`translate(${fr.left-to.left}px,${fr.top-to.top}px) scale(${fr.width/to.width},${fr.height/to.height})`,opacity:.4,borderRadius:'40px'},
    {transformOrigin:'0 0',transform:'none',opacity:1,borderRadius:'20px'}],{duration:520,easing:'cubic-bezier(.2,.9,.25,1.04)'});
  $('md').animate([{backgroundColor:'rgba(29,15,23,0)'},{backgroundColor:'rgba(29,15,23,.6)'}],{duration:400});
  // фигурка выпрыгивает из коробки
  const bx=box.querySelector('.bx'),fg=box.querySelector('.fg'),lid=box.querySelector('.bx .lid');
  const bxEnd=getComputedStyle(bx).transform;
  bx.style.transform='none';
  const wr=box.querySelector('.bx .winr').getBoundingClientRect(),gr=fg.getBoundingClientRect();
  bx.style.transform='';
  const s0=Math.min(wr.height*.93/gr.height,wr.width*.9/gr.width);
  const dx=(wr.left+wr.width/2)-(gr.left+gr.width/2),dy=(wr.bottom-2)-gr.bottom;
  const up=Math.max(140,gr.height*.9);
  const T=1700,D=480;
  bx.animate([
    {transform:'none',opacity:1},
    {transform:'rotate(-4deg)',offset:.08},{transform:'rotate(4deg)',offset:.16},{transform:'rotate(-3deg)',offset:.24},{transform:'rotate(2deg)',offset:.3},
    {transform:'none',opacity:1,offset:.36},
    {transform:'translate(0,6%) scale(.97,1.03)',offset:.42},
    {transform:bxEnd,opacity:.5,offset:.6},{transform:bxEnd+' scale(.6)',opacity:0}],{duration:T,delay:D,easing:'ease-out',fill:'backwards'});
  box.querySelector('.scene').animate([{clipPath:'circle(0% at 50% 75%)'},{clipPath:'circle(0% at 50% 75%)',offset:.45},{clipPath:'circle(150% at 50% 75%)'}],{duration:T*.9,delay:D,easing:'cubic-bezier(.5,0,.2,1)',fill:'backwards'});
  box.querySelector('.sm').animate([{transform:'translate(-50%,40%) scale(.6)',opacity:0},{transform:'translate(-50%,40%) scale(.6)',opacity:0,offset:.55},{transform:'translate(-50%,0) scale(1)',opacity:1}],{duration:T,delay:D,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'});
  lid.animate([{transform:'rotate(0)'},{transform:'rotate(0)',offset:.34},{transform:'rotate(-125deg)',offset:.48},{transform:'rotate(-112deg)',offset:.56},{transform:'rotate(-120deg)'}],{duration:T,delay:D,easing:'ease-out',fill:'backwards'});
  fg.animate([
    {transform:`translate(${dx}px,${dy}px) scale(${s0})`},
    {transform:`translate(${dx}px,${dy}px) scale(${s0})`,offset:.36},
    {transform:`translate(${dx}px,${dy+8}px) scale(${s0*1.06},${s0*.9})`,offset:.42},
    {transform:`translate(${dx*.4}px,${-up}px) rotateY(360deg) rotate(-8deg) scale(${(s0+1)/2})`,offset:.64,easing:'cubic-bezier(.5,0,.8,.6)'},
    {transform:'translate(0,10px) rotateY(720deg) scale(1.08,.9)',offset:.82},
    {transform:'translate(0,-8px) rotateY(720deg) scale(.97,1.03)',offset:.9},
    {transform:'translate(0,0) rotateY(720deg) scale(1)'}],{duration:T,delay:D,easing:'cubic-bezier(.3,.7,.4,1)',fill:'backwards'});
  const land=D+T*.82;
  box.querySelector('.glow').animate([{transform:'translateX(-50%) scale(.2)',opacity:0},{transform:'translateX(-50%) scale(1)',opacity:.9,offset:.35},{transform:'translateX(-50%) scale(1.6)',opacity:0}],{duration:900,delay:land,easing:'ease-out',fill:'backwards'});
  [...box.querySelectorAll('.minfo > *')].forEach((el,i)=>el.animate([{opacity:0,transform:'translateX(24px)'},{opacity:1,transform:'none'}],{duration:420,delay:260+i*55,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}));
}

// ===== данные: заказы и лоты продавцов =====
// В опубликованной версии на claude.ai заказы и лоты хранятся в общей базе (db).
// Если базы нет (например, сайт открыт из папки), всё сохраняется только в этом браузере.
let DB=null,U=null,ME=null,OWNER=false,dbReady=false;
let admOpen=false,admTab='orders',ordersData={},names={},admUnsub=null,admIn=false;

const BASE=P.length;
const ST={new:'Новый',pack:'Собирается',sent:'Отправлен',done:'Доставлен',cancel:'Отменён'};
const COLS=['#2f8f7a','#d96a8a','#e0b43c','#e2672a','#4a4a7a','#d23a32','#3d5bd6','#2d2d35'];
const CONDS=['Идеальная','Мелкие потёртости','Заметный дефект'];
let appr={},ost={},delAsk=null; // решения админа: какие лоты одобрены, статусы заказов (меняет только владелец)
// всё, что пришло из базы, приводим к безопасному виду: чужие данные не должны превратиться в код на странице
const sid=s=>String(s??'').replace(/[^a-z0-9]/gi,'').slice(0,32);
const str=(s,n)=>String(s??'').slice(0,n);
const num=x=>{x=Math.round(Number(x));return isFinite(x)&&x>0?x:0};
const cleanLot=l=>({lid:sid(l.lid),at:+l.at||0,name:str(l.name,60),c:C.some(c=>c[0]===l.c&&c[0]!=='all')?l.c:'other',price:num(l.price),cond:CONDS.includes(l.cond)?l.cond:CONDS[0],ex:str(l.ex,40),seller:str(l.seller,40),col:COLS.includes(l.col)?l.col:COLS[0],status:['wait','ok','no','off'].includes(l.status)?l.status:'wait'});
const cleanOrder=o=>({oid:sid(o.oid),at:+o.at||0,name:str(o.name,60),phone:str(o.phone,30),addr:str(o.addr,160),status:Object.keys(ST).includes(o.status)?o.status:'new',
  lines:(Array.isArray(o.lines)?o.lines:[]).slice(0,50).map(l=>({id:sid(l.id),name:str(l.name,60),price:num(l.price),qty:Math.min(num(l.qty),99)})),total:num(o.total)});
const lotSt=l=>dbReady?(appr[l.lid]===undefined?'wait':appr[l.lid]?'ok':'no'):l.status;
const ordSt=o=>dbReady?(ost[o.oid]||'new'):o.status;
let lotsData={}; // uid -> [лоты]
const LS=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??d}catch(e){return d}};
const LSset=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};

async function saveOrder(o){
  if(DB&&ME){
    try{const ref=DB.doc('orders/'+ME);const s=await ref.get();const list=s.exists?[...(s.data().list||[])]:[];list.push(o);await ref.set({list});return true}catch(err){console.warn(err)}
  }
  LSset('polka-orders',[...LS('polka-orders',[]),o]);return !DB;
}
async function saveLot(l){
  if(DB&&ME){
    try{const ref=DB.doc('listings/'+ME);const s=await ref.get();const lots=s.exists?[...(s.data().lots||[])]:[];lots.push(l);await ref.set({lots});return true}catch(err){console.warn(err);return false}
  }
  const loc=LS('polka-lots',[]);loc.push(l);LSset('polka-lots',loc);lotsData={local:loc.map(cleanLot)};mergeLots();return true;
}
function mergeLots(){
  P.length=BASE;
  for(const [uid,lots] of Object.entries(lotsData))for(const l of lots)if(l.lid&&lotSt(l)==='ok')
    P.push({id:'u'+l.lid,name:l.name,u:(C.find(c=>c[0]===l.c)||['','Другое'])[1],c:l.c,price:+l.price||0,old:0,no:'',ex:l.ex||'',s:l.seller,cond:l.cond,col:l.col,stock:true,at:l.at,bio:'Лот от продавца площадки. Подробности уточняйте у продавца после заказа.'});
  const vis=P.filter(p=>!hidden[p.id]);$('fN').textContent=vis.filter(p=>p.stock).length;$('fS').textContent=new Set(vis.map(p=>p.s)).size;$('fU').textContent=new Set(vis.map(p=>p.u)).size;
  if(cur&&hidden[cur])closeMd();
  grid();drawer();if(admOpen)renderAdm();
}
(async()=>{
  const cl=window.claude;
  if(!cl||!cl.use){lotsData={local:LS('polka-lots',[]).map(cleanLot)};hidden=LS('polka-hidden',{});mergeLots();return}
  [DB,U]=await Promise.all([cl.use('db'),cl.use('user')]);
  if(U){OWNER=!!(await U.isOwner());try{ME=await U.id()}catch(e){}}
  if(!DB){lotsData={local:LS('polka-lots',[]).map(cleanLot)};hidden=LS('polka-hidden',{});mergeLots();return}
  dbReady=true;
  DB.collection('listings').onSnapshot(snap=>{lotsData={};for(const d of snap.docs){const v=d.data().lots;lotsData[d.id]=(Array.isArray(v)?v:[]).slice(0,200).map(cleanLot)}mergeLots()},err=>console.warn(err));
  DB.collection('hidden').onSnapshot(snap=>{hidden={};for(const d of snap.docs)if(d.data().off)hidden[d.id]=true;mergeLots()},err=>console.warn(err));
  DB.collection('approved').onSnapshot(snap=>{appr={};for(const d of snap.docs)appr[d.id]=!!d.data().ok;mergeLots()},err=>console.warn(err));
  if(admOpen)startAdm();
})();

// ===== форма продавца =====
const renderSCat=()=>{const v=$('sCat').value;$('sCat').innerHTML=C.filter(c=>c[0]!=='all').map(([k,l])=>`<option value="${k}">${t(l)}</option>`).join('');if(v)$('sCat').value=v};renderSCat();
$('sCols').innerHTML=COLS.map((c,i)=>`<label class="sw" style="--c:${c}"><input type="radio" name="sCol" value="${c}" ${i?'':'checked'} aria-label="Цвет ${i+1}"><i></i></label>`).join('');
const openSell=v=>{$('sm').classList.toggle('on',v);document.body.classList.toggle('lock',v);if(v){$('sMsg').textContent='';setTimeout(()=>$('sName').focus(),50)}};
$('sellBtn').addEventListener('click',()=>openSell(true));
$('smx').addEventListener('click',()=>openSell(false));
$('sm').addEventListener('click',e=>{if(e.target===$('sm'))openSell(false)});
$('sform').addEventListener('submit',async e=>{e.preventDefault();
  const l={lid:Date.now().toString(36)+Math.random().toString(36).slice(2,6),at:Date.now(),name:$('sName').value.trim(),c:$('sCat').value,price:Math.round(+$('sPrice').value),cond:$('sCond').value,ex:$('sEx').value.trim(),seller:$('sSeller').value.trim(),col:(document.querySelector('[name=sCol]:checked')||{}).value||COLS[0],status:'wait'};
  const ok=await saveLot(l);
  $('sMsg').textContent=t(ok?'Готово! Заявка отправлена на проверку. После одобрения лот появится в каталоге.':'Не получилось отправить заявку. Возможно, у вас нет прав на запись — попросите владельца сайта открыть доступ.');
  if(ok){$('sform').reset();document.querySelector('[name=sCol]').checked=true}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('sm').classList.contains('on'))openSell(false)});

// ===== админ-панель =====
// Пароль ниже виден любому, кто откроет код сайта. Настоящая защита — проверка, что вы владелец
// страницы на claude.ai, и правила базы: заказы может читать только владелец.
const ADMIN_PASS='1234';
try{admIn=sessionStorage.getItem('polka-adm')==='1'}catch(e){}
function showAdm(v){
  admOpen=v;$('adm').classList.toggle('on',v);document.body.classList.toggle('lock',v);
  if(!v){if(location.hash==='#admin')history.replaceState(null,'',location.pathname+location.search);return}
  if(!admIn)return loginAdm();
  startAdm();
}
function loginAdm(msg){
  $('adm').innerHTML=`<form class="alog" id="alog"><span class="mark">${ICON}</span><h2>Вход для администратора</h2>
  <input id="apass" type="password" inputmode="numeric" autocomplete="current-password" placeholder="Пароль" aria-label="Пароль">
  <button class="go" type="submit">Войти</button><p class="smsg" role="status">${msg||''}</p><button type="button" class="alink" id="aback">Вернуться на сайт</button></form>`;
  $('apass').focus();
  $('aback').onclick=()=>showAdm(false);
  $('alog').onsubmit=e=>{e.preventDefault();
    if($('apass').value!==ADMIN_PASS){$('alog').animate([{transform:'translateX(0)'},{transform:'translateX(-10px)'},{transform:'translateX(10px)'},{transform:'translateX(0)'}],{duration:300});return loginAdm('Неверный пароль')}
    admIn=true;try{sessionStorage.setItem('polka-adm','1')}catch(e){}startAdm()};
}
function startAdm(){
  if(!admOpen)return;
  if(U&&!OWNER){$('adm').innerHTML=`<div class="alog"><h2>Нет доступа</h2><p>Панель открывается только владельцу сайта.</p><button type="button" class="go" id="aback">Вернуться на сайт</button></div>`;$('aback').onclick=()=>showAdm(false);return}
  if(dbReady&&!admUnsub){
    DB.collection('ostatus').onSnapshot(snap=>{ost={};for(const d of snap.docs){const s=d.data().s;if(ST[s])ost[d.id]=s}renderAdm()},err=>console.warn(err));
    admUnsub=DB.collection('orders').onSnapshot(async snap=>{ordersData={};for(const d of snap.docs)ordersData[d.id]=[...(d.data().list||[])];
      const ids=Object.keys(ordersData).concat(Object.keys(lotsData));
      if(U&&ids.length){try{const ps=await U.profiles(ids);for(const id of ids)names[id]=(ps[id]&&ps[id].name)||''}catch(e){}}
      renderAdm()},err=>{console.warn(err);renderAdm('Не удалось загрузить заказы: '+(err&&err.message||'нет доступа'))});
  }
  if(!dbReady)ordersData={local:LS('polka-orders',[])};
  renderAdm();
}
function allOrders(){const L=[];for(const [uid,list] of Object.entries(ordersData))(Array.isArray(list)?list:[]).slice(0,500).forEach((o,i)=>{const c=cleanOrder(o);c.status=ordSt(c);L.push({...c,uid:sid(uid),i})});return L.sort((a,b)=>b.at-a.at)}
function renderAdm(err){
  if(!admOpen||!admIn||(U&&!OWNER))return;
  const O=allOrders(),live=O.filter(o=>o.status!=='cancel');
  const rev=live.reduce((s,o)=>s+o.total,0),pcs=live.reduce((s,o)=>s+o.lines.reduce((a,l)=>a+l.qty,0),0);
  const top={};for(const o of live)for(const l of o.lines)top[l.name]=(top[l.name]||0)+l.qty;
  const T=Object.entries(top).sort((a,b)=>b[1]-a[1]).slice(0,5),mx=T.length?T[0][1]:1;
  const lots=[];for(const [uid,ls] of Object.entries(lotsData))ls.forEach((l,i)=>lots.push({...l,status:lotSt(l),uid:sid(uid),i}));
  const wait=lots.filter(l=>l.status==='wait');
  const who=o=>esc(names[o.uid]||'')||'';
  const dt=t=>new Date(t).toLocaleString('ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
  $('adm').innerHTML=`<div class="ain">
  <header class="ahead"><span class="mark">${ICON}</span><h2>Админ-панель</h2>
   <div class="atabs" role="tablist"><button data-t="orders" aria-pressed="${admTab==='orders'}">Заказы <b>${O.length}</b></button><button data-t="lots" aria-pressed="${admTab==='lots'}">Лоты на проверке <b>${wait.length}</b></button><button data-t="cat" aria-pressed="${admTab==='cat'}">Каталог <b>${P.filter(p=>!hidden[p.id]).length}</b></button></div>
   <button type="button" class="alink" id="aout">Выйти</button><button type="button" class="mx" id="ax" aria-label="Закрыть">×</button></header>
  ${err?`<p class="aerr">${esc(err)}</p>`:''}${!dbReady?`<p class="aerr">Сайт открыт без общей базы: здесь видны только заказы и лоты из этого браузера.</p>`:''}
  ${admTab==='cat'?catAdm():admTab==='orders'?`
  <div class="kpi"><div><b>${O.length}</b>заказов</div><div><b>${rub(rev)}</b>выручка</div><div><b>${pcs}</b>фигурок продано</div><div><b>${O.filter(o=>o.status==='new').length}</b>новых, ждут ответа</div></div>
  ${T.length?`<h3>Что покупают чаще всего</h3><div class="tops">${T.map(([n,q])=>`<div><span>${esc(n)}</span><i style="width:${q/mx*100}%"></i><b>${q} шт</b></div>`).join('')}</div>`:''}
  <h3>Все заказы</h3>
  ${O.length?`<div class="olist">${O.map(o=>`<article class="ord st-${esc(o.status)}">
    <div class="oh"><b>№${esc(o.oid)}</b><span>${dt(o.at)}</span><select data-u="${esc(o.uid)}" data-i="${o.i}" aria-label="Статус заказа">${Object.entries(ST).map(([k,v])=>`<option value="${k}" ${o.status===k?'selected':''}>${v}</option>`).join('')}</select></div>
    <div class="ob"><div><small>Покупатель</small>${esc(o.name)}${who(o)?`<em>аккаунт: ${who(o)}</em>`:''}</div><div><small>Телефон</small>${esc(o.phone)}</div><div><small>Адрес</small>${esc(o.addr)}</div></div>
    <ul>${o.lines.map(l=>`<li>${esc(l.name)} <span>× ${l.qty}</span><b>${rub(l.price*l.qty)}</b></li>`).join('')}</ul>
    ${(()=>{const bad=o.lines.some(l=>{const p=P.find(x=>x.id===l.id);return !p||p.price!==l.price})||o.total!==o.lines.reduce((s,l)=>s+l.price*l.qty,0);return bad?'<p class="warn">Внимание: цены или сумма в заказе не совпадают с каталогом. Проверьте перед подтверждением.</p>':''})()}<div class="ot">Итого <b>${rub(o.total)}</b></div></article>`).join('')}</div>`:'<p class="aempty">Заказов пока нет. Когда кто-то оформит заказ в корзине, он появится здесь.</p>'}`
  :`
  ${wait.length?`<div class="lgrid">${wait.map(l=>`<article class="lot"><div class="lt">${boxSVG(l.col,1,'u'+l.lid)}</div><div><b>${esc(l.name)}</b><small>${esc((C.find(c=>c[0]===l.c)||['','Другое'])[1])} · ${rub(+l.price||0)}</small><small>Коробка: ${esc(l.cond)}${l.ex?' · '+esc(l.ex):''}</small><small>Продавец: ${esc(l.seller)}${names[l.uid]?' ('+esc(names[l.uid])+')':''}</small>
    <div class="lb"><button class="ok" data-u="${esc(l.uid)}" data-i="${l.i}" data-a="ok">Одобрить</button><button class="no" data-u="${esc(l.uid)}" data-i="${l.i}" data-a="no">Отклонить</button></div></div></article>`).join('')}</div>`:'<p class="aempty">Новых заявок нет.</p>'}
  <h3>Одобренные лоты продавцов</h3>
  ${lots.filter(l=>l.status==='ok').map(l=>`<div class="lrow"><span>${esc(l.name)} · ${rub(+l.price||0)} · ${esc(l.seller)}</span><button data-u="${esc(l.uid)}" data-i="${l.i}" data-a="del">Снять с витрины</button></div>`).join('')||'<p class="aempty">Пока нет.</p>'}`}
  </div>`;
}
async function patchList(col,uid,key,fn){
  if(!dbReady){const k=col==='orders'?'polka-orders':'polka-lots';const v=LS(k,[]);fn(v);LSset(k,v);
    if(col==='orders')ordersData={local:v};else{lotsData={local:v};mergeLots()}renderAdm();return}
  const ref=DB.doc(col+'/'+uid);const s=await ref.get();if(!s.exists)return;const list=[...(s.data()[key]||[])].map(x=>({...x}));fn(list);await ref.set({[key]:list});
}
$('adm').addEventListener('click',async e=>{
  const t=e.target.closest('[data-t]');if(t){admTab=t.dataset.t;return renderAdm()}
  if(e.target.closest('#ax'))return showAdm(false);
  if(e.target.closest('#aout')){admIn=false;try{sessionStorage.removeItem('polka-adm')}catch(e){}return loginAdm()}
  const b=e.target.closest('button[data-a]');if(!b)return;
  const i=+b.dataset.i,a=b.dataset.a;b.disabled=true;
  try{
    if(dbReady){const l=(lotsData[b.dataset.u]||[])[i];if(l&&l.lid)await DB.doc('approved/'+l.lid).set({ok:a==='ok',at:Date.now()})}
    else await patchList('listings',b.dataset.u,'lots',list=>{list[i].status=a==='ok'?'ok':a==='no'?'no':'off'});
  }catch(err){alertAdm(err)}
});
$('adm').addEventListener('change',async e=>{const s=e.target.closest('select[data-u]');if(!s)return;
  if(!ST[s.value])return;
  try{
    if(dbReady){const o=allOrders().find(x=>x.uid===s.dataset.u&&x.i===+s.dataset.i);if(o&&o.oid)await DB.doc('ostatus/'+o.oid).set({s:s.value})}
    else await patchList('orders',s.dataset.u,'list',list=>{list[+s.dataset.i].status=s.value});
  }catch(err){alertAdm(err)}});
const alertAdm=err=>renderAdm('Не удалось сохранить: '+(err&&err.message||'ошибка'));

// вкладка «Каталог»: удалить фигурку с сайта для всех или вернуть её
function catAdm(){
  const vis=P.filter(p=>!hidden[p.id]),gone=P.filter(p=>hidden[p.id]);
  const row=(p,del)=>`<div class="crow${del?'':' gone'}"><span class="ct">${boxSVG(p.col,1,p.id)}</span><div><b>${esc(p.name)}</b><small>${esc(p.u)} · ${rub(p.price)}${p.ex?' · '+esc(p.ex):''}</small></div>
    ${del?`<button class="cdel${delAsk===p.id?' ask':''}" data-h="${esc(p.id)}" data-a="hide">${delAsk===p.id?'Точно удалить?':'Удалить'}</button>`:`<button class="cback" data-h="${esc(p.id)}" data-a="show">Вернуть</button>`}</div>`;
  return `<p class="ahint">Удалённая фигурка пропадает с сайта у всех посетителей сразу. Её можно вернуть внизу списка.</p>
  <h3>На сайте <span class="cnum">${vis.length}</span></h3><div class="clist">${vis.map(p=>row(p,1)).join('')||'<p class="aempty">Каталог пуст.</p>'}</div>
  <h3>Удалённые <span class="cnum">${gone.length}</span></h3><div class="clist">${gone.map(p=>row(p,0)).join('')||'<p class="aempty">Пока ничего не удалено.</p>'}</div>`;
}
async function setHidden(id,off){
  id=sid(id);if(!id)return;
  if(dbReady){await DB.doc('hidden/'+id).set({off,at:Date.now()})}
  else{const h=LS('polka-hidden',{});if(off)h[id]=true;else delete h[id];LSset('polka-hidden',h);hidden=h;mergeLots()}
}
$('adm').addEventListener('click',async e=>{
  const b=e.target.closest('button[data-h]');if(!b)return;
  const id=b.dataset.h;
  if(b.dataset.a==='hide'&&delAsk!==id){delAsk=id;renderAdm();clearTimeout(window._da);window._da=setTimeout(()=>{if(delAsk===id){delAsk=null;renderAdm()}},4000);return}
  delAsk=null;b.disabled=true;
  try{await setHidden(id,b.dataset.a==='hide');if(cart[id]&&b.dataset.a==='hide'){delete cart[id];keep()}renderAdm()}catch(err){alertAdm(err)}
});
$('admLink').addEventListener('click',e=>{e.preventDefault();showAdm(true)});
window.addEventListener('hashchange',()=>{if(location.hash==='#admin')showAdm(true)});
if(location.hash==='#admin')showAdm(true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&admOpen)showAdm(false)});

// ===== применение языка =====
function applyLang(){
  document.documentElement.lang=lang;
  document.title=t('Кобако — маркетплейс фигурок');
  for(const b of $('lang').querySelectorAll('button'))b.setAttribute('aria-checked',b.dataset.l===lang);
  moveInd();
  trDOM(document.getElementById('app'));
  renderCats();renderSCat();grid();drawer();
  const tg=$('tagd');if(tg)tg.textContent=t('Лот дня');
  if(cur)detail(cur);
}
function moveInd(){const b=$('lang').querySelector(`[data-l="${lang}"]`),i=$('lang').querySelector('.lind');if(!b)return;i.style.width=b.offsetWidth+'px';i.style.transform=`translateX(${b.offsetLeft-4}px)`}
new ResizeObserver(moveInd).observe($('lang'));
$('lang').addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(!b||b.dataset.l===lang)return;
  const go=()=>{lang=b.dataset.l;try{localStorage.setItem('polka-lang',lang)}catch(err){}applyLang()};
  if(still.matches)return go();
  moveIndTo(b);
  const app=document.getElementById('app');app.classList.add('swap-out');
  setTimeout(()=>{go();app.classList.remove('swap-out');app.classList.add('swap-in');setTimeout(()=>app.classList.remove('swap-in'),450)},220);
  // вспышка лепестков из переключателя
  const r=b.getBoundingClientRect();
  for(let k=0;k<10;k++){const s=document.createElement('span');s.className='lpet';s.style.left=(r.left+r.width/2)+'px';s.style.top=(r.top+r.height/2)+'px';document.body.appendChild(s);
    const ang=Math.PI*(.15+.7*k/9),d=40+Math.random()*50;
    s.animate([{transform:'translate(-50%,-50%) scale(.4) rotate(0)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(ang)*d}px),calc(-50% + ${Math.sin(ang)*d}px)) scale(1) rotate(${180+k*50}deg)`,opacity:0}],{duration:700+Math.random()*300,easing:'cubic-bezier(.1,.7,.3,1)'}).onfinish=()=>s.remove()}
});
function moveIndTo(b){const i=$('lang').querySelector('.lind');i.style.width=b.offsetWidth+'px';i.style.transform=`translateX(${b.offsetLeft-4}px)`}
// шапка сжимается при прокрутке
const topEl=document.querySelector('.top');let tops=false;
addEventListener('scroll',()=>{const s=scrollY>30;if(s!==tops){tops=s;topEl.classList.toggle('slim',s)}},{passive:true});
applyLang();

// наведение: коробка чуть приподнимается и наклоняется вслед за курсором
if(matchMedia('(hover:hover)').matches){
  $('grid').addEventListener('pointermove',e=>{if(still.matches)return;const c=e.target.closest('.p');if(!c)return;
    const r=c.querySelector('.ph').getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    c.style.setProperty('--ry',(x*14).toFixed(1)+'deg');c.style.setProperty('--rx',(-y*10).toFixed(1)+'deg')});
  $('grid').addEventListener('pointerout',e=>{const c=e.target.closest('.p');if(c&&!c.contains(e.relatedTarget)){c.style.removeProperty('--rx');c.style.removeProperty('--ry')}});
}

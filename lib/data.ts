export type Product = {
  id: string; name: string; u: string; c: string; price: number; old: number; no: string; ex: string;
  s: string; cond: string; col: string; stock: boolean; bio: string; bi?: number; at?: number; photos?: PhotoSlot[];
};
export const PHOTO_SLOTS = ['figure', 'box'] as const;
export type PhotoSlot = typeof PHOTO_SLOTS[number];
export const PHOTO_LIMIT = 1024 * 1024;
export const photoUrl = (id: string, slot: PhotoSlot) => `/api/lots/photo?id=${encodeURIComponent(id)}&slot=${slot}`;
export const LOT_STATUS = { wait: 'На модерации', ok: 'Одобрен', no: 'Отклонён', off: 'Снят с продажи' } as const;
export type Notice = { id: string; status: 'ok' | 'no' | 'sent' | 'cancel'; at: number; read?: boolean };
export type AccountNotice = Notice & { kind: 'lot' | 'order'; target: string; title: string };
export type LotStatus = 'wait' | 'ok' | 'no' | 'off';
export type Lot = {
  lid: string; at: number; name: string; c: string; price: number; cond: string; ex: string;
  seller: string; col: string; status: LotStatus; photos?: PhotoSlot[]; rejection?: string;
  reserved?: boolean;
};
export type OrderLine = { id: string; name: string; u?: string; price: number; qty: number };
export type Order = {
  oid: string; at: number; name: string; phone: string; addr: string; lines: OrderLine[]; total: number; status: string;
  email?: string; // аккаунт покупателя, ставит только сервер
  tracking?: string;
};
export type Filters = {
  q: string; cat: string; sort: 'new' | 'cheap' | 'exp'; ex: boolean; stock: boolean; fav: boolean; min: string; max: string;
};

const BIOS = [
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

type Row = [string, string, string, number, number, string, string, string, string, string];
const ROWS: Row[] = [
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
];
export const PRODUCTS: Product[] = ROWS.map(([name, u, c, price, old, no, ex, s, cond, col], i) => ({
  id: 'l' + i, name, u, c, price, old, no, ex, s, cond, col, stock: i !== ROWS.length - 1, bio: BIOS[i], bi: i,
}));

export const CATS: [string, string][] = [['all','Всё аниме'],['ds','Клинок'],['naruto','Наруто'],['op','Ван-Пис'],['jjk','Магическая битва'],['db','Dragon Ball'],['aot','Атака титанов'],['csm','Человек-бензопила'],['mha','Геройская академия'],['other','Другое']];
export const STATUS: Record<string, string> = { new: 'Новый', pack: 'Собирается', sent: 'Отправлен', done: 'Доставлен', cancel: 'Отменён' };
export const COLS=['#2f8f7a','#d96a8a','#e0b43c','#e2672a','#4a4a7a','#d23a32','#3d5bd6','#2d2d35'];
export const CONDS=['Идеальная','Мелкие потёртости','Заметный дефект'];

export const rub = (n: number) => (Number(n) || 0).toLocaleString('ru-RU') + ' ₸';
export const catName = (c: string) => CATS.find(x => x[0] === c)?.[1] ?? 'Другое';

// всё, что пришло из базы или localStorage, приводим к безопасному виду
const scalar = (v: unknown) => typeof v === 'string' || typeof v === 'number' ? String(v) : '';
export const sid = (s: unknown, max = 32) => scalar(s).replace(/[^a-z0-9]/gi, '').slice(0, max);
const str = (s: unknown, n: number) => scalar(s).slice(0, n);
const num = (x: unknown) => {
  const n = Math.round(Number(scalar(x)));
  return Number.isSafeInteger(n) && n > 0 ? n : 0;
};
const oneOf = <V extends string>(v: unknown, list: readonly V[], def: V) => list.includes(v as V) ? v as V : def;
type Raw = Record<string, unknown>;
const raws = (v: unknown, max: number): Raw[] =>
  (Array.isArray(v) ? v : []).slice(0, max).filter(x => x && typeof x === 'object');

export const cleanLots = (v: unknown): Lot[] => raws(v, 200).map(l => ({
  lid: sid(l.lid), at: num(l.at), name: str(l.name, 60),
  c: oneOf(l.c, CATS.map(c => c[0]).filter(c => c !== 'all'), 'other'),
  price: num(l.price), cond: oneOf(l.cond, CONDS, CONDS[0]), ex: str(l.ex, 40), seller: str(l.seller, 40),
  col: oneOf(l.col, COLS, COLS[0]), status: oneOf(l.status, ['wait', 'ok', 'no', 'off'] as const, 'wait'),
}));
export const cleanOrders = (v: unknown): Order[] => raws(v, 500).map(o => ({
  oid: sid(o.oid), at: num(o.at), name: str(o.name, 60), phone: str(o.phone, 30), addr: str(o.addr, 160),
  status: oneOf(o.status, Object.keys(STATUS), 'new'), total: num(o.total),
  lines: raws(o.lines, 50).map(l => ({ id: sid(l.id, 33), name: str(l.name, 60), price: num(l.price), qty: Math.min(num(l.qty), 99) })),
}));

export const lotToProduct = (l: Lot): Product => ({
  id: 'u' + l.lid, name: l.name, u: catName(l.c), c: l.c, price: l.price, old: 0, no: '', ex: l.ex, s: l.seller,
  cond: l.cond, col: l.col, stock: !l.reserved, at: l.at, photos: l.photos,
  bio: 'Лот от продавца площадки. Подробности уточняйте у продавца после заказа.',
});

export function filterProducts(list: Product[], f: Filters, fav: Record<string, unknown>, t: (s: string) => string) {
  const q = f.q.trim().toLowerCase(), lo = Number(f.min) || 0, hi = Number(f.max) || Infinity;
  const found = list.filter(p =>
    (f.cat === 'all' || p.c === f.cat) && (!f.ex || p.ex) && (!f.stock || p.stock) && (!f.fav || fav[p.id]) &&
    p.price >= lo && p.price <= hi &&
    (!q || [p.name, p.u, p.no, p.s, t(p.name), t(p.u)].join(' ').toLowerCase().includes(q)));
  return found.sort((a, b) =>
    f.sort === 'cheap' ? a.price - b.price : f.sort === 'exp' ? b.price - a.price : (b.at || 0) - (a.at || 0));
}

// Исторические цены могут отличаться от текущих цен каталога.
export const orderMismatch = (o: Order, catalog: Product[]) =>
  o.lines.some(l => catalog.find(p => p.id === l.id)?.price !== l.price) ||
  o.total !== o.lines.reduce((s, l) => s + l.price * l.qty, 0);

export const canCancelOrder = (status: string) => status === 'new' || status === 'pack';
export const orderTransitions = (status: string): string[] => {
  if (status === 'new') return ['pack', 'sent', 'cancel'];
  if (status === 'pack') return ['sent', 'cancel'];
  if (status === 'sent') return ['done'];
  return [];
};

import { useEffect, useRef, type CSSProperties } from 'react';
import { branchSVG, fig } from '@/lib/art';
import { still } from '@/lib/motion';
import { useShop } from '@/lib/store';
import { Svg } from './Art';

const css = (v: Record<string, string | number>) => v as CSSProperties;

// орбиты: цвет, радиус по X, радиус по Y (в % ширины сцены), скорость (оборотов в минуту), стартовый угол
const ORBITS: [string, number, number, number, number][] = [
  ['#2f8f7a', 30, 9, 6, 0], ['#d23a32', 30, 9, 6, 180], ['#2a2a33', 42, 14, 4, 60], ['#f5c518', 42, 14, 4, 180], ['#3d7bd6', 42, 14, 4, 300]];

function orbit(i: number, ms: number) {
  const [, rx, ry, rpm, a0] = ORBITS[i];
  const a = (a0 + ms / 60000 * rpm * 360) * Math.PI / 180;
  const depth = (Math.sin(a) + 1) / 2; // 0 — за луной, 1 — перед ней
  return {
    transform: `translate(${(50 + Math.cos(a) * rx).toFixed(3)}cqw,${(35 + Math.sin(a) * ry).toFixed(3)}cqw) translate(-50%,-50%) scale(${(.62 + .38 * depth).toFixed(3)})`,
    zIndex: String(Math.round(depth * 100)),
    opacity: (.55 + .45 * depth).toFixed(3),
  };
}

const PETALS = Array.from({ length: 16 }, (_, i) => css({
  left: (i * 37 + 11) % 100 + '%', '--dx': (i % 2 ? 1 : -1) * (40 + i * 7) + 'px',
  animationDuration: 9 + (i * 5) % 8 + 's', animationDelay: -(i * 1.3).toFixed(1) + 's', transform: `scale(${(.7 + (i % 4) * .15).toFixed(2)})`,
}));

function Orbits() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (still()) return;
    let raf = requestAnimationFrame(function loop(ms) {
      [...ref.current!.children].forEach((el, i) => Object.assign((el as HTMLElement).style, orbit(i, ms)));
      raf = requestAnimationFrame(loop);
    });
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div ref={ref}>{ORBITS.map(([c], i) => (
      <div key={i} className="pl" style={css({ '--c': c, ...orbit(i, 0) })}><i className="hd" /><div className="win"><Svg html={fig(c, 'hero' + i)} /></div><i className="ft" /></div>
    ))}</div>
  );
}

export default function Hero() {
  const { t, visible } = useShop();
  return (
    <section className="hero band">
      <div className="br l"><Svg html={branchSVG} /></div>
      <div className="br r"><Svg html={branchSVG} /></div>
      <div>{PETALS.map((style, i) => <span key={i} className="pt" style={style} />)}</div>
      <div className="in">
        <div>
          <h1>{t('Маркетплейс коллекционных аниме-фигурок')}</h1>
          <p>{t('Только аниме: «Клинок», «Наруто», «Ван-Пис», «Магическая битва» и ещё десятки тайтлов. Покупайте у коллекционеров и магазинов или выставляйте свои дубли: каждый лот проверяем по фото до публикации.')}</p>
          <div className="hb"><a href="#shop">{t('Смотреть каталог')}</a><a href="#sell">{t('Начать продавать')}</a></div>
          <div className="facts">
            <div><strong>{visible.filter(p => p.stock).length}</strong>{t('лотов на витрине')}</div>
            <div><strong>{new Set(visible.map(p => p.s)).size}</strong>{t('продавцов')}</div>
            <div><strong>{new Set(visible.map(p => p.u)).size}</strong>{t('тайтлов')}</div>
          </div>
        </div>
        <div className="stage" role="img" aria-label={t('Коробки фигурок летают по орбитам вокруг главной коробки на подиуме под кровавой луной')}>
          <div className="ring" style={css({ '--rx': 30, '--ry': 9 })} />
          <div className="ring" style={css({ '--rx': 42, '--ry': 14 })} />
          <div className="moon" />
          <div className="pod" />
          <div className="big" style={css({ '--c': '#ff4d2e' })}>
            <i className="hd" /><div className="win"><Svg html={fig('#ff4d2e', 'lot')} /></div><i className="ft" /><span className="tagd">{t('Лот дня')}</span>
          </div>
          <Orbits />
        </div>
      </div>
    </section>
  );
}

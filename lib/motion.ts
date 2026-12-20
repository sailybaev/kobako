// Императивные анимации (Web Animations API)
export const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function bump(el: Element | null, frames: number[], duration = 350) {
  if (el && !still()) el.animate(frames.map(s => ({ transform: `scale(${s})` })), { duration, easing: 'ease-out' });
}

// шарик летит от кнопки к корзине
export function fly(btn: Element) {
  const target = document.getElementById('openCart');
  if (!target || still()) return;
  const f = btn.getBoundingClientRect(), t = target.getBoundingClientRect();
  const x = f.left + f.width / 2, y = f.top + f.height / 2;
  const d = document.createElement('div');
  d.className = 'flyer';
  d.style.left = x - 14 + 'px';
  d.style.top = y - 14 + 'px';
  document.body.appendChild(d);
  const dx = t.left + t.width - 30 - x, dy = t.top + t.height / 2 - y;
  d.animate([
    { transform: 'translate(0,0) scale(1)', opacity: 1 },
    { transform: `translate(${dx * .5}px,${dy * .5 - 80}px) scale(1.2)`, opacity: 1, offset: .5 },
    { transform: `translate(${dx}px,${dy}px) scale(.4)`, opacity: .6 },
  ], { duration: 650, easing: 'cubic-bezier(.5,0,.4,1)' }).onfinish = () => {
    d.remove();
    bump(target.querySelector('b'), [1, 1.5, 1]);
  };
}

// вспышка лепестков из переключателя языка
export function petalBurst(btn: Element) {
  const r = btn.getBoundingClientRect();
  for (let k = 0; k < 10; k++) {
    const s = document.createElement('span');
    s.className = 'lpet';
    s.style.left = r.left + r.width / 2 + 'px';
    s.style.top = r.top + r.height / 2 + 'px';
    document.body.appendChild(s);
    const ang = Math.PI * (.15 + .7 * k / 9), d = 40 + Math.random() * 50;
    s.animate([
      { transform: 'translate(-50%,-50%) scale(.4) rotate(0)', opacity: 1 },
      { transform: `translate(calc(-50% + ${Math.cos(ang) * d}px),calc(-50% + ${Math.sin(ang) * d}px)) scale(1) rotate(${180 + k * 50}deg)`, opacity: 0 },
    ], { duration: 700 + Math.random() * 300, easing: 'cubic-bezier(.1,.7,.3,1)' }).onfinish = () => s.remove();
  }
}

// карточка раскрывается в окно, фигурка выпрыгивает из коробки
export function wow(box: HTMLElement, fr: DOMRect) {
  const $ = (s: string) => box.querySelector<HTMLElement>(s)!;
  const to = box.getBoundingClientRect();
  box.animate([
    { transformOrigin: '0 0', transform: `translate(${fr.left - to.left}px,${fr.top - to.top}px) scale(${fr.width / to.width},${fr.height / to.height})`, opacity: .4, borderRadius: '40px' },
    { transformOrigin: '0 0', transform: 'none', opacity: 1, borderRadius: '20px' },
  ], { duration: 520, easing: 'cubic-bezier(.2,.9,.25,1.04)' });
  box.parentElement!.animate([{ backgroundColor: 'rgba(29,15,23,0)' }, { backgroundColor: 'rgba(29,15,23,.6)' }], { duration: 400 });

  const bx = $('.bx'), fg = $('.fg');
  const bxEnd = getComputedStyle(bx).transform;
  bx.style.transform = 'none';
  const wr = $('.bx .winr').getBoundingClientRect(), gr = fg.getBoundingClientRect();
  bx.style.transform = '';
  const s0 = Math.min(wr.height * .93 / gr.height, wr.width * .9 / gr.width);
  const dx = wr.left + wr.width / 2 - (gr.left + gr.width / 2), dy = wr.bottom - 2 - gr.bottom;
  const up = Math.max(140, gr.height * .9);
  const T = 1700, D = 480;
  const base = { duration: T, delay: D, fill: 'backwards' } as const;
  bx.animate([
    { transform: 'none', opacity: 1 },
    { transform: 'rotate(-4deg)', offset: .08 }, { transform: 'rotate(4deg)', offset: .16 },
    { transform: 'rotate(-3deg)', offset: .24 }, { transform: 'rotate(2deg)', offset: .3 },
    { transform: 'none', opacity: 1, offset: .36 },
    { transform: 'translate(0,6%) scale(.97,1.03)', offset: .42 },
    { transform: bxEnd, opacity: .5, offset: .6 }, { transform: bxEnd + ' scale(.6)', opacity: 0 },
  ], { ...base, easing: 'ease-out' });
  $('.scene').animate([
    { clipPath: 'circle(0% at 50% 75%)' }, { clipPath: 'circle(0% at 50% 75%)', offset: .45 }, { clipPath: 'circle(150% at 50% 75%)' },
  ], { ...base, duration: T * .9, easing: 'cubic-bezier(.5,0,.2,1)' });
  $('.sm').animate([
    { transform: 'translate(-50%,40%) scale(.6)', opacity: 0 }, { transform: 'translate(-50%,40%) scale(.6)', opacity: 0, offset: .55 },
    { transform: 'translate(-50%,0) scale(1)', opacity: 1 },
  ], { ...base, easing: 'cubic-bezier(.2,.8,.2,1)' });
  $('.bx .lid').animate([
    { transform: 'rotate(0)' }, { transform: 'rotate(0)', offset: .34 }, { transform: 'rotate(-125deg)', offset: .48 },
    { transform: 'rotate(-112deg)', offset: .56 }, { transform: 'rotate(-120deg)' },
  ], { ...base, easing: 'ease-out' });
  fg.animate([
    { transform: `translate(${dx}px,${dy}px) scale(${s0})` },
    { transform: `translate(${dx}px,${dy}px) scale(${s0})`, offset: .36 },
    { transform: `translate(${dx}px,${dy + 8}px) scale(${s0 * 1.06},${s0 * .9})`, offset: .42 },
    { transform: `translate(${dx * .4}px,${-up}px) rotateY(360deg) rotate(-8deg) scale(${(s0 + 1) / 2})`, offset: .64, easing: 'cubic-bezier(.5,0,.8,.6)' },
    { transform: 'translate(0,10px) rotateY(720deg) scale(1.08,.9)', offset: .82 },
    { transform: 'translate(0,-8px) rotateY(720deg) scale(.97,1.03)', offset: .9 },
    { transform: 'translate(0,0) rotateY(720deg) scale(1)' },
  ], { ...base, easing: 'cubic-bezier(.3,.7,.4,1)' });
  $('.glow').animate([
    { transform: 'translateX(-50%) scale(.2)', opacity: 0 }, { transform: 'translateX(-50%) scale(1)', opacity: .9, offset: .35 },
    { transform: 'translateX(-50%) scale(1.6)', opacity: 0 },
  ], { duration: 900, delay: D + T * .82, easing: 'ease-out', fill: 'backwards' });
  box.querySelectorAll('.minfo > *').forEach((el, i) => el.animate(
    [{ opacity: 0, transform: 'translateX(24px)' }, { opacity: 1, transform: 'none' }],
    { duration: 420, delay: 260 + i * 55, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
}

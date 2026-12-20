// Иллюстрации — строки SVG из констант и цветов палитры. Не подставлять сюда пользовательский текст: он не экранируется.

// ветки сакуры по краям
const flower=(x: number,y: number,r: number,rot: number)=>{let p='';for(let k=0;k<5;k++)p+=`<path d="M0 0C${-r*.55} ${-r*.4} ${-r*.6} ${-r*1.05} ${-r*.22} ${-r*1.25}L0 ${-r*1.05}L${r*.22} ${-r*1.25}C${r*.6} ${-r*1.05} ${r*.55} ${-r*.4} 0 0Z" transform="rotate(${k*72})"/>`;
  return`<g transform="translate(${x} ${y}) rotate(${rot})"><g fill="#ffd1dc" stroke="#f39bb5" stroke-width=".8">${p}</g><circle r="${r*.28}" fill="#d7264a"/><g fill="#8a1230">${[0,72,144,216,288].map(d=>`<circle cx="${(Math.cos(d*Math.PI/180)*r*.45).toFixed(2)}" cy="${(Math.sin(d*Math.PI/180)*r*.45).toFixed(2)}" r="${r*.07}"/>`).join('')}</g></g>`};
const bud=(x: number,y: number)=>`<ellipse cx="${x}" cy="${y}" rx="3.5" ry="5" fill="#f06c92"/>`;
export const branchSVG=`<svg viewBox="0 0 380 300" aria-hidden="true">
<g fill="none" stroke="#6b3038" stroke-linecap="round">
<path d="M-10 18C70 30 130 50 190 92S300 150 352 176" stroke-width="9"/>
<path d="M90 40C110 80 100 120 118 160" stroke-width="5"/>
<path d="M190 92C200 130 190 170 210 214" stroke-width="4"/>
<path d="M270 136C300 120 330 128 360 112" stroke-width="3.5"/>
<path d="M118 160C130 190 124 220 140 246" stroke-width="2.5"/>
<path d="M40 24C50 6 70 0 90 -4" stroke-width="4"/>
</g>
${[[60,30,14,10],[96,58,16,40],[124,44,12,-20],[108,118,15,5],[150,70,17,30],[122,168,13,60],[200,110,16,15],[188,150,14,-30],[214,206,15,20],[240,122,13,50],[262,150,16,0],[300,128,14,35],[336,172,15,-10],[136,236,12,25],[352,114,11,40],[78,4,12,0]].map(([x,y,r,rot])=>flower(x,y,r,rot)).join('')}
${[[140,90],[176,128],[230,180],[320,150],[100,90],[205,240],[282,166],[66,50]].map(([x,y])=>bud(x,y)).join('')}
</svg>`;

// фоны под каждое аниме (только настроение, без символов из самих аниме)
export function sceneArt(c: string){
  const S=(b: string)=>`<svg class="art" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${b}</svg>`;
  const rnd=(n: number,f: (i: number)=>string)=>Array.from({length:n},(_,i)=>f(i)).join('');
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

export const IC={
 star:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5l2.6 6.3 6.8.5-5.2 4.4 1.6 6.6L12 15.8l-5.8 3.5 1.6-6.6L2.6 8.3l6.8-.5z" fill="currentColor"/></svg>',
 gem:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12l4 6-10 12L2 9z" fill="currentColor"/><path d="M2 9h20M9 3l3 18 3-18M6 3l3 6m9-6l-3 6" stroke="#fff" stroke-opacity=".55" stroke-width="1.2" fill="none"/></svg>',
 moon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 15.5A8.5 8.5 0 0 1 8.5 4a8.5 8.5 0 1 0 11.5 11.5z" fill="currentColor"/><circle cx="17" cy="5" r="1.3" fill="currentColor"/><circle cx="20.5" cy="9" r=".9" fill="currentColor"/></svg>',
 metal:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l8.7 5v10L12 22l-8.7-5V7z" fill="currentColor"/><path d="M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17" stroke="#fff" stroke-opacity=".5" stroke-width="1"/></svg>',
 flock:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="9" r="4" fill="currentColor"/><circle cx="16" cy="9" r="4" fill="currentColor"/><circle cx="12" cy="15" r="5" fill="currentColor"/></svg>',
 shop:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 12.5H6.2z" fill="currentColor"/><path d="M9 10V6a3 3 0 0 1 6 0v4" stroke="currentColor" stroke-width="2" fill="none"/></svg>'};

// фигурка: внешний вид выбирается случайно по номеру лота (причёска, одежда, улыбка), а не по персонажу
const hsh=(s: string)=>{let h=7;for(const ch of s)h=(h*31+ch.charCodeAt(0))|0;return Math.abs(h)};

export const fig=(c: string,seed='')=>{
  const v=hsh(seed+c),hs=v%5,os=(v>>3)%4,ms=(v>>6)%3;
  const D='#000';const sh=(d: string,o=.22)=>`<path d="${d}" fill="${D}" opacity="${o}"/>`;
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
export const boxSVG=(c: string,inner: boolean,seed='')=>`<svg class="boxsvg" viewBox="0 0 124 156" aria-hidden="true">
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

export const ICON=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#1d0f17"/><circle cx="40" cy="24" r="15" fill="#d7264a"/><circle cx="36" cy="20" r="9" fill="#ff6b5a" opacity=".45"/><path d="M-2 62C8 56 14 50 22 42" stroke="#8a3a44" stroke-width="3.5" fill="none" stroke-linecap="round"/><g transform="translate(23 41) rotate(12)"><g fill="#ffd1dc" stroke="#f39bb5" stroke-width=".8"><path d="M0 0C-6.1 -4.4 -6.6 -11.6 -2.4 -13.8L0 -11.6L2.4 -13.8C6.6 -11.6 6.1 -4.4 0 0Z" transform="rotate(0)"/><path d="M0 0C-6.1 -4.4 -6.6 -11.6 -2.4 -13.8L0 -11.6L2.4 -13.8C6.6 -11.6 6.1 -4.4 0 0Z" transform="rotate(72)"/><path d="M0 0C-6.1 -4.4 -6.6 -11.6 -2.4 -13.8L0 -11.6L2.4 -13.8C6.6 -11.6 6.1 -4.4 0 0Z" transform="rotate(144)"/><path d="M0 0C-6.1 -4.4 -6.6 -11.6 -2.4 -13.8L0 -11.6L2.4 -13.8C6.6 -11.6 6.1 -4.4 0 0Z" transform="rotate(216)"/><path d="M0 0C-6.1 -4.4 -6.6 -11.6 -2.4 -13.8L0 -11.6L2.4 -13.8C6.6 -11.6 6.1 -4.4 0 0Z" transform="rotate(288)"/></g><circle r="3.2" fill="#d7264a"/></g><ellipse cx="9" cy="47" rx="2.6" ry="3.6" fill="#f06c92" transform="rotate(-30 9 47)"/></svg>`;

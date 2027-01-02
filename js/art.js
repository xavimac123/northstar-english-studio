// Ilustraciones propias en SVG. Usan el color de la sección (--k) y se mueven solo si el equipo no pide reducir el movimiento.
// Clases: a = color pleno, b = tono claro, c = trazo, d = trazo sobre color, y = estrella, m1…m5 = pieza que se mueve.
const S4=(x,y,r)=>`M${x} ${y-r}l${r*.28} ${r*.72}L${x+r} ${y}l${-r*.72} ${r*.28}L${x} ${y+r}l${-r*.28} ${-r*.72}L${x-r} ${y}l${r*.72} ${-r*.28}z`;
const P=(c,d)=>`<path class="${c}" d="${d}"/>`,R=(c,x,y,w,h,r=3)=>`<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`,C=(c,x,y,r)=>`<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`,G=(c,s)=>`<g class="${c}">${s}</g>`;
const book=P('b','M8 18q12-5 24 2v32q-12-7-24-2z')+P('a','M56 18q-12-5-24 2v32q12-7 24-2z');
const DR={
 uoe:R('b',6,14,52,38,6)+P('c','M14 24h14M14 33h8M44 33h6M14 42h36')+G('m1',R('a',26,27,15,12,3)+P('d','M30 33h7')),
 rea:book+P('c','M13 26q7-2 14 1M13 34q7-2 14 1')+G('m2',C('d2',42,32,8)+P('d','M48 38l6 7')),
 lis:P('c','M12 38v-4a20 20 0 0 1 40 0v4')+R('a',7,34,11,18,5)+R('a',46,34,11,18,5)+G('m3',P('c','M26 42v-6M32 46V32M38 42v-6')),
 wri:R('b',10,8,36,48,5)+P('c','M18 20h20M18 29h20M18 38h11')+G('m1',P('a','M34 46L52 24l6 5-18 22-8 2z')+P('d','M49 28l5 5')),
 spe:R('a',24,8,16,28,8)+P('c','M17 28a15 15 0 0 0 30 0M32 43v11M23 54h18')+G('m3',P('c','M10 18v10M54 18v10')),
 gra:R('b',6,38,24,16,4)+R('a',34,38,24,16,4)+G('m4',R('a',20,18,24,16,4))+P('d','M26 26h12M40 46h12')+P('c','M12 46h12'),
 voc:R('b',14,12,36,24,5)+G('m4',R('a',8,24,36,26,5)+P('d','M15 33h16M15 41h22'))+P('y',S4(50,46,7)),
 phr:C('b',13,32,11)+C('a',51,32,11)+G('m5',P('c','M26 32h11M33 27l5 5-5 5')),
 exp:P('b','M6 12h36a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5H20l-9 8v-8H6z')+G('m4',P('a','M24 30h30a5 5 0 0 1 5 5v12a5 5 0 0 1-5 5h-1v7l-8-7H24a5 5 0 0 1-5-5V35a5 5 0 0 1 5-5z')+P('d','M27 41h.1M39 41h.1M51 41h.1')),
 mat:G('m2',P('c','M32 10v40M12 20h40')+P('a','M4 36l8-16 8 16a8 8 0 0 1-16 0z')+P('b','M44 36l8-16 8 16a8 8 0 0 1-16 0z'))+P('c','M22 54h20'),
 son:P('a','M10 25h9l13-11v36L19 39h-9z')+G('m3',P('c','M39 24q7 8 0 16M46 17q13 15 0 30')),
 irr:P('c','M32 52V34M32 34L14 18M32 34l18-16M32 34V12')+C('b',32,53,5)+G('m4',C('a',14,16,7)+C('a',32,11,7)+C('a',50,16,7)),
 tec:C('b',32,35,20)+P('c','M32 15v-6M26 9h12')+C('c',32,35,20)+G('m6',P('c','M32 35V22'))+P('c','M32 35l9 5')+C('a',32,35,3.500),
 exa:R('b',8,10,34,44,5)+P('c','M15 20h20M15 28h20M15 36h10')+G('m2',C('a',44,42,11)+P('d','M39 42l4 4 7-8')),
 mce:R('b',8,40,10,14,2)+R('b',22,30,10,24,2)+R('a',36,20,10,34,2)+P('c','M50 54V12')+G('m2',P('a','M50 10l11 5-11 5z')),
 afi:C('b',32,32,22)+C('c',32,32,14)+C('a',32,32,6)+G('m1',P('c','M34 30L54 10M48 9l7 0 0 7')),
 err:P('b','M32 8l24 42H8z')+P('c','M32 24v12M32 43v.1')+G('m2',C('a',50,46,10)+P('d','M45 46l4 4 6-8')),
 bib:R('a',12,7,40,50,5)+P('d','M12 47h40')+G('m4',P('d','M32 14v22M25 21h14')),
 him:R('b',8,10,48,44,5)+P('c','M15 20h34M15 27h34M15 34h34')+G('m4',C('a',25,42,5)+P('c','M30 42V24l10-3v17')+C('a',35,39,5)),
 jur:G('m2',P('c','M32 14v34M14 20h36')+P('a','M6 36l8-16 8 16a8 8 0 0 1-16 0zM42 36l8-16 8 16a8 8 0 0 1-16 0z'))+P('b','M20 48h24v7H20z')+C('a',32,12,4),
 nov:book+G('m4',P('y',S4(20,10,6)+S4(44,9,5)))+P('c','M13 30q7-2 14 1M37 31q7-3 14-1'),
 dil:P('b','M6 10h30a5 5 0 0 1 5 5v12a5 5 0 0 1-5 5H18l-8 7v-7H6z')+G('m1',P('a','M28 27h30v24h-5v7l-9-7H28z'))+P('c','M13 21h18')+P('d','M35 39h16'),
 lec:P('b','M12 8h26l12 12v36H12z')+P('a','M38 8v12h12z')+P('c','M19 28h24M19 36h24M19 44h14')+G('m2',C('a',46,48,8)+P('d','M43 48l2.500 2.500 4.500-5')),
 esc:R('b',8,14,40,38,4)+P('c','M15 24h20M15 32h26M15 40h12')+G('m1',P('a','M58 8q-16 4-22 30l4 2q16-10 18-32z')+P('d','M52 16q-8 8-13 22')),
 dec:G('m3',P('c','M8 32v.1M15 24v16M22 16v32M29 26v12M36 12v40M43 22v20M50 28v8M57 32v.1')),
 fra:P('b','M20 12a14 14 0 1 0 .1 0z')+P('a','M44 24a14 14 0 1 0 .1 0z')+G('m3',P('d','M37 38h.1M44 38h.1M51 38h.1'))+P('c','M13 24h14M13 30h9'),
 maz:G('m7',R('b',10,16,30,36,5))+G('m4',R('a',22,12,30,36,5)+P('d','M30 24h14M30 32h9')),
 lis2:P('c','M26 16h30M26 32h30M26 48h30')+G('m4',C('a',13,16,6)+C('a',13,32,6))+C('b',13,48,6),
 dic:R('a',12,8,38,48,5)+P('d','M12 46h38')+P('d','M24 34l7-17 7 17M27 28h8')+G('m1',P('y',S4(52,14,7))),
 tent:P('b','M4 52L32 12l28 40z')+P('a','M32 12l28 40H42z')+P('d','M32 30v22')+G('m2',P('a','M32 12V4l9 3-9 3')),
 peak:P('b','M4 54l18-26 10 12 12-22 16 36z')+P('a','M44 18l16 36H30z')+G('m2',P('c','M44 18V4')+P('a','M44 4l12 4-12 5z')),
 medal:P('b','M20 6h10l6 20H26zM44 6H34l-6 20h10z')+C('a',32,40,16)+G('m4',P('y',S4(32,40,10))),
 star:C('b',32,32,24)+G('m4',P('y',S4(32,32,20)))+P('y',S4(54,12,5)+S4(10,50,4))};
export const art=(n,c='')=>`<svg class="art ${c}" viewBox="0 0 64 64" aria-hidden="true">${DR[n]||DR.star}</svg>`;

// Ruta de las cuatro etapas: un sendero que sube hasta la estrella. Tu posición avanza dentro de cada tramo.
const T=[.05,.36,.67,.95],xy=t=>[36+t*568,146-t*92+12*Math.sin(t*10)],line=(a,b)=>{const o=[];for(let i=0;i<=40;i++){const [x,y]=xy(a+(b-a)*i/40);o.push(x.toFixed(1)+' '+y.toFixed(1))}return'M'+o.join('L')};
const STARS=[[40,30],[96,64],[150,24],[214,52],[262,20],[330,40],[388,18],[440,60],[500,24],[556,20],[120,104],[300,84]];
export function trail(ST,P2,now){const t=now>=3?T[3]:T[now]+(T[now+1]-T[now])*P2[now]/100,[mx,my]=xy(t),ic=['tent','peak','medal','star'];
 return`<section class="trail"><svg viewBox="0 0 640 200" role="group" aria-label="Tu camino: estás en ${ST[now][1]}, con un ${P2[now]} %">
 ${STARS.map(([x,y],i)=>`<circle class="tw" style="--d:${i*.4}s" cx="${x}" cy="${y}" r="${i%3?1.3:2}" fill="#fff" opacity=".7"/>`).join('')}
 <path d="M0 160L70 118l60 30 80-66 76 54 84-82 70 64 66-50 64 60 70-42v114H0z" fill="#212b63"/><path d="M0 200v-24l90-22 110 18 120-32 130 28 110-26 80 18v40z" fill="#2b3879"/>
 <path d="${line(T[0],T[3])}" fill="none" stroke="#8fa4ff" stroke-opacity=".55" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/><path class="go" pathLength="1" d="${line(T[0],t+.001)}"/>
 ${ST.map((s,i)=>{const[x,y]=xy(T[i]);return`<a href="#/aprender/${s[0]}" class="nd ${i<now?'past':i===now?'cur':''}" style="--d:${.15+i*.15}s" aria-label="${s[1]}: ${P2[i]} %"><g transform="translate(${x-25} ${y-25})"><g class="pop"><circle cx="25" cy="25" r="25"/><svg x="8" y="8" width="34" height="34" viewBox="0 0 64 64">${DR[ic[i]]}</svg></g></g><text x="${Math.max(44,Math.min(596,x))}" y="${y+45}">${s[1]}</text></a>`}).join('')}
 <g transform="translate(${mx.toFixed(1)} ${(my).toFixed(1)})"><g class="you"><circle r="15" class="halo"/><path d="${S4(0,0,13)}"/></g></g></svg></section>`}
export const SICON=['tent','peak','medal','star'];
// Destello para un buen resultado.
export const burst=()=>`<svg class="burst" viewBox="0 0 80 80" aria-hidden="true">${[0,60,120,180,240,300].map((a,i)=>`<path class="ray" style="--a:${a}deg" d="M40 14v-8"/>`).join('')}<path class="core" d="${S4(40,40,22)}"/></svg>`;

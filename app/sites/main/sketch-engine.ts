// @ts-nocheck -- imperative animation code, moved over from the approved design draft
/**
 * Motion and drawing for SketchHome. One number, `u` (scroll position inside the
 * pinned stage, in stage heights), drives the whole story. The film on top is a
 * plain looping <video> and never depends on scrolling.
 * Returns a cleanup function.
 */
const NAV = 96; // height of the sticky site header, same as --nav in sketch-home.css

export function startSketch(root: HTMLElement): () => void {
const $=(i:string):any=>document.getElementById('sk-'+i),all=(s:string):any[]=>[...root.querySelectorAll(s)];
const ac=new AbortController(),on=(t:any,e:string,f:any,o:any={})=>t.addEventListener(e,f,{...o,signal:ac.signal});let raf=0,dead=false;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const S={
cup:['M120 170 Q200 190 282 170 L262 305 Q200 326 140 305 Z','M280 196 Q336 192 326 238 Q316 274 268 268','M118 208 Q60 150 26 172 Q46 190 40 210 Q62 214 62 238 Q90 232 128 256','M326 206 Q352 158 384 176 Q366 194 374 214 Q352 220 336 240','M170 146 Q150 118 174 96 Q192 76 176 54','M224 146 Q206 118 230 96 Q246 76 230 54','M178 238 Q200 262 224 238'],
phone:['M140 60 Q138 46 154 44 L250 44 Q264 46 264 60 L262 330 Q262 346 246 346 L156 346 Q140 346 140 330 Z','M178 150 L178 168','M226 150 L226 168','M164 204 Q202 250 240 204','M186 318 L218 318','M100 120 Q70 100 60 70','M96 180 Q64 182 42 168','M304 120 Q334 100 344 70','M308 180 Q340 182 362 168'],
heart:['M200 318 Q64 226 78 142 Q92 78 152 86 Q188 94 200 136 Q214 92 256 86 Q314 82 324 146 Q328 226 200 318','M52 206 L142 206 L166 160 L196 248 L222 184 L238 206 L352 206','M200 318 Q204 350 236 352 Q270 354 268 376']};
let strokes=[],sample=true,cur=null,shape='box';
const sym=$('doodle'),sheet=$('sheet'),NS='http://www.w3.org/2000/svg';
function draw(anim){sym.replaceChildren(...strokes.map(d=>{const p=document.createElementNS(NS,'path');p.setAttribute('d',d);return p}));
 if(anim&&!calm){let t=250;for(const p of sym.children){const L=p.getTotalLength()||400;p.style.strokeDasharray=L;p.animate([{strokeDashoffset:L},{strokeDashoffset:0}],{duration:L*1.5,delay:t,fill:'backwards',easing:'ease-in-out'}).onfinish=()=>p.style.strokeDasharray='';t+=L*1.2}}}
const names={cup:'קפה מעופף',phone:'אפליקציה שמחה',heart:'לב חכם'};
let named=false;
function setName(v){const n=v.trim()||'הרעיון שלי';all('[data-name]').forEach(e=>e.textContent=n);$('scr').textContent=n}
function load(k){strokes=[...S[k]];sample=true;if(!named){$('name').value=names[k];setName(names[k])}draw(true)}
const at=e=>{const r=sheet.getBoundingClientRect();return[Math.round((e.clientX-r.left)/r.width*400),Math.round((e.clientY-r.top)/r.height*400)]};
const path=p=>{if(p.length<2)return`M${p[0]} l.1 .1`;let d='M'+p[0];for(let i=1;i<p.length-1;i++)d+=` Q${p[i]} ${(p[i][0]+p[i+1][0])/2},${(p[i][1]+p[i+1][1])/2}`;return d+' L'+p.at(-1)};
on(sheet,'pointerdown',e=>{e.preventDefault();sheet.setPointerCapture(e.pointerId);sheet.classList.add('on');if(sample){strokes=[];sample=false;if(!named){$('name').value='';setName('')}}cur=[at(e)];strokes.push(path(cur));draw()});
on(sheet,'pointermove',e=>{if(!cur)return;const p=at(e),l=cur.at(-1);if(Math.hypot(p[0]-l[0],p[1]-l[1])<4)return;cur.push(p);strokes[strokes.length-1]=path(cur);sym.lastChild.setAttribute('d',path(cur))});
for(const x of['pointerup','pointercancel'])on(sheet,x,()=>cur=null);
$('undo').onclick=()=>{strokes.pop();draw()};
$('clear').onclick=()=>{strokes=[];sample=false;sheet.classList.remove('on');draw()};
all('[data-s]').forEach(b=>b.onclick=()=>{sheet.classList.add('on');load(b.dataset.s)});
function pen(c){root.style.setProperty('--pen',`var(--${c})`);all('.pen').forEach(b=>b.setAttribute('aria-pressed',b.dataset.pen===c))}
all('.pen').forEach(b=>b.onclick=()=>pen(b.dataset.pen));
$('name').oninput=e=>{named=!!e.target.value;setName(e.target.value)};

const use='<svg viewBox="0 0 400 400" aria-hidden="true"><use href="#sk-doodle"/></svg>',nm='<b data-name></b>';
$('box').innerHTML=[use,nm,use,nm,use,''].map(x=>`<div>${x}</div>`).join('');
$('wall').innerHTML=Array.from({length:9},(_,i)=>`<div>${use}${i%2?'':nm}</div>`).join('');
let srx=0,sry=0,rx=-18,ry=-32,drag=null;const bench=$('bench');
const turn=()=>{bench.style.setProperty('--rx',rx+srx+'deg');bench.style.setProperty('--ry',ry+sry+'deg')};
on(bench,'pointerdown',e=>{drag=[e.clientX,e.clientY];bench.setPointerCapture(e.pointerId)});
on(bench,'pointermove',e=>{if(!drag)return;ry+=(e.clientX-drag[0])*.5;rx=Math.max(-50,Math.min(30,rx-(e.clientY-drag[1])*.3));drag=[e.clientX,e.clientY];turn()});
for(const x of['pointerup','pointercancel'])on(bench,x,()=>drag=null);
function as(p){shape=p?'phone':'box';$('box').hidden=p;$('phone').hidden=!p;$('asBox').setAttribute('aria-pressed',!p);$('asPhone').setAttribute('aria-pressed',p);$('buildLink').hidden=p;$('appLink').hidden=!p}
$('asBox').onclick=()=>as(false);$('asPhone').onclick=()=>as(true);

const G=[
{i:'/images/home/g1.jpg',r:'/images/home/g1b.jpg',z:3.2,o:'16% 62%',a:['מתלה כביסה נייד','גגון מתקפל לרכב','מעמד לאופניים'],y:1,n:'KNOTIX',t:'גגון שמתקפל ומתאים לכל רכב. ליווינו את היזמים מהרעיון, דרך התוכנית העסקית ועד פיתוח המוצר.'},
{i:'/images/home/g4.jpg',r:'/images/home/g4b.jpg',z:2.6,o:'22% 30%',a:['אבקה שהופכת לקצף באסלה','מלח אמבט','תה יסמין'],y:0,n:'BUBL',t:'אבקה שיוצרת שכבת קצף שמונעת השפרצות וריחות. ליווינו מהרעיון ועד הקמת פס הייצור.'},
{i:'/images/home/g3.jpg',r:'/images/home/g3.jpg',z:3.4,o:'17% 55%',a:['מכונת קפה חכמה','עמדת צ׳ק-אין למלון','קופה עצמאית לחנויות אופנה'],y:2,n:'PayTag',t:'משלמים על בגדים בלי לעמוד בתור. ליווינו בתוכנית העסקית, בכתיבת הפטנט ובפיתוח האפליקציה.'}];
let g=0;
function round(){const q=G[g],im=$('gimg');$('lens').classList.remove('done');im.style.transition='none';im.src=q.i;im.alt='תקריב של מוצר לניחוש';im.style.setProperty('--z',q.z);im.style.setProperty('--o',q.o);im.offsetWidth;im.style.transition='';$('ans').replaceChildren();
 $('opts').replaceChildren(...q.a.map((t,i)=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{
  const ok=i===q.y;[...$('opts').children].forEach((x,j)=>{x.disabled=true;if(j===q.y)x.className='yes';else if(j===i)x.className='no'});
  $('lens').classList.add('done');im.alt=q.n;if(q.r!==q.i)setTimeout(()=>{if(G[g]===q)im.src=q.r},1300);
  $('ans').innerHTML=`<p class="hand">${ok?'בול!':'יפה, אבל לא.'} זה ${q.n}</p><p>${q.t}</p><button class="btn">${g<G.length-1?'עוד אחד':'מההתחלה'}</button>`;
  $('ans').querySelector('button').onclick=()=>{g=(g+1)%G.length;round()}};return b}))}
round();

const quotes=all('#sk-say blockquote'),who=all('#sk-say .who button');let shown=quotes[0],tick:any=null;
who.forEach((b,i)=>b.onclick=()=>{shown=quotes[i];quotes.forEach((q,k)=>q.hidden=k!==i);who.forEach((x,k)=>x.setAttribute('aria-pressed',String(k===i)));tick?.(true)});

/* ---- the film plays by itself, always; captions follow its clock ---- */
const reel=$('reel'),stop=$('stop'),cap=$('cap'),CAPS=[[0,''],[.35,'לכל אחד פה יש רעיון'],[2.55,'מישהו מתחיל לצייר'],[4.4,'ואז מתחילים לבנות'],[8.4,'עולים לבמה'],[10.6,'ויש צוות שלם לצידכם'],[13.1,'']];let ci=-1,held=calm;reel.muted=true;
const go=()=>{if(!held)reel.play().catch(()=>{})};stop.onclick=()=>{held=!reel.paused;held?reel.pause():go()};reel.onplay=()=>stop.textContent='עצירה';reel.onpause=()=>stop.textContent='הפעלה';
if(calm){reel.autoplay=false;reel.pause();stop.textContent='הפעלה'}else{go();on(window,'touchstart',go,{once:true,passive:true});on(document,'visibilitychange',()=>document.hidden||go())}
const clock=setInterval(()=>{const t=reel.currentTime;let j=0;while(j<CAPS.length-1&&t>=CAPS[j+1][0])j++;if(j===ci)return;ci=j;cap.textContent=CAPS[j][1];if(!calm&&CAPS[j][1])cap.animate([{transform:'rotate(5deg) scale(.6)',opacity:0},{transform:'rotate(-2deg) scale(1)',opacity:1}],{duration:320,easing:'cubic-bezier(.2,1.5,.4,1)',fill:'both'})},100);
/* ---- scroll story: one number (u, in screens) drives every move ---- */
if(!calm){
root.classList.add('anim');
const c01=x=>Math.max(0,Math.min(1,x)),seg=(u,a,b)=>c01((u-a)/(b-a)),io=x=>x*x*(3-2*x),eo=x=>1-(1-x)**3,mix=(a,b,t)=>a+(b-a)*t,over=x=>{x-=1;return 1+2.2*x**3+1.2*x*x};
const sc=all('.stage .scene'),[plan,build,tell,pitch]=sc,doc=plan.querySelector('.doc'),logo=doc.querySelector('svg'),items=[...doc.querySelectorAll('b,span,li')],wall=$('wall'),tiles=[...wall.children],hall=$('hall'),strip=pitch.querySelector('.wrap'),txt=sc.slice(0,3).map(x=>[...x.querySelector('.wrap>div').children]);
const inks=[$('ink1'),$('ink2')].map(p=>{const n=p.getTotalLength();p.style.strokeDasharray=n+' '+n;return[p,n]});
const show=(e,v)=>e.style.visibility=v?'visible':'hidden';
let R={};
function measure(){const st=$('stage').getBoundingClientRect(),W=st.width,H=st.height,box=e=>{let x=0,y=0,n=e;const w=e.offsetWidth,h=e.offsetHeight;while(n&&n!==$('stage')){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent}return{x,y,w,h}};
 const d=box(doc),cs=getComputedStyle(doc),pl=parseFloat(cs.paddingRight),lw=(d.w-2*pl)*.46;
 const w=box(wall);
 R={W,H,doc:d,logo:{x:d.x+d.w-pl-lw,y:d.y+parseFloat(cs.paddingTop),w:lw},wall:w}}
function words(i,a){txt[i].forEach((e,j)=>{const t=eo(c01(a*1.6-j*.18));e.style.opacity=t;e.style.transform=`translateY(${(1-t)*70}px)`})}
function story(u){const{W,H}=R,max=Math.max(W,H),min=Math.min(W,H);
 // 1. the note grows until it is the room
 const g=io(seg(u,-.75,.35));$('blot').style.transform=`rotate(${mix(-14,0,g)}deg) scale(${mix(.36*min/max,1.5,g**2.2)})`;
 const land=io(seg(u,.3,.95)),a0=mix(.34*min,.5*min,g),bx=W/2-a0/2,by=H/2-a0/2;
 const fx=mix(bx,R.logo.x,land),fy=mix(by,R.logo.y,land)-Math.sin(land*Math.PI)*H*.12,fw=mix(a0,R.logo.w,land);
 $('fly').style.transform=`translate(${fx}px,${fy}px) rotate(${mix(-14,0,g)+Math.sin(land*Math.PI)*-16+land*3}deg) scale(${fw/400})`;
 show($('fly'),u<.95);logo.style.opacity=u<.95?0:1;
 // 2. the plan writes itself
 show(plan,u>.1&&u<2.35);const dn=eo(seg(u,.2,.9));doc.style.transform=`translateY(${(1-dn)*H}px) rotate(${mix(24,3,dn)}deg)`;
 items.forEach((e,i)=>{const t=seg(u,.95+i*.07,1.15+i*.07);e.style.clipPath=`inset(-10% 0 -10% ${(1-t)*100}%)`});words(0,seg(u,.45,1.05)*(1-seg(u,1.7,1.95)));
 // 3. scribble to blue, box assembles
 const i1=io(seg(u,1.7,2.35)),i2=io(seg(u,3.75,4.4));inks.forEach(([p,n],k)=>{const v=k?i2:i1;p.style.strokeDashoffset=n*(1-v);show(p,v>0.001)});
 show(build,u>2.2&&u<4.4);const as=eo(seg(u,2.25,3.05)),go=seg(u,3.75,4.4)**2;bench.style.setProperty('--e',((1-as)*1.5).toFixed(3));sry=mix(-260,0,as)+seg(u,3.05,3.75)*70+go*200;srx=mix(-30,0,as);turn();
 bench.style.transform=`translateY(${-go*H*1.1}px) scale(${mix(.55,1,as)})`;words(1,seg(u,2.4,3)*(1-seg(u,3.7,3.95)));bench.lastElementChild.style.opacity=as*(1-seg(u,3.7,3.9));
 // 4. posters are dealt on the wall, then we fall into the middle one
 show(tell,u>4.15&&u<6.02);tiles.forEach((t,i)=>{const k=[4,1,3,5,7,0,8,2,6].indexOf(i),v=over(seg(u,4.25+k*.07,4.65+k*.07)),z=seg(u,4.25+k*.07,4.5+k*.07);t.style.transform=`translate(${(1-v)*((i%3)-1||.4)*-W*.5}px,${(1-v)*H*.9}px) rotate(${(1-v)*(i%2?60:-75)}deg)`;t.style.opacity=z?1:0;t.style.zIndex=k});
 words(2,seg(u,4.5,5)*(1-seg(u,5.25,5.6)));
 const hs=Math.max(W/250,H/141),D0=215*hs,zi=seg(u,5.3,6),ze=zi**2.6,w=R.wall,tw=w.w/3,tsv=tw*.84*.88,target=D0/tsv,S=mix(1.08,target,ze),cx=w.x+w.w/2,cy=w.y+w.h/2;
 wall.style.transform=`translate(${mix(0,W/2-cx,io(zi))}px,${mix(0,H/2-cy,io(zi))}px) rotate(${mix(-6,0,io(zi))}deg) scale(${S}) translateY(${-(T5||0)*io(zi)}px)`;
 // 5. ...and back out of the screen, into the room
 show(pitch,u>5.98);const o=io(seg(u,6,7)),vw=mix(250,1600,o**1.5),vh=vw*.5625,mx=mix(822,800,o),my=mix(169,450,o**1.5);hall.setAttribute('viewBox',`${mx-vw/2} ${my-vh/2} ${vw} ${vh}`);
 strip.style.transform=`translateY(${(1-eo(seg(u,6.75,7.1)))*110}%)`;
}
let T5=0;function centre(){wall.style.transform='none';tiles[4].style.transform='none';const a=tiles[4].getBoundingClientRect(),b=tiles[4].firstElementChild.getBoundingClientRect();T5=(b.top+b.height/2)-(a.top+a.height/2)}
let now=null,last=-1;
const ph=$('ph'),pic=ph.firstElementChild,v=$('v'),clip=root.querySelector<HTMLElement>('.clip')!,hand=root.querySelector<HTMLElement>('.us .hand')!;
tick=(force?:boolean)=>{if(!root.isConnected)return;const y=scrollY,H=innerHeight;if(now===null)now=y;now=Math.abs(y-now)<.4||Math.abs(y-now)>H*2?y:now+(y-now)*.16;if(now===last&&!force)return;last=now;const d=y-now,top=e=>e.getBoundingClientRect().top+d;
 const pt=$('pile').getBoundingClientRect().top+d;story(Math.max(-1.2,Math.min(7.2,(NAV-pt)/R.H)));
 const k=seg(now,0,H*.9);v.style.transform=`perspective(1200px) translateY(${k*12}%) scale(${1-k*.42}) rotate(${-k*7}deg)`;
 const q=io(seg(H-top(ph),H*.15,H*.95));ph.style.clipPath=`inset(${(1-q)*16}% ${(1-q)*30}% ${(1-q)*10}%)`;pic.style.transform=`scale(${1.35-.35*q})`;
 const h=seg(H-top(hand),H*.12,H*.4);hand.style.clipPath=`inset(-20% 0 -20% ${(1-h)*100}%)`;
 if(shown){const sp=shown.children,z=seg(H-top(shown),H*.2,H*.75);[...sp].forEach((e,i)=>e.style.opacity=.16+.84*c01(z*(sp.length+4)-i))}
 const n=over(seg(H-top($('form')),H*.25,H*.6));clip.style.transform=`translate(${(1-n)*50}vw,${(1-n)*-60}vh) rotate(${-6-(1-n)*200}deg)`;clip.style.opacity=n>0?1:0;
};
const refit=()=>{if(!root.isConnected)return;measure();centre();tick(true)};
on(window,'resize',refit);document.fonts.ready.then(()=>dead||refit());refit();(function loop(){tick();raf=requestAnimationFrame(loop)})();
}
load('cup');
return()=>{dead=true;ac.abort();cancelAnimationFrame(raf);clearInterval(clock);root.classList.remove('anim')};
}

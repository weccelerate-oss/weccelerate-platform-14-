/* Founder videos: a curved wall you scroll through, and a story-style player.
   Each row: file number, founder, venture, what they say. */
{
const CLIPS = [
  [0, "אביב שטר", "מיזם בתחום הנדל״ן", "לא ניסיתי חברות אחרות לפני שהגעתי לכאן. בסופו של יום אין תחליף טוב יותר למעטפת כאן, לאנשים ולדרך בה הם מלווים אותך."],
  [2, "Job2Day", "פלטפורמה לעבודות מזדמנות", "אם לא הייתי מגיע דרך וויסלרייט, אני לא חושב שהמיזם היה קורה. נתנו לי את הדרכים איך להגיע להצלחה."],
  [1, "פאפ אפ", "אפליקציה", "אם מישהו שואל אותי על וויסלרייט, חד משמעית אני ממליצה. הם דואגים לפרויקט שלך כאילו זה פרויקט שלהם, והחוויה פה כל כך טובה."],
  [4, "שי בן שושן", "אפליקציה לזיהוי פוסט-טראומה", "כשהגעתי לפה הרגשתי שהגעתי הביתה. עשו לי סדר בכל הבלגן ועברו איתי שלב-שלב."],
  [3, "BUBL", "מוצר בתחום ההיגיינה", "וויסלרייט עזר לנו מאוד בפיתוח המוצר וליוו אותנו בכל התהליך. דרך שיתוף הפעולה איתם, אנחנו נרוץ הרבה יותר מהר."],
  [5, "קיקרטס", "מוצר לעולם הספורט", "וויסלרייט היו הגושפנקה הראשונה שיש פה רעיון, הוא לא בעלמא, אפשר לעשות איתו משהו."],
  [17, "שי בן שושן", "אפליקציה לזיהוי פוסט-טראומה", "ראיתי הרבה חברים שסובלים גם מפציעות פיזיות וגם מפוסט טראומה, רציתי לפתח אפליקציה שתעזור לעבור את זה בצורה הרבה יותר בריאה."],
  [16, "Job2Day", "פלטפורמה לעבודות מזדמנות", "Job2Day מחבר בין עובדים למעסיקים לעבודות מזדמנות, האפליקציה מזהה משרה חדשה ומזהה את העובד המתאים."],
  [12, "פאפ אפ", "אפליקציה", "זה היה קסם. הוא הבין את הרעיון ובנה לנו תוכנית, הליווי פה מטורף, אנחנו מרגישים פה בבית."],
  [19, "BUBL", "מוצר בתחום ההיגיינה", "70 אחוז מאוכלוסיית העולם מתביישים להתפנות במקומות ציבוריים, זה הרעיון שאיתו הגענו לוויסלרייט."],
  [8, "קיקרטס", "מוצר לעולם הספורט", "אתה חלק מסוג של קהילה, יש לך את מי לשאול, וגם מי שידאג לך כשאתה לא יודע מה לעשות."],
  [11, "אביב שטר", "מיזם בתחום הנדל״ן", "מיזם חדשני שפותר בעיה של מאות אלפי שקלים לכל בן אדם, רעיון ייחודי בעולם שהולך לחסוך זמן וכסף."],
  [18, "BUBL", "מוצר בתחום ההיגיינה", "מוצר חדשני בתחום הטואלטיקה בעולם, חיטוי חד-פעמי שמשאיר שירותים נקיים לחלוטין."],
  [15, "קיקרטס", "מוצר לעולם הספורט", "החוכמה היא לקצר לעצמנו את התהליך, וויסלרייט, שזה המקצוע שלהם, יודעים לעשות את זה עבורנו."],
  [14, "קיקרטס", "מוצר לעולם הספורט", "העניין הוא למצוא לזה את הפתרון הספורטיבי הכי נגיש וגם הכי יעיל."],
];
const $ = s => document.querySelector(s);
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const nn = k => String(k).padStart(2, '0'), file = k => `/pomo/video/${nn(k)}.mp4`, still = k => `/pomo/img/s-${nn(k)}.webp`;
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };

/* ---------- the wall ---------- */
const arc = $('#arc');
const people = []; // one card for each founder: [name, [clip rows]]
CLIPS.forEach(c => { const p = people.find(p => p[0] === c[1]); p ? p[1].push(c) : people.push([c[1], [c]]); });
const FACES = people.map(p => p[1][0]);
const cards = FACES.map(([k, name]) => {
  const b = el('button', { type: 'button', className: 'reel-card' }, el('img', { src: still(k), alt: '', width: 540, height: 960, loading: 'lazy' }));
  b.setAttribute('aria-label', 'לצפייה בסרטון של ' + name);
  b.insertAdjacentHTML('beforeend', `<i>${PLAY}</i>`);
  const li = el('li', {}, b);
  b.addEventListener('click', () => { const i = cards.indexOf(li); i === mid ? play(k) : center(i); });
  arc.append(li); return li;
});
const loop = el('video', { muted: true, loop: true, playsInline: true, preload: 'none' });
loop.setAttribute('aria-hidden', 'true'); loop.tabIndex = -1;
let mid = -1, near = false, tick = 0;
const center = i => { i = Math.max(0, Math.min(cards.length - 1, i)); const c = cards[i]; arc.scrollTo({ left: c.offsetLeft + c.offsetWidth / 2 - arc.clientWidth / 2, behavior: calm.matches ? 'auto' : 'smooth' }); };
function preview() {
  loop.pause(); loop.classList.remove('on');
  if (!near || calm.matches || mid < 0 || cinema.open) return;
  const src = file(FACES[mid][0]);
  if (loop.getAttribute('src') !== src) loop.src = src;
  cards[mid].firstChild.append(loop);
  loop.play().then(() => loop.classList.add('on')).catch(() => {});
}
let rest;
function bend() {
  tick = 0;
  const box = arc.getBoundingClientRect(), c = box.left + box.width / 2;
  let best = 0, bd = 1e9;
  cards.forEach((li, i) => {
    const r = li.getBoundingClientRect(), d = (r.left + r.width / 2 - c) / r.width, a = Math.max(-3.2, Math.min(3.2, d));
    if (Math.abs(d) < bd) { bd = Math.abs(d); best = i; }
    // the cards sit on the inside of a drum that curves around the viewer
    if (!calm.matches) li.firstChild.style.transform = `perspective(1400px) translateX(${(-a * Math.abs(a) * 3.2).toFixed(2)}%) translateZ(${(Math.min(2, Math.abs(a)) * -70).toFixed(1)}px) rotateY(${(a * -19).toFixed(2)}deg) scale(${(1.1 - Math.min(1, Math.abs(a)) * .16).toFixed(3)})`;
  });
  if (best !== mid) {
    mid = best; cards.forEach((li, i) => li.classList.toggle('mid', i === mid));
    const [, name, what, quote] = FACES[mid];
    $('#told-q').textContent = quote; $('#told-n').textContent = name === what ? name : `${name}, ${what}`;
    loop.pause(); loop.classList.remove('on'); clearTimeout(rest); rest = setTimeout(preview, 350);
  }
}
const ask = () => { if (!tick) tick = requestAnimationFrame(bend); };
arc.addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);
$('#arc-prev').addEventListener('click', () => center(mid - 1));
$('#arc-next').addEventListener('click', () => center(mid + 1));
arc.addEventListener('keydown', e => { const d = { ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (d) { e.preventDefault(); center(mid + d); } });
let close = false; const nearNow = () => { near = close && !document.body.classList.contains('reading'); preview(); }; addEventListener('reading', nearNow);
const nearby = new IntersectionObserver(([e]) => { close = e.isIntersecting; nearNow(); }, { threshold: .35 });
nearby.observe(arc);

/* ---------- the player: one founder at a time, clip after clip ---------- */
const cinema = $('#cinema'), video = $('#cin-video'), segs = $('#segs'), playBtn = $('#cin-play');
let who = 0, part = 0, back = null;
function show() {
  const [name, list] = people[who], [k, , what, quote] = list[part];
  $('#cin-n').textContent = name; $('#cin-c').textContent = what; $('#cin-q').textContent = quote;
  segs.replaceChildren(...list.map((_, i) => {
    const b = el('button', { type: 'button' }, el('span')); b.setAttribute('aria-label', `סרטון ${i + 1} מתוך ${list.length}`);
    if (i === part) b.setAttribute('aria-current', 'true'); if (i < part) b.className = 'seen';
    b.addEventListener('click', () => { part = i; show(); }); return b;
  }));
  video.poster = still(k); video.src = file(k); video.play().catch(() => {});
}
function play(k) {
  back = document.activeElement;
  who = people.findIndex(p => p[1].some(c => c[0] === k)); part = people[who][1].findIndex(c => c[0] === k);
  loop.pause(); if (!cinema.open) cinema.showModal(); show();
}
const nextPerson = () => { who = (who + 1) % people.length; part = 0; show(); };
video.addEventListener('timeupdate', () => { const s = segs.children[part]?.firstChild; if (s && video.duration) s.style.width = video.currentTime / video.duration * 100 + '%'; });
video.addEventListener('ended', () => { if (part < people[who][1].length - 1) { part++; show(); } else nextPerson(); });
const sync = () => { playBtn.textContent = video.paused ? 'המשך' : 'עצירה'; };
video.addEventListener('play', sync); video.addEventListener('pause', sync);
const toggle = () => video.paused ? video.play().catch(() => {}) : video.pause();
playBtn.addEventListener('click', toggle); video.addEventListener('click', toggle);
$('#cin-next').addEventListener('click', nextPerson);
$('#cin-x').addEventListener('click', () => cinema.close());
cinema.addEventListener('click', e => { if (e.target === cinema) cinema.close(); });
cinema.addEventListener('close', () => { video.pause(); video.removeAttribute('src'); video.load(); back?.focus(); preview(); });
document.querySelectorAll('[data-story]').forEach(b => b.addEventListener('click', () => play(+b.dataset.story)));

document.fonts.ready.then(() => { center(2); bend(); });
}

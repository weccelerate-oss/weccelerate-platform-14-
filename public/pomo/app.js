{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* mobile menu */
const menuBtn = $('#menu-btn'), nav = $('#nav');
const setMenu = open => { nav.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open); menuBtn.textContent = open ? 'סגירה' : 'תפריט'; };
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => e.target.closest('a') && setMenu(false));
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* the header turns solid once the partners are behind it */
const head = $('.head'), hero = $('#hero');
const onScroll = () => head.classList.toggle('solid', hero.getBoundingClientRect().bottom < innerHeight - 2);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* podcast scroller */
const reel = $('#reel');
const move = d => reel.scrollBy({ left: d * reel.firstElementChild.offsetWidth * -1, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
$('#reel-next').addEventListener('click', () => move(1));
$('#reel-prev').addEventListener('click', () => move(-1));

/* lead form: checked here, then handed to WhatsApp by the visitor */
const form = $('#lead'), done = $('#done');
const rules = {
  name: v => v.trim().length > 1 || 'כתבו שם מלא',
  phone: v => /^[\d+\-\s()]{9,16}$/.test(v.trim()) || 'כתבו מספר טלפון תקין, למשל 050-1234567',
  email: v => !v.trim() || /^\S+@\S+\.\S{2,}$/.test(v.trim()) || 'כתבו כתובת אימייל תקינה',
  stage: v => !!v || 'בחרו את השלב שבו אתם נמצאים',
};
const check = id => {
  const el = $('#' + id), ok = rules[id](el.value), err = $('#' + id + '-err');
  err.textContent = ok === true ? '' : ok; el.setAttribute('aria-invalid', ok !== true); return ok === true;
};
// An error clears while typing, never on blur: a line vanishing mid-click would move the button away.
Object.keys(rules).forEach(id => $('#' + id).addEventListener('input', () => $('#' + id).getAttribute('aria-invalid') === 'true' && check(id)));
form.addEventListener('submit', e => {
  e.preventDefault();
  if ($('#website').value) return;
  const bad = Object.keys(rules).filter(id => !check(id));
  if (bad.length) return $('#' + bad[0]).focus();
  const g = id => $('#' + id).value.trim();
  const msg = ['היי WeCcelerate, אשמח לשיחת היכרות.', 'שם: ' + g('name'), 'טלפון: ' + g('phone'), ...(g('email') ? ['אימייל: ' + g('email')] : []), 'שלב: ' + g('stage'), ...(form.dataset.idea ? ['', form.dataset.idea] : [])].join('\n');
  $('#wa').href = 'https://wa.me/972555647538?text=' + encodeURIComponent(msg);
  window.open($('#wa').href, '_blank', 'noopener');
  form.hidden = true; done.hidden = false; $('#done-t').focus();
});
$('#edit').addEventListener('click', () => { done.hidden = true; form.hidden = false; $('#name').focus(); });
}

/* The opening: a spark draws the logo in light and the light falls on the three partners. Scrolling puts one of them at a time in the light; his line takes the place of the text under the headline. */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const box = $('#opening'), hero = $('#hero'), first = $('#film-open'), loop = $('#film-loop'), hold = $('#hold'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let stopped = calm, near = true, drawn = false;
const lit = () => hero.classList.add('lit');
const mark = () => { hold.toggleAttribute('data-paused', stopped); hold.setAttribute('aria-label', stopped ? 'הפעלת הסרטון' : 'עצירת הסרטון'); };
// a phone that does not let films start by themselves gets the finished picture
const settle = () => { drawn = true; loop.classList.add('on'); lit(); stopped = true; mark(); };
const run = () => {
  if (stopped || !near || document.body.classList.contains('reading')) { first.pause(); loop.pause(); return; }
  (drawn ? loop : first).play().catch(e => { if (e.name === 'NotAllowedError') settle(); });
};
const turn = () => { if (drawn) return; drawn = true; loop.classList.add('on'); lit(); run(); };
first.addEventListener('timeupdate', () => { if (first.currentTime > 2.6) lit(); }); first.addEventListener('ended', turn); first.addEventListener('error', turn);
setTimeout(lit, 4000);
hold.addEventListener('click', () => { stopped = !stopped; mark(); run(); });
new IntersectionObserver(es => { near = es.at(-1).isIntersecting; run(); }).observe(hero); addEventListener('reading', run);
if (calm) settle(); else run();

// one at a time: Avraham, Alon, Ido
const men = $$('.trio img'), names = $$('.who li'), says = $$('.says > *'), ORDER = [2, 1, 0]; let ask = 0, was = -1;
const move = () => {
  ask = 0; const room = box.offsetHeight - hero.offsetHeight; if (room < 80) return;
  const p = -box.getBoundingClientRect().top / room, k = p < .1 || p > .92 ? -1 : ORDER[Math.min(2, Math.floor((p - .1) / .273))];
  if (k === was) return; was = k; if (k >= 0) lit(); hero.classList.toggle('one', k >= 0);
  [men, names].forEach(l => l.forEach((n, j) => n.classList.toggle('is', j === k))); says.forEach((n, j) => n.classList.toggle('is', j === k + 1));
};
// past the opening, the header offers the call
const past = () => document.body.classList.toggle('past', document.body.classList.contains('reading') || box.getBoundingClientRect().bottom < 80);
addEventListener('scroll', past, { passive: true }); addEventListener('reading', past); past();
if (!calm && !matchMedia('(max-width:860px)').matches) { box.classList.add('pin'); addEventListener('scroll', () => { ask ||= requestAnimationFrame(move); }, { passive: true }); addEventListener('resize', move); move(); }
}

/* 1. smooth wheel  2. the film of the sketch becoming a product  3. light on the edges of the ventures */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!calm && window.Lenis && matchMedia('(hover:hover) and (pointer:fine)').matches) new Lenis({ autoRaf: true, lerp: .11, anchors: { offset: 0 }, prevent: n => !!n.closest('dialog,#page') });

// the sketch turns into the product once, each time its card comes on screen, and rests on the product
const build = $('#build'); let seen = false; if (calm) build.poster = '/pomo/img/knotix-real.webp';
const go = () => { if (seen && !calm && !document.body.classList.contains('reading')) build.play().catch(() => {}); else { build.pause(); if (!seen) build.currentTime = 0; } };
new IntersectionObserver(es => { seen = es.at(-1).isIntersecting; go(); }, { threshold: .4 }).observe(build); addEventListener('reading', go);

const wall = $('.wall'), tiles = $$('.tile');
wall.addEventListener('pointermove', e => tiles.forEach(t => { const r = t.getBoundingClientRect(); t.style.setProperty('--x', e.clientX - r.left + 'px'); t.style.setProperty('--y', e.clientY - r.top + 'px'); }));
}

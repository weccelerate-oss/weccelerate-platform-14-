/* On a phone the team picture is wider than the screen and pans past every face as you scroll. */
{
const pic = document.querySelector('.team .photo'), box = document.querySelector('.photo-w');
const phone = matchMedia('(max-width:860px)'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)); let ask = 0;
const move = () => {
  ask = 0; const vh = innerHeight, b = box.getBoundingClientRect(); if (b.top > vh || b.bottom < 0) return;
  const k = clamp((vh * .9 - b.top) / (vh * .9 + b.height * .6)); pic.style.transform = `translateX(${-(pic.offsetWidth - box.clientWidth) * (1 - k)}px)`;
};
const lay = () => { if (phone.matches && !calm) move(); else pic.style.transform = ''; };
addEventListener('scroll', () => { if (phone.matches && !calm) ask ||= requestAnimationFrame(move); }, { passive: true }); addEventListener('resize', lay); addEventListener('load', lay); lay();
}

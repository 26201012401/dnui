// 只给当前画面添加 active，透明度的变化交给 CSS 完成
const slides = all('.slide');
const dots = all('[data-slide]');
const slider = one('#slider');
let index = 0;
let timer;
let hovering = false;
function schedule() {
  clearInterval(timer);
  if (state.auto && !hovering && !document.hidden && !soundBox.open) {
    timer = setInterval(() => show(index + 1), 7000);
  }
  one('#pause').innerHTML = icon(state.auto ? 11 : 10);
  one('#pause').setAttribute('aria-label', state.auto ? '暂停轮播' : '播放轮播');
}
function show(n) {
  index = (n + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
    slide.inert = i !== index;
    dots[i].setAttribute('aria-pressed', i === index);
  });
}
function manual(n) {
  show(n);
  schedule();
}
one('#prev').onclick = () => manual(index - 1);
one('#next').onclick = () => manual(index + 1);
dots.forEach((button, i) => button.onclick = () => manual(i));
one('#pause').onclick = () => {
  state.auto = !state.auto;
  keep();
  schedule();
};
slider.onmouseenter = () => { hovering = true; schedule(); };
slider.onmouseleave = () => { hovering = false; schedule(); };
slider.onkeydown = e => {
  if (e.key === 'ArrowLeft') manual(index - 1);
  if (e.key === 'ArrowRight') manual(index + 1);
};
slider.onfocusin = e => {
  if (e.target.matches('.slide a')) clearInterval(timer);
};
slider.onfocusout = schedule;
document.addEventListener('visibilitychange', schedule);
soundBox.addEventListener('close', schedule);
one('#sound').addEventListener('click', schedule);
let startX;
slider.ontouchstart = e => startX = e.touches[0].clientX;
slider.ontouchend = e => {
  const dx = e.changedTouches[0].clientX - startX;
  if (Math.abs(dx) > 55) manual(index + (dx < 0 ? 1 : -1));
};
schedule();

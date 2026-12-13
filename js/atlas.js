// 锚点可直接指向某一种生物，选中时同步底部缩略图
const records = all('.record');
const thumbs = all('.thumbs a');
let current = 0;
function browse() {
  current = Math.max(0, records.findIndex(item => '#' + item.id === location.hash));
  records.forEach((item, i) => {
    item.hidden = i !== current;
    thumbs[i].setAttribute('aria-current', i === current);
  });
  const strip = one('.thumbs');
  if (strip.scrollWidth > strip.clientWidth) {
    const active = thumbs[current];
    strip.scrollLeft = active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2;
  }
}
function change(i) {
  history.replaceState(null, '', '#' + records[(i + records.length) % records.length].id);
  browse();
}
thumbs.forEach((a,i) => a.onclick = e => { e.preventDefault(); change(i); });
all('.flip button').forEach((b,i) => b.onclick = () => change(current + (i ? 1 : -1)));
window.addEventListener('hashchange', browse);
browse();

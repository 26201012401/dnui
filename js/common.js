// 各页共用的导航、听海窗口和本地记录
const one = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const icon = n => '<i class="icon" aria-hidden="true">' + String.fromCharCode(0xe000 + n) + '</i>';
const recordKey = 'tidewatch.1';
const state = { saved: [], done: [], score: null, auto: !matchMedia('(prefers-reduced-motion: reduce)').matches };
let noticeTimer;
function notice(text) {
  const box = one('#notice');
  box.textContent = text;
  box.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => box.hidden = true, 2600);
}
try {
  Object.assign(state, JSON.parse(localStorage.getItem(recordKey) || '{}'));
} catch {
  notice('浏览器限制了存储，记录只在本页有效');
}
function keep() {
  try {
    localStorage.setItem(recordKey, JSON.stringify(state));
  } catch {
    notice('无法写入浏览器，记录只在本页有效');
  }
}
// 使用后退键恢复页面时，重新同步收藏与答题记录
window.addEventListener('pageshow', event => {
  if (event.persisted) location.reload();
});

const menu = one('#menu');
function expand(open) {
  one('#nav').classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.setAttribute('aria-label', open ? '收起导航' : '展开导航');
  menu.innerHTML = icon(open ? 9 : 8);
}
menu.onclick = () => expand(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', e => {
  if (!e.composedPath().includes(one('.bar')) && one('#nav').classList.contains('open')) expand(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    expand(false);
    menu.focus();
  }
});
const soundBox = one('#audio-box');
one('#sound').onclick = () => soundBox.showModal();
one('.close').onclick = () => soundBox.close();
soundBox.onclose = () => one('audio').pause();

all('.save').forEach(button => {
  const key = button.dataset.save;
  function paint() {
    const saved = state.saved.includes(key);
    const label = saved ? '取消收藏' : '收藏专题';
    button.setAttribute('aria-pressed', saved);
    button.setAttribute('aria-label', label);
    button.title = label;
    button.innerHTML = icon(saved ? 6 : 5);
    if (button.closest('.byline')) button.append(saved ? ' 已收藏' : ' 收藏');
  }
  button.onclick = () => {
    const saved = state.saved.includes(key);
    if (saved) state.saved = state.saved.filter(id => id !== key);
    else state.saved.push(key);
    paint();
    notice(saved ? '已取消收藏' : '已收藏到「我的海洋」');
    keep();
  };
  paint();
});
if (one('#share')) {
  one('#share').onclick = async () => {
    const summary = '《' + one('h1').textContent + '》' + one('.lead').textContent + ' —— 潮汐守望';
    try {
      await navigator.clipboard.writeText(summary);
      notice('已复制文章摘要，可粘贴分享');
    } catch {
      window.prompt('选中并复制以下摘要', summary);
    }
  };
}

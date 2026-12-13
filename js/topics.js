const cards = all('.card');
const filters = all('.tabs button');
const search = one('.search input');
const pager = one('.pager');
const size = 6;
let kind = 0, page = 1;
function render() {
  const word = search.value.trim().toLowerCase();
  const matches = cards.filter(card =>
    (kind === 0 || card.dataset.kind === filters[kind].textContent) &&
    card.textContent.toLowerCase().includes(word)
  );
  const total = Math.ceil(matches.length / size);
  page = Math.min(page, total) || 1;
  const visible = matches.slice((page - 1) * size, page * size);
  cards.forEach(card => card.hidden = !visible.includes(card));
  filters.forEach((b, i) => b.setAttribute('aria-pressed', i === kind));
  one('#empty').hidden = matches.length > 0;
  pager.replaceChildren();
  function add(text, dest, disabled) {
    const b = document.createElement('button');
    b.textContent = text;
    b.disabled = disabled;
    if (text === String(page)) b.setAttribute('aria-current', 'page');
    b.onclick = () => {
      page = dest;
      render();
      one('.filters').scrollIntoView();
    };
    pager.append(b);
  }
  if (total > 1) {
    add('首页', 1, page === 1);
    add('上一页', page - 1, page === 1);
    for (let i = 1; i <= total; i++) add(String(i), i, page === i);
    add('下一页', page + 1, page === total);
    add('末页', total, page === total);
  }
  history.replaceState({kind, page, word}, '');
}
filters.forEach((b,i) => b.onclick = () => { kind = i; page = 1; render(); });
search.oninput = () => { page = 1; render(); };
one('#reset').onclick = () => { search.value = ''; filters[0].click(); };
if (history.state) {
  kind = history.state.kind;
  page = history.state.page;
  search.value = history.state.word;
}
render();

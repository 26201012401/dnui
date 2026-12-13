const plans = all('.plan');
function scene() {
  const current = plans.find(p => '#' + p.id === location.hash) || plans[0];
  plans.forEach(p => p.hidden = p !== current);
  all('.tabs a').forEach(a => a.setAttribute('aria-current', a.hash === '#' + current.id));
}
all('.tabs a').forEach(a => a.onclick = e => {
  e.preventDefault();
  history.replaceState(null, '', a.hash);
  scene();
});
window.onhashchange = scene;
scene();
plans.forEach(plan => {
  const boxes = Array.from(plan.querySelectorAll('input'));
  function update() {
    const done = boxes.filter(b => b.checked).length;
    plan.querySelector('output').textContent = done === boxes.length ? '本组已完成' : done + ' / ' + boxes.length;
    plan.querySelector('progress').value = done;
  }
  boxes.forEach(b => {
    b.checked = state.done.includes(b.value);
    b.onchange = () => {
      if (b.checked) state.done.push(b.value);
      else state.done = state.done.filter(id => id !== b.value);
      update();
      keep();
    };
  });
  plan.querySelector('.reset').onclick = () => {
    if (!boxes.some(b => b.checked)) return notice('本组还没有勾选记录');
    if (confirm('只清除当前场景的勾选记录？')) {
      boxes.forEach(b => b.checked = false);
      state.done = state.done.filter(id => !id.startsWith(plan.id + '-'));
      update();
      keep();
    }
  };
  update();
});

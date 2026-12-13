const items = all('.saved-item');
items.forEach(item => item.hidden = !state.saved.includes(item.dataset.key));
one('.blank').hidden = items.some(item => !item.hidden);
all('.progress-link').forEach(link => {
  const prefix = link.hash.slice(1) + '-';
  const count = state.done.filter(value => value.startsWith(prefix)).length;
  link.querySelector('span').textContent = count + ' / 4';
});
one('#result').textContent = state.score === null ? '还没挑战过，试试五道情境题吧。' : '上次答对 ' + state.score + ' / 5 题';
one('#autoplay').checked = state.auto;
one('#autoplay').onchange = e => {
  state.auto = e.target.checked;
  keep();
};
const confirmBox = one('#confirm');
one('#clear').onclick = () => confirmBox.showModal();
confirmBox.onclose = () => {
  if (confirmBox.returnValue === 'yes') {
    try {
      localStorage.removeItem(recordKey);
      location.reload();
    } catch {
      notice('浏览器无法访问本地记录');
    }
  }
};

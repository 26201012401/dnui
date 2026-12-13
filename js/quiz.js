const questions = [
  ['dolphin','海豚群','出海时，一群海豚出现在船边。你会怎么做？',
   ['投喂小鱼，让它们多留一会儿','保持距离，用相机变焦观察','追上去，拍一张近照'], 1,'追逐和投喂可能干扰海豚的活动，给它们留出自由游动的空间。'],
  ['plastic','漂浮的塑料袋','离海很远的校园里，一个塑料袋正被风吹向雨水口。怎么办？',
   ['安全时捡起并妥善投放','让雨水把它冲走','把它撕成小片'], 0,'风和雨水可能把垃圾带进河道。撕碎也不会让塑料消失。'],
  ['bleach','白化的珊瑚','朋友说变白的珊瑚一定死了。你的判断是？',
   ['白色说明长出了新骨骼','肯定死了，可以带走','它可能还活着，需要减轻环境压力'],2,'共生藻离开后，珊瑚会失去颜色。环境好转时仍有可能恢复。'],
  ['net','遗失的渔网','岸边的旧渔网缠着一只海鸟。你会怎么做？',
   ['马上拉动渔网','保持距离，记下位置并报告专业人员','用食物把它引出来'],1,'拉动渔网可能加重缠绕，贸然靠近也有风险。应联系专业人员。'],
  ['turtle','绿海龟','夜晚经过海龟产卵地，看见幼龟爬向大海。怎样做更合适？',
   ['关掉照明，保持距离，让出通道','打开闪光灯拍照','用手电在前面带路'],0,'人工光源可能干扰幼龟寻找海洋的方向。遵守现场围护规定。']
];
let no = 0, score = 0;
const forward = one('#forward');
const reason = one('#reason');
const title = one('#question');
const options = one('#options');
function ask() {
  const [id,alt,text,choices,correct,why] = questions[no];
  one('#scene').src = 'img/' + id + '.jpg';
  one('#scene').className = id;
  one('#scene').alt = alt;
  one('#steps').textContent = '第 ' + (no+1) + ' 题 / 共 ' + questions.length + ' 题';
  title.textContent = text;
  options.replaceChildren();
  reason.textContent = '';
  one('#advance').hidden = true;
  one('#review').href = id + '.html';
  one('#review').textContent = '相关专题';
  forward.innerHTML = (no === questions.length-1 ? '查看结果' : '下一题') + icon(1);
  choices.forEach((label,i) => {
    const b = document.createElement('button');
    b.textContent = 'ABC'[i] + '　' + label;
    b.onclick = () => {
      if (i === correct) score++;
      all('#options button').forEach((item,j) => {
        item.disabled = true;
        if (j === correct) item.classList.add('correct');
        else if (j === i) item.classList.add('wrong');
      });
      reason.textContent = (i === correct ? '答对了！' : '更合适的选择是 ' + 'ABC'[correct] + '。') + why;
      one('#advance').hidden = false;
    };
    options.append(b);
  });
}
forward.onclick = () => {
  no++;
  if (no === questions.length) {
    state.score = score;
    keep();
    one('#steps').textContent = '本轮完成';
    title.textContent = '答对 ' + score + ' / ' + questions.length + ' 题';
    reason.textContent = '结果已记录在「我的海洋」。下次去海边之前，试着完成一份行动清单。';
    options.replaceChildren();
    one('#review').href = 'action.html';
    one('#review').textContent = '护海行动';
    forward.innerHTML = '再试一次' + icon(15);
  } else {
    if (no > questions.length) { no = 0; score = 0; }
    ask();
  }
  title.focus({preventScroll:true});
};
ask();

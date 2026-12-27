// 世界首都答题·标准问答大师版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "安卡拉", "opts": ["德黑兰", "新德里", "阿姆斯特丹", "安卡拉"], "q": "土耳其的首都是？", "why": "记住这个对应关系：土耳其的首都是？ 安卡拉。"}, {"a": "北京", "opts": ["首尔", "阿姆斯特丹", "安卡拉", "北京"], "q": "中国的首都是？", "why": "记住这个对应关系：中国的首都是？ 北京。"}, {"a": "东京", "opts": ["哥本哈根", "奥斯陆", "河内", "东京"], "q": "日本的首都是？", "why": "记住这个对应关系：日本的首都是？ 东京。"}, {"a": "伊斯兰堡", "opts": ["安卡拉", "河内", "巴黎", "伊斯兰堡"], "q": "巴基斯坦的首都是？", "why": "记住这个对应关系：巴基斯坦的首都是？ 伊斯兰堡。"}, {"a": "哥本哈根", "opts": ["堪培拉", "首尔", "德黑兰", "哥本哈根"], "q": "丹麦的首都是？", "why": "记住这个对应关系：丹麦的首都是？ 哥本哈根。"}, {"a": "布宜诺斯艾利斯", "opts": ["河内", "哥本哈根", "马尼拉", "布宜诺斯艾利斯"], "q": "阿根廷的首都是？", "why": "记住这个对应关系：阿根廷的首都是？ 布宜诺斯艾利斯。"}, {"a": "奥斯陆", "opts": ["赫尔辛基", "马德里", "圣地亚哥", "奥斯陆"], "q": "挪威的首都是？", "why": "记住这个对应关系：挪威的首都是？ 奥斯陆。"}, {"a": "渥太华", "opts": ["北京", "惠灵顿", "伯尔尼", "渥太华"], "q": "加拿大的首都是？", "why": "记住这个对应关系：加拿大的首都是？ 渥太华。"}, {"a": "新加坡", "opts": ["奥斯陆", "罗马", "雅加达", "新加坡"], "q": "新加坡的首都是？", "why": "记住这个对应关系：新加坡的首都是？ 新加坡。"}, {"a": "新德里", "opts": ["圣地亚哥", "吉隆坡", "伦敦", "新德里"], "q": "印度的首都是？", "why": "记住这个对应关系：印度的首都是？ 新德里。"}, {"a": "首尔", "opts": ["内罗毕", "新加坡", "河内", "首尔"], "q": "韩国的首都是？", "why": "记住这个对应关系：韩国的首都是？ 首尔。"}, {"a": "柏林", "opts": ["德黑兰", "赫尔辛基", "奥斯陆", "柏林"], "q": "德国的首都是？", "why": "记住这个对应关系：德国的首都是？ 柏林。"}]};

const $=s=>document.querySelector(s);
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const store={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const fmt=(n,d)=>{if(!isFinite(n))return '—';const p=Math.pow(10,d==null?2:d);return String(Math.round(n*p)/p);};
function btn(label,cls){const b=document.createElement('button');b.type='button';b.className='btn '+(cls||'');b.textContent=label;return b;}


let qs=shuffle(C.questions),idx=0,score=0,streak=0,best=store.get('best',0),answered=false;
function render(){
  if(idx>=qs.length){
    const pct=Math.round(score/qs.length*100);
    if(score>best){best=score;store.set('best',best);}
    app.innerHTML='<section class="panel"><h2>完成！得分 '+score+' / '+qs.length+'（'+pct+'%）</h2><p>最高分：'+best+' / '+qs.length+'</p></section>';
    const r=btn('再来一轮（题目洗牌）');r.onclick=()=>{qs=shuffle(C.questions);idx=0;score=0;streak=0;render();};
    app.appendChild(r);return;
  }
  const q=qs[idx];answered=false;
  app.innerHTML='<section class="panel"><p class="meta">第 '+(idx+1)+' / '+qs.length+' 题 · 得分 '+score+' · 连对 '+streak+'</p><h2>'+esc(q.q)+'</h2><div class="opts"></div><p class="note" id="why"></p></section>';
  const box=app.querySelector('.opts');
  shuffle(q.opts).forEach(o=>{
    const b=btn(o,'opt');b.onclick=()=>{
      if(answered)return;answered=true;
      const ok=o===q.a;
      if(ok){score++;streak++;}else streak=0;
      box.querySelectorAll('button').forEach(x=>{x.disabled=true;if(x.textContent===q.a)x.classList.add('right');else if(x===b)x.classList.add('wrong');});
      $('#why').textContent=(ok?'答对了！':'答错了，正确答案是「'+q.a+'」。')+(q.why?' '+q.why:'');
      const n=btn(idx+1>=qs.length?'看结果':'下一题');n.onclick=()=>{idx++;render();};app.appendChild(n);
    };box.appendChild(b);
  });
}
render();


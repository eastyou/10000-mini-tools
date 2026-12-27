// 世界首都答题·错题巩固入门版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "首尔", "opts": ["东京", "内罗毕", "维也纳", "首尔"], "q": "韩国的首都是？", "why": "记住这个对应关系：韩国的首都是？ 首尔。"}, {"a": "阿姆斯特丹", "opts": ["伊斯兰堡", "巴格达", "赫尔辛基", "阿姆斯特丹"], "q": "荷兰的首都是？", "why": "记住这个对应关系：荷兰的首都是？ 阿姆斯特丹。"}, {"a": "伯尔尼", "opts": ["新德里", "伦敦", "墨西哥城", "伯尔尼"], "q": "瑞士的首都是？", "why": "记住这个对应关系：瑞士的首都是？ 伯尔尼。"}, {"a": "惠灵顿", "opts": ["布宜诺斯艾利斯", "巴格达", "东京", "惠灵顿"], "q": "新西兰的首都是？", "why": "记住这个对应关系：新西兰的首都是？ 惠灵顿。"}, {"a": "河内", "opts": ["吉隆坡", "新德里", "安卡拉", "河内"], "q": "越南的首都是？", "why": "记住这个对应关系：越南的首都是？ 河内。"}, {"a": "布宜诺斯艾利斯", "opts": ["安卡拉", "维也纳", "马德里", "布宜诺斯艾利斯"], "q": "阿根廷的首都是？", "why": "记住这个对应关系：阿根廷的首都是？ 布宜诺斯艾利斯。"}, {"a": "奥斯陆", "opts": ["莫斯科", "曼谷", "利马", "奥斯陆"], "q": "挪威的首都是？", "why": "记住这个对应关系：挪威的首都是？ 奥斯陆。"}, {"a": "莫斯科", "opts": ["惠灵顿", "哥本哈根", "渥太华", "莫斯科"], "q": "俄罗斯的首都是？", "why": "记住这个对应关系：俄罗斯的首都是？ 莫斯科。"}]};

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


// 世界首都答题·错题巩固进阶版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "新德里", "opts": ["渥太华", "首尔", "吉隆坡", "新德里"], "q": "印度的首都是？", "why": "记住这个对应关系：印度的首都是？ 新德里。"}, {"a": "巴黎", "opts": ["伊斯兰堡", "惠灵顿", "雅加达", "巴黎"], "q": "法国的首都是？", "why": "记住这个对应关系：法国的首都是？ 巴黎。"}, {"a": "马德里", "opts": ["里斯本", "利马", "柏林", "马德里"], "q": "西班牙的首都是？", "why": "记住这个对应关系：西班牙的首都是？ 马德里。"}, {"a": "惠灵顿", "opts": ["曼谷", "圣地亚哥", "首尔", "惠灵顿"], "q": "新西兰的首都是？", "why": "记住这个对应关系：新西兰的首都是？ 惠灵顿。"}, {"a": "雅典", "opts": ["莫斯科", "阿姆斯特丹", "雅加达", "雅典"], "q": "希腊的首都是？", "why": "记住这个对应关系：希腊的首都是？ 雅典。"}, {"a": "新加坡", "opts": ["安卡拉", "马尼拉", "伊斯兰堡", "新加坡"], "q": "新加坡的首都是？", "why": "记住这个对应关系：新加坡的首都是？ 新加坡。"}, {"a": "莫斯科", "opts": ["布宜诺斯艾利斯", "罗马", "柏林", "莫斯科"], "q": "俄罗斯的首都是？", "why": "记住这个对应关系：俄罗斯的首都是？ 莫斯科。"}, {"a": "赫尔辛基", "opts": ["曼谷", "华沙", "开罗", "赫尔辛基"], "q": "芬兰的首都是？", "why": "记住这个对应关系：芬兰的首都是？ 赫尔辛基。"}, {"a": "渥太华", "opts": ["哥本哈根", "堪培拉", "新加坡", "渥太华"], "q": "加拿大的首都是？", "why": "记住这个对应关系：加拿大的首都是？ 渥太华。"}, {"a": "吉隆坡", "opts": ["堪培拉", "新德里", "德黑兰", "吉隆坡"], "q": "马来西亚的首都是？", "why": "记住这个对应关系：马来西亚的首都是？ 吉隆坡。"}]};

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


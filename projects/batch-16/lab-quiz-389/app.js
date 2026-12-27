// 世界首都答题·趣味挑战挑战版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "吉隆坡", "opts": ["雅加达", "布宜诺斯艾利斯", "河内", "吉隆坡"], "q": "马来西亚的首都是？", "why": "记住这个对应关系：马来西亚的首都是？ 吉隆坡。"}, {"a": "新加坡", "opts": ["马德里", "墨西哥城", "首尔", "新加坡"], "q": "新加坡的首都是？", "why": "记住这个对应关系：新加坡的首都是？ 新加坡。"}, {"a": "巴格达", "opts": ["渥太华", "开罗", "马尼拉", "巴格达"], "q": "伊拉克的首都是？", "why": "记住这个对应关系：伊拉克的首都是？ 巴格达。"}, {"a": "斯德哥尔摩", "opts": ["东京", "巴格达", "安卡拉", "斯德哥尔摩"], "q": "瑞典的首都是？", "why": "记住这个对应关系：瑞典的首都是？ 斯德哥尔摩。"}, {"a": "安卡拉", "opts": ["雅加达", "马尼拉", "奥斯陆", "安卡拉"], "q": "土耳其的首都是？", "why": "记住这个对应关系：土耳其的首都是？ 安卡拉。"}, {"a": "巴黎", "opts": ["莫斯科", "伦敦", "安卡拉", "巴黎"], "q": "法国的首都是？", "why": "记住这个对应关系：法国的首都是？ 巴黎。"}, {"a": "东京", "opts": ["莫斯科", "雅加达", "圣地亚哥", "东京"], "q": "日本的首都是？", "why": "记住这个对应关系：日本的首都是？ 东京。"}, {"a": "伯尔尼", "opts": ["雅加达", "安卡拉", "惠灵顿", "伯尔尼"], "q": "瑞士的首都是？", "why": "记住这个对应关系：瑞士的首都是？ 伯尔尼。"}, {"a": "首尔", "opts": ["里斯本", "墨西哥城", "华沙", "首尔"], "q": "韩国的首都是？", "why": "记住这个对应关系：韩国的首都是？ 首尔。"}, {"a": "阿姆斯特丹", "opts": ["赫尔辛基", "吉隆坡", "奥斯陆", "阿姆斯特丹"], "q": "荷兰的首都是？", "why": "记住这个对应关系：荷兰的首都是？ 阿姆斯特丹。"}, {"a": "里斯本", "opts": ["雅加达", "曼谷", "首尔", "里斯本"], "q": "葡萄牙的首都是？", "why": "记住这个对应关系：葡萄牙的首都是？ 里斯本。"}]};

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


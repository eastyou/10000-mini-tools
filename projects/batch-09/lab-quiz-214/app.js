// 世界首都答题·标准问答进阶版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "伦敦", "opts": ["河内", "开罗", "圣地亚哥", "伦敦"], "q": "英国的首都是？", "why": "记住这个对应关系：英国的首都是？ 伦敦。"}, {"a": "首尔", "opts": ["伊斯兰堡", "维也纳", "惠灵顿", "首尔"], "q": "韩国的首都是？", "why": "记住这个对应关系：韩国的首都是？ 首尔。"}, {"a": "奥斯陆", "opts": ["墨西哥城", "安卡拉", "新德里", "奥斯陆"], "q": "挪威的首都是？", "why": "记住这个对应关系：挪威的首都是？ 奥斯陆。"}, {"a": "罗马", "opts": ["奥斯陆", "雅加达", "河内", "罗马"], "q": "意大利的首都是？", "why": "记住这个对应关系：意大利的首都是？ 罗马。"}, {"a": "东京", "opts": ["巴黎", "曼谷", "德黑兰", "东京"], "q": "日本的首都是？", "why": "记住这个对应关系：日本的首都是？ 东京。"}, {"a": "北京", "opts": ["吉隆坡", "华沙", "新加坡", "北京"], "q": "中国的首都是？", "why": "记住这个对应关系：中国的首都是？ 北京。"}, {"a": "堪培拉", "opts": ["安卡拉", "吉隆坡", "渥太华", "堪培拉"], "q": "澳大利亚的首都是？", "why": "记住这个对应关系：澳大利亚的首都是？ 堪培拉。"}, {"a": "新加坡", "opts": ["新德里", "东京", "华沙", "新加坡"], "q": "新加坡的首都是？", "why": "记住这个对应关系：新加坡的首都是？ 新加坡。"}, {"a": "巴格达", "opts": ["安卡拉", "巴黎", "渥太华", "巴格达"], "q": "伊拉克的首都是？", "why": "记住这个对应关系：伊拉克的首都是？ 巴格达。"}, {"a": "雅加达", "opts": ["新加坡", "新德里", "北京", "雅加达"], "q": "印度尼西亚的首都是？", "why": "记住这个对应关系：印度尼西亚的首都是？ 雅加达。"}]};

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


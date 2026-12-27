// 英语词汇·运动答题·快速抢答大师版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "跳舞", "opts": ["游泳", "跑步", "攀登", "跳舞"], "q": "“dance”的意思是？", "why": "记住这个对应关系：“dance”的意思是？ 跳舞。"}, {"a": "游泳", "opts": ["比赛", "瑜伽", "踢", "游泳"], "q": "“swim”的意思是？", "why": "记住这个对应关系：“swim”的意思是？ 游泳。"}, {"a": "自行车", "opts": ["跳舞", "体育馆", "拳击", "自行车"], "q": "“bike”的意思是？", "why": "记住这个对应关系：“bike”的意思是？ 自行车。"}, {"a": "教练", "opts": ["跳舞", "游泳", "滑雪", "教练"], "q": "“coach”的意思是？", "why": "记住这个对应关系：“coach”的意思是？ 教练。"}, {"a": "球", "opts": ["瑜伽", "教练", "自行车", "球"], "q": "“ball”的意思是？", "why": "记住这个对应关系：“ball”的意思是？ 球。"}, {"a": "跳", "opts": ["自行车", "体育馆", "滑雪", "跳"], "q": "“jump”的意思是？", "why": "记住这个对应关系：“jump”的意思是？ 跳。"}, {"a": "滑雪", "opts": ["跑步", "体育馆", "教练", "滑雪"], "q": "“ski”的意思是？", "why": "记住这个对应关系：“ski”的意思是？ 滑雪。"}, {"a": "拳击", "opts": ["跳", "体育馆", "跳舞", "拳击"], "q": "“box”的意思是？", "why": "记住这个对应关系：“box”的意思是？ 拳击。"}, {"a": "攀登", "opts": ["游泳", "体育馆", "球", "攀登"], "q": "“climb”的意思是？", "why": "记住这个对应关系：“climb”的意思是？ 攀登。"}, {"a": "瑜伽", "opts": ["游泳", "跳舞", "拳击", "瑜伽"], "q": "“yoga”的意思是？", "why": "记住这个对应关系：“yoga”的意思是？ 瑜伽。"}, {"a": "队伍", "opts": ["游泳", "踢", "滑雪", "队伍"], "q": "“team”的意思是？", "why": "记住这个对应关系：“team”的意思是？ 队伍。"}, {"a": "获胜", "opts": ["教练", "体育馆", "球", "获胜"], "q": "“win”的意思是？", "why": "记住这个对应关系：“win”的意思是？ 获胜。"}]};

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


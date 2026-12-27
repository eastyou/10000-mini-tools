// 英语词汇·运动答题·快速抢答挑战版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "体育馆", "opts": ["队伍", "游泳", "获胜", "体育馆"], "q": "“gym”的意思是？", "why": "记住这个对应关系：“gym”的意思是？ 体育馆。"}, {"a": "跳", "opts": ["自行车", "拳击", "队伍", "跳"], "q": "“jump”的意思是？", "why": "记住这个对应关系：“jump”的意思是？ 跳。"}, {"a": "拳击", "opts": ["跳", "队伍", "比赛", "拳击"], "q": "“box”的意思是？", "why": "记住这个对应关系：“box”的意思是？ 拳击。"}, {"a": "队伍", "opts": ["滑雪", "自行车", "拳击", "队伍"], "q": "“team”的意思是？", "why": "记住这个对应关系：“team”的意思是？ 队伍。"}, {"a": "跳舞", "opts": ["拳击", "踢", "自行车", "跳舞"], "q": "“dance”的意思是？", "why": "记住这个对应关系：“dance”的意思是？ 跳舞。"}, {"a": "自行车", "opts": ["跳舞", "球", "瑜伽", "自行车"], "q": "“bike”的意思是？", "why": "记住这个对应关系：“bike”的意思是？ 自行车。"}, {"a": "教练", "opts": ["跳", "自行车", "滑雪", "教练"], "q": "“coach”的意思是？", "why": "记住这个对应关系：“coach”的意思是？ 教练。"}, {"a": "跑步", "opts": ["获胜", "瑜伽", "攀登", "跑步"], "q": "“run”的意思是？", "why": "记住这个对应关系：“run”的意思是？ 跑步。"}, {"a": "游泳", "opts": ["跳舞", "自行车", "队伍", "游泳"], "q": "“swim”的意思是？", "why": "记住这个对应关系：“swim”的意思是？ 游泳。"}, {"a": "球", "opts": ["获胜", "踢", "游泳", "球"], "q": "“ball”的意思是？", "why": "记住这个对应关系：“ball”的意思是？ 球。"}, {"a": "攀登", "opts": ["队伍", "自行车", "球", "攀登"], "q": "“climb”的意思是？", "why": "记住这个对应关系：“climb”的意思是？ 攀登。"}]};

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


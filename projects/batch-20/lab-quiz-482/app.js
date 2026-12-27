// 英语词汇·旅行答题·趣味挑战大师版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "岛屿", "opts": ["城市", "机场", "护照", "岛屿"], "q": "“island”的意思是？", "why": "记住这个对应关系：“island”的意思是？ 岛屿。"}, {"a": "桥", "opts": ["车站", "机场", "城市", "桥"], "q": "“bridge”的意思是？", "why": "记住这个对应关系：“bridge”的意思是？ 桥。"}, {"a": "车站", "opts": ["相机", "护照", "海滩", "车站"], "q": "“station”的意思是？", "why": "记住这个对应关系：“station”的意思是？ 车站。"}, {"a": "旅程", "opts": ["护照", "海滩", "桥", "旅程"], "q": "“journey”的意思是？", "why": "记住这个对应关系：“journey”的意思是？ 旅程。"}, {"a": "护照", "opts": ["城市", "火车", "飞机", "护照"], "q": "“passport”的意思是？", "why": "记住这个对应关系：“passport”的意思是？ 护照。"}, {"a": "票", "opts": ["城市", "相机", "村庄", "票"], "q": "“ticket”的意思是？", "why": "记住这个对应关系：“ticket”的意思是？ 票。"}, {"a": "飞机", "opts": ["桥", "旅程", "岛屿", "飞机"], "q": "“plane”的意思是？", "why": "记住这个对应关系：“plane”的意思是？ 飞机。"}, {"a": "村庄", "opts": ["城市", "旅程", "桥", "村庄"], "q": "“village”的意思是？", "why": "记住这个对应关系：“village”的意思是？ 村庄。"}, {"a": "酒店", "opts": ["岛屿", "行李", "旅程", "酒店"], "q": "“hotel”的意思是？", "why": "记住这个对应关系：“hotel”的意思是？ 酒店。"}, {"a": "相机", "opts": ["护照", "向导", "桥", "相机"], "q": "“camera”的意思是？", "why": "记住这个对应关系：“camera”的意思是？ 相机。"}, {"a": "行李", "opts": ["旅程", "向导", "桥", "行李"], "q": "“luggage”的意思是？", "why": "记住这个对应关系：“luggage”的意思是？ 行李。"}, {"a": "城市", "opts": ["桥", "护照", "行李", "城市"], "q": "“city”的意思是？", "why": "记住这个对应关系：“city”的意思是？ 城市。"}]};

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


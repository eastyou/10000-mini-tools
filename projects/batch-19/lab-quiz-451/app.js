// 英语词汇·动物答题·错题巩固大师版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "熊猫", "opts": ["老虎", "狼", "熊", "熊猫"], "q": "“panda”的意思是？", "why": "记住这个对应关系：“panda”的意思是？ 熊猫。"}, {"a": "鹿", "opts": ["猴子", "兔子", "大象", "鹿"], "q": "“deer”的意思是？", "why": "记住这个对应关系：“deer”的意思是？ 鹿。"}, {"a": "老虎", "opts": ["大象", "熊猫", "马", "老虎"], "q": "“tiger”的意思是？", "why": "记住这个对应关系：“tiger”的意思是？ 老虎。"}, {"a": "猴子", "opts": ["鸟", "熊猫", "兔子", "猴子"], "q": "“monkey”的意思是？", "why": "记住这个对应关系：“monkey”的意思是？ 猴子。"}, {"a": "猫", "opts": ["熊", "熊猫", "鹿", "猫"], "q": "“cat”的意思是？", "why": "记住这个对应关系：“cat”的意思是？ 猫。"}, {"a": "鱼", "opts": ["狐狸", "鸟", "熊", "鱼"], "q": "“fish”的意思是？", "why": "记住这个对应关系：“fish”的意思是？ 鱼。"}, {"a": "蛇", "opts": ["鱼", "青蛙", "狐狸", "蛇"], "q": "“snake”的意思是？", "why": "记住这个对应关系：“snake”的意思是？ 蛇。"}, {"a": "狗", "opts": ["大象", "马", "狼", "狗"], "q": "“dog”的意思是？", "why": "记住这个对应关系：“dog”的意思是？ 狗。"}, {"a": "鸟", "opts": ["狼", "青蛙", "熊猫", "鸟"], "q": "“bird”的意思是？", "why": "记住这个对应关系：“bird”的意思是？ 鸟。"}, {"a": "马", "opts": ["老虎", "熊猫", "熊", "马"], "q": "“horse”的意思是？", "why": "记住这个对应关系：“horse”的意思是？ 马。"}, {"a": "大象", "opts": ["鱼", "马", "鹿", "大象"], "q": "“elephant”的意思是？", "why": "记住这个对应关系：“elephant”的意思是？ 大象。"}, {"a": "熊", "opts": ["鱼", "猫", "狐狸", "熊"], "q": "“bear”的意思是？", "why": "记住这个对应关系：“bear”的意思是？ 熊。"}]};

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


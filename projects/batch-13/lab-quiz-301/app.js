// 英语词汇·动物答题·标准问答挑战版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "马", "opts": ["青蛙", "狗", "蛇", "马"], "q": "“horse”的意思是？", "why": "记住这个对应关系：“horse”的意思是？ 马。"}, {"a": "狼", "opts": ["猴子", "鱼", "青蛙", "狼"], "q": "“wolf”的意思是？", "why": "记住这个对应关系：“wolf”的意思是？ 狼。"}, {"a": "鹿", "opts": ["狐狸", "狼", "兔子", "鹿"], "q": "“deer”的意思是？", "why": "记住这个对应关系：“deer”的意思是？ 鹿。"}, {"a": "猫", "opts": ["鸟", "鹿", "青蛙", "猫"], "q": "“cat”的意思是？", "why": "记住这个对应关系：“cat”的意思是？ 猫。"}, {"a": "鱼", "opts": ["猫", "熊猫", "狗", "鱼"], "q": "“fish”的意思是？", "why": "记住这个对应关系：“fish”的意思是？ 鱼。"}, {"a": "青蛙", "opts": ["鹿", "熊猫", "大象", "青蛙"], "q": "“frog”的意思是？", "why": "记住这个对应关系：“frog”的意思是？ 青蛙。"}, {"a": "大象", "opts": ["兔子", "蛇", "鹿", "大象"], "q": "“elephant”的意思是？", "why": "记住这个对应关系：“elephant”的意思是？ 大象。"}, {"a": "猴子", "opts": ["马", "鸟", "青蛙", "猴子"], "q": "“monkey”的意思是？", "why": "记住这个对应关系：“monkey”的意思是？ 猴子。"}, {"a": "鸟", "opts": ["青蛙", "大象", "狗", "鸟"], "q": "“bird”的意思是？", "why": "记住这个对应关系：“bird”的意思是？ 鸟。"}, {"a": "蛇", "opts": ["猴子", "兔子", "鸟", "蛇"], "q": "“snake”的意思是？", "why": "记住这个对应关系：“snake”的意思是？ 蛇。"}, {"a": "狗", "opts": ["蛇", "青蛙", "鸟", "狗"], "q": "“dog”的意思是？", "why": "记住这个对应关系：“dog”的意思是？ 狗。"}]};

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


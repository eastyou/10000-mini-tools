// 英语词汇·身体答题·错题巩固挑战版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "肩膀", "opts": ["腿", "心脏", "头发", "肩膀"], "q": "“shoulder”的意思是？", "why": "记住这个对应关系：“shoulder”的意思是？ 肩膀。"}, {"a": "鼻子", "opts": ["腿", "手臂", "脚", "鼻子"], "q": "“nose”的意思是？", "why": "记住这个对应关系：“nose”的意思是？ 鼻子。"}, {"a": "头", "opts": ["脖子", "手", "手指", "头"], "q": "“head”的意思是？", "why": "记住这个对应关系：“head”的意思是？ 头。"}, {"a": "眼睛", "opts": ["手指", "心脏", "腿", "眼睛"], "q": "“eye”的意思是？", "why": "记住这个对应关系：“eye”的意思是？ 眼睛。"}, {"a": "牙齿", "opts": ["耳朵", "眼睛", "脚", "牙齿"], "q": "“tooth”的意思是？", "why": "记住这个对应关系：“tooth”的意思是？ 牙齿。"}, {"a": "脖子", "opts": ["牙齿", "手指", "头发", "脖子"], "q": "“neck”的意思是？", "why": "记住这个对应关系：“neck”的意思是？ 脖子。"}, {"a": "头发", "opts": ["脖子", "手指", "肩膀", "头发"], "q": "“hair”的意思是？", "why": "记住这个对应关系：“hair”的意思是？ 头发。"}, {"a": "脚", "opts": ["膝盖", "鼻子", "腿", "脚"], "q": "“foot”的意思是？", "why": "记住这个对应关系：“foot”的意思是？ 脚。"}, {"a": "手", "opts": ["头", "脖子", "耳朵", "手"], "q": "“hand”的意思是？", "why": "记住这个对应关系：“hand”的意思是？ 手。"}, {"a": "膝盖", "opts": ["脖子", "心脏", "肩膀", "膝盖"], "q": "“knee”的意思是？", "why": "记住这个对应关系：“knee”的意思是？ 膝盖。"}, {"a": "心脏", "opts": ["嘴", "手指", "眼睛", "心脏"], "q": "“heart”的意思是？", "why": "记住这个对应关系：“heart”的意思是？ 心脏。"}]};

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


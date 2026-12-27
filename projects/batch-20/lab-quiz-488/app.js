// 化学元素符号答题·趣味挑战大师版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "Ca", "opts": ["Cl", "Ag", "Ne", "Ca"], "q": "元素“钙”的符号是？", "why": "记住这个对应关系：元素“钙”的符号是？ Ca。"}, {"a": "Na", "opts": ["Fe", "O", "Sn", "Na"], "q": "元素“钠”的符号是？", "why": "记住这个对应关系：元素“钠”的符号是？ Na。"}, {"a": "Mg", "opts": ["Co", "Ag", "Li", "Mg"], "q": "元素“镁”的符号是？", "why": "记住这个对应关系：元素“镁”的符号是？ Mg。"}, {"a": "I", "opts": ["Cu", "Ti", "S", "I"], "q": "元素“碘”的符号是？", "why": "记住这个对应关系：元素“碘”的符号是？ I。"}, {"a": "F", "opts": ["Mn", "P", "Ca", "F"], "q": "元素“氟”的符号是？", "why": "记住这个对应关系：元素“氟”的符号是？ F。"}, {"a": "Br", "opts": ["Ne", "K", "Au", "Br"], "q": "元素“溴”的符号是？", "why": "记住这个对应关系：元素“溴”的符号是？ Br。"}, {"a": "Au", "opts": ["Be", "Zn", "Ar", "Au"], "q": "元素“金”的符号是？", "why": "记住这个对应关系：元素“金”的符号是？ Au。"}, {"a": "Be", "opts": ["P", "Zn", "C", "Be"], "q": "元素“铍”的符号是？", "why": "记住这个对应关系：元素“铍”的符号是？ Be。"}, {"a": "Hg", "opts": ["Mg", "Be", "Sn", "Hg"], "q": "元素“汞”的符号是？", "why": "记住这个对应关系：元素“汞”的符号是？ Hg。"}, {"a": "Pb", "opts": ["Cl", "Li", "Ni", "Pb"], "q": "元素“铅”的符号是？", "why": "记住这个对应关系：元素“铅”的符号是？ Pb。"}, {"a": "Ag", "opts": ["I", "Ni", "C", "Ag"], "q": "元素“银”的符号是？", "why": "记住这个对应关系：元素“银”的符号是？ Ag。"}, {"a": "Ar", "opts": ["K", "W", "Ne", "Ar"], "q": "元素“氩”的符号是？", "why": "记住这个对应关系：元素“氩”的符号是？ Ar。"}]};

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


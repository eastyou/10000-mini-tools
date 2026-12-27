// 化学元素符号答题·错题巩固进阶版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "C", "opts": ["K", "Br", "Mn", "C"], "q": "元素“碳”的符号是？", "why": "记住这个对应关系：元素“碳”的符号是？ C。"}, {"a": "Ar", "opts": ["Ca", "Cu", "Li", "Ar"], "q": "元素“氩”的符号是？", "why": "记住这个对应关系：元素“氩”的符号是？ Ar。"}, {"a": "Ne", "opts": ["Cl", "Au", "Ar", "Ne"], "q": "元素“氖”的符号是？", "why": "记住这个对应关系：元素“氖”的符号是？ Ne。"}, {"a": "I", "opts": ["Sn", "W", "Ne", "I"], "q": "元素“碘”的符号是？", "why": "记住这个对应关系：元素“碘”的符号是？ I。"}, {"a": "Si", "opts": ["Zn", "Mn", "Ti", "Si"], "q": "元素“硅”的符号是？", "why": "记住这个对应关系：元素“硅”的符号是？ Si。"}, {"a": "K", "opts": ["Sn", "Hg", "Zn", "K"], "q": "元素“钾”的符号是？", "why": "记住这个对应关系：元素“钾”的符号是？ K。"}, {"a": "O", "opts": ["Li", "N", "Ag", "O"], "q": "元素“氧”的符号是？", "why": "记住这个对应关系：元素“氧”的符号是？ O。"}, {"a": "P", "opts": ["Zn", "Ag", "Mg", "P"], "q": "元素“磷”的符号是？", "why": "记住这个对应关系：元素“磷”的符号是？ P。"}, {"a": "Au", "opts": ["Ni", "Mg", "Ar", "Au"], "q": "元素“金”的符号是？", "why": "记住这个对应关系：元素“金”的符号是？ Au。"}, {"a": "Cr", "opts": ["O", "Ar", "Co", "Cr"], "q": "元素“铬”的符号是？", "why": "记住这个对应关系：元素“铬”的符号是？ Cr。"}]};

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


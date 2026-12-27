// 化学元素符号答题·快速抢答进阶版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "Ne", "opts": ["K", "C", "Pb", "Ne"], "q": "元素“氖”的符号是？", "why": "记住这个对应关系：元素“氖”的符号是？ Ne。"}, {"a": "B", "opts": ["Zn", "Au", "K", "B"], "q": "元素“硼”的符号是？", "why": "记住这个对应关系：元素“硼”的符号是？ B。"}, {"a": "Li", "opts": ["Be", "Br", "Cl", "Li"], "q": "元素“锂”的符号是？", "why": "记住这个对应关系：元素“锂”的符号是？ Li。"}, {"a": "Cl", "opts": ["H", "Li", "Mn", "Cl"], "q": "元素“氯”的符号是？", "why": "记住这个对应关系：元素“氯”的符号是？ Cl。"}, {"a": "Cr", "opts": ["Be", "Au", "C", "Cr"], "q": "元素“铬”的符号是？", "why": "记住这个对应关系：元素“铬”的符号是？ Cr。"}, {"a": "Au", "opts": ["Al", "Cl", "N", "Au"], "q": "元素“金”的符号是？", "why": "记住这个对应关系：元素“金”的符号是？ Au。"}, {"a": "H", "opts": ["S", "Be", "I", "H"], "q": "元素“氢”的符号是？", "why": "记住这个对应关系：元素“氢”的符号是？ H。"}, {"a": "N", "opts": ["H", "Pb", "B", "N"], "q": "元素“氮”的符号是？", "why": "记住这个对应关系：元素“氮”的符号是？ N。"}, {"a": "Be", "opts": ["Mn", "K", "Mg", "Be"], "q": "元素“铍”的符号是？", "why": "记住这个对应关系：元素“铍”的符号是？ Be。"}, {"a": "Na", "opts": ["Mn", "Ne", "B", "Na"], "q": "元素“钠”的符号是？", "why": "记住这个对应关系：元素“钠”的符号是？ Na。"}]};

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


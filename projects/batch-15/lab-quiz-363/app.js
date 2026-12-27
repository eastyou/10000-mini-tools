// 化学元素符号答题·错题巩固挑战版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "Zn", "opts": ["F", "N", "Mg", "Zn"], "q": "元素“锌”的符号是？", "why": "记住这个对应关系：元素“锌”的符号是？ Zn。"}, {"a": "Na", "opts": ["K", "Cl", "C", "Na"], "q": "元素“钠”的符号是？", "why": "记住这个对应关系：元素“钠”的符号是？ Na。"}, {"a": "Cl", "opts": ["Cu", "I", "N", "Cl"], "q": "元素“氯”的符号是？", "why": "记住这个对应关系：元素“氯”的符号是？ Cl。"}, {"a": "S", "opts": ["F", "Co", "N", "S"], "q": "元素“硫”的符号是？", "why": "记住这个对应关系：元素“硫”的符号是？ S。"}, {"a": "H", "opts": ["Cl", "Ne", "Li", "H"], "q": "元素“氢”的符号是？", "why": "记住这个对应关系：元素“氢”的符号是？ H。"}, {"a": "F", "opts": ["He", "Cr", "Be", "F"], "q": "元素“氟”的符号是？", "why": "记住这个对应关系：元素“氟”的符号是？ F。"}, {"a": "Hg", "opts": ["Ag", "Ti", "Mn", "Hg"], "q": "元素“汞”的符号是？", "why": "记住这个对应关系：元素“汞”的符号是？ Hg。"}, {"a": "He", "opts": ["P", "Mg", "Hg", "He"], "q": "元素“氦”的符号是？", "why": "记住这个对应关系：元素“氦”的符号是？ He。"}, {"a": "C", "opts": ["Pb", "Ti", "N", "C"], "q": "元素“碳”的符号是？", "why": "记住这个对应关系：元素“碳”的符号是？ C。"}, {"a": "Au", "opts": ["Br", "Zn", "Hg", "Au"], "q": "元素“金”的符号是？", "why": "记住这个对应关系：元素“金”的符号是？ Au。"}, {"a": "Pb", "opts": ["P", "Ni", "Li", "Pb"], "q": "元素“铅”的符号是？", "why": "记住这个对应关系：元素“铅”的符号是？ Pb。"}]};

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


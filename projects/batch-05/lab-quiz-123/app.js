// 元素名称反查答题·标准问答基础版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "钨", "opts": ["磷", "溴", "碳", "钨"], "q": "符号“W”代表的元素是？", "why": "记住这个对应关系：符号“W”代表的元素是？ 钨。"}, {"a": "锡", "opts": ["硼", "钠", "氧", "锡"], "q": "符号“Sn”代表的元素是？", "why": "记住这个对应关系：符号“Sn”代表的元素是？ 锡。"}, {"a": "碘", "opts": ["锌", "钨", "碳", "碘"], "q": "符号“I”代表的元素是？", "why": "记住这个对应关系：符号“I”代表的元素是？ 碘。"}, {"a": "铝", "opts": ["钠", "铍", "氖", "铝"], "q": "符号“Al”代表的元素是？", "why": "记住这个对应关系：符号“Al”代表的元素是？ 铝。"}, {"a": "钛", "opts": ["氯", "氦", "氟", "钛"], "q": "符号“Ti”代表的元素是？", "why": "记住这个对应关系：符号“Ti”代表的元素是？ 钛。"}, {"a": "氢", "opts": ["银", "氟", "氖", "氢"], "q": "符号“H”代表的元素是？", "why": "记住这个对应关系：符号“H”代表的元素是？ 氢。"}, {"a": "镍", "opts": ["氮", "磷", "钛", "镍"], "q": "符号“Ni”代表的元素是？", "why": "记住这个对应关系：符号“Ni”代表的元素是？ 镍。"}, {"a": "硅", "opts": ["氖", "碘", "硼", "硅"], "q": "符号“Si”代表的元素是？", "why": "记住这个对应关系：符号“Si”代表的元素是？ 硅。"}, {"a": "钾", "opts": ["锰", "钠", "镁", "钾"], "q": "符号“K”代表的元素是？", "why": "记住这个对应关系：符号“K”代表的元素是？ 钾。"}]};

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


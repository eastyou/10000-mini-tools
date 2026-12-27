// 元素名称反查答题·错题巩固挑战版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "铬", "opts": ["金", "汞", "溴", "铬"], "q": "符号“Cr”代表的元素是？", "why": "记住这个对应关系：符号“Cr”代表的元素是？ 铬。"}, {"a": "氖", "opts": ["镁", "钾", "氢", "氖"], "q": "符号“Ne”代表的元素是？", "why": "记住这个对应关系：符号“Ne”代表的元素是？ 氖。"}, {"a": "溴", "opts": ["锰", "镁", "氧", "溴"], "q": "符号“Br”代表的元素是？", "why": "记住这个对应关系：符号“Br”代表的元素是？ 溴。"}, {"a": "碳", "opts": ["氯", "钙", "氖", "碳"], "q": "符号“C”代表的元素是？", "why": "记住这个对应关系：符号“C”代表的元素是？ 碳。"}, {"a": "汞", "opts": ["硼", "碘", "镁", "汞"], "q": "符号“Hg”代表的元素是？", "why": "记住这个对应关系：符号“Hg”代表的元素是？ 汞。"}, {"a": "硼", "opts": ["硫", "铬", "铍", "硼"], "q": "符号“B”代表的元素是？", "why": "记住这个对应关系：符号“B”代表的元素是？ 硼。"}, {"a": "氦", "opts": ["氩", "碘", "钙", "氦"], "q": "符号“He”代表的元素是？", "why": "记住这个对应关系：符号“He”代表的元素是？ 氦。"}, {"a": "锡", "opts": ["锌", "氦", "氟", "锡"], "q": "符号“Sn”代表的元素是？", "why": "记住这个对应关系：符号“Sn”代表的元素是？ 锡。"}, {"a": "硫", "opts": ["锌", "银", "溴", "硫"], "q": "符号“S”代表的元素是？", "why": "记住这个对应关系：符号“S”代表的元素是？ 硫。"}, {"a": "镍", "opts": ["磷", "硅", "氟", "镍"], "q": "符号“Ni”代表的元素是？", "why": "记住这个对应关系：符号“Ni”代表的元素是？ 镍。"}, {"a": "锰", "opts": ["镍", "汞", "锌", "锰"], "q": "符号“Mn”代表的元素是？", "why": "记住这个对应关系：符号“Mn”代表的元素是？ 锰。"}]};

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


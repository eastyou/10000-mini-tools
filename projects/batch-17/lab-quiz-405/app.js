// 英语词汇·身体答题·标准问答大师版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "心脏", "opts": ["手", "耳朵", "鼻子", "心脏"], "q": "“heart”的意思是？", "why": "记住这个对应关系：“heart”的意思是？ 心脏。"}, {"a": "眼睛", "opts": ["腿", "头", "牙齿", "眼睛"], "q": "“eye”的意思是？", "why": "记住这个对应关系：“eye”的意思是？ 眼睛。"}, {"a": "肩膀", "opts": ["手", "嘴", "脖子", "肩膀"], "q": "“shoulder”的意思是？", "why": "记住这个对应关系：“shoulder”的意思是？ 肩膀。"}, {"a": "手", "opts": ["嘴", "肩膀", "眼睛", "手"], "q": "“hand”的意思是？", "why": "记住这个对应关系：“hand”的意思是？ 手。"}, {"a": "头", "opts": ["头发", "手指", "牙齿", "头"], "q": "“head”的意思是？", "why": "记住这个对应关系：“head”的意思是？ 头。"}, {"a": "手臂", "opts": ["脚", "膝盖", "头发", "手臂"], "q": "“arm”的意思是？", "why": "记住这个对应关系：“arm”的意思是？ 手臂。"}, {"a": "耳朵", "opts": ["腿", "心脏", "手指", "耳朵"], "q": "“ear”的意思是？", "why": "记住这个对应关系：“ear”的意思是？ 耳朵。"}, {"a": "鼻子", "opts": ["牙齿", "头", "膝盖", "鼻子"], "q": "“nose”的意思是？", "why": "记住这个对应关系：“nose”的意思是？ 鼻子。"}, {"a": "膝盖", "opts": ["脚", "眼睛", "脖子", "膝盖"], "q": "“knee”的意思是？", "why": "记住这个对应关系：“knee”的意思是？ 膝盖。"}, {"a": "手指", "opts": ["头发", "腿", "眼睛", "手指"], "q": "“finger”的意思是？", "why": "记住这个对应关系：“finger”的意思是？ 手指。"}, {"a": "牙齿", "opts": ["腿", "嘴", "手指", "牙齿"], "q": "“tooth”的意思是？", "why": "记住这个对应关系：“tooth”的意思是？ 牙齿。"}, {"a": "脚", "opts": ["头", "眼睛", "头发", "脚"], "q": "“foot”的意思是？", "why": "记住这个对应关系：“foot”的意思是？ 脚。"}]};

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


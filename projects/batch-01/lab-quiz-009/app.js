// 英语词汇·颜色形状答题·标准问答入门版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "圆形", "opts": ["黄色", "坚硬的", "黑暗的", "圆形"], "q": "“circle”的意思是？", "why": "记住这个对应关系：“circle”的意思是？ 圆形。"}, {"a": "小的", "opts": ["三角形", "线条", "大的", "小的"], "q": "“small”的意思是？", "why": "记住这个对应关系：“small”的意思是？ 小的。"}, {"a": "正方形", "opts": ["绿色", "柔软的", "线条", "正方形"], "q": "“square”的意思是？", "why": "记住这个对应关系：“square”的意思是？ 正方形。"}, {"a": "明亮的", "opts": ["线条", "坚硬的", "小的", "明亮的"], "q": "“bright”的意思是？", "why": "记住这个对应关系：“bright”的意思是？ 明亮的。"}, {"a": "绿色", "opts": ["小的", "三角形", "黄色", "绿色"], "q": "“green”的意思是？", "why": "记住这个对应关系：“green”的意思是？ 绿色。"}, {"a": "三角形", "opts": ["圆形", "坚硬的", "黑暗的", "三角形"], "q": "“triangle”的意思是？", "why": "记住这个对应关系：“triangle”的意思是？ 三角形。"}, {"a": "大的", "opts": ["绿色", "红色", "圆的", "大的"], "q": "“big”的意思是？", "why": "记住这个对应关系：“big”的意思是？ 大的。"}, {"a": "黄色", "opts": ["柔软的", "紫色", "红色", "黄色"], "q": "“yellow”的意思是？", "why": "记住这个对应关系：“yellow”的意思是？ 黄色。"}]};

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


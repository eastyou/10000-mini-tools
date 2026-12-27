// 英语词汇·学校答题·错题巩固大师版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "课程", "opts": ["学生", "书桌", "作业", "课程"], "q": "“lesson”的意思是？", "why": "记住这个对应关系：“lesson”的意思是？ 课程。"}, {"a": "尺子", "opts": ["课程", "书包", "钢笔", "尺子"], "q": "“ruler”的意思是？", "why": "记住这个对应关系：“ruler”的意思是？ 尺子。"}, {"a": "图书馆", "opts": ["书包", "老师", "问题", "图书馆"], "q": "“library”的意思是？", "why": "记住这个对应关系：“library”的意思是？ 图书馆。"}, {"a": "班级", "opts": ["书", "课程", "图书馆", "班级"], "q": "“class”的意思是？", "why": "记住这个对应关系：“class”的意思是？ 班级。"}, {"a": "问题", "opts": ["地图", "班级", "书包", "问题"], "q": "“question”的意思是？", "why": "记住这个对应关系：“question”的意思是？ 问题。"}, {"a": "椅子", "opts": ["课程", "钢笔", "学生", "椅子"], "q": "“chair”的意思是？", "why": "记住这个对应关系：“chair”的意思是？ 椅子。"}, {"a": "老师", "opts": ["图书馆", "钢笔", "椅子", "老师"], "q": "“teacher”的意思是？", "why": "记住这个对应关系：“teacher”的意思是？ 老师。"}, {"a": "学生", "opts": ["书包", "作业", "班级", "学生"], "q": "“student”的意思是？", "why": "记住这个对应关系：“student”的意思是？ 学生。"}, {"a": "铅笔", "opts": ["作业", "学生", "图书馆", "铅笔"], "q": "“pencil”的意思是？", "why": "记住这个对应关系：“pencil”的意思是？ 铅笔。"}, {"a": "钢笔", "opts": ["图书馆", "考试", "书桌", "钢笔"], "q": "“pen”的意思是？", "why": "记住这个对应关系：“pen”的意思是？ 钢笔。"}, {"a": "地图", "opts": ["书桌", "椅子", "铅笔", "地图"], "q": "“map”的意思是？", "why": "记住这个对应关系：“map”的意思是？ 地图。"}, {"a": "考试", "opts": ["作业", "课程", "问题", "考试"], "q": "“exam”的意思是？", "why": "记住这个对应关系：“exam”的意思是？ 考试。"}]};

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


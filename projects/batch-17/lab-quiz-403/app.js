// 英语词汇·学校答题·标准问答大师版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "尺子", "opts": ["课程", "书", "书桌", "尺子"], "q": "“ruler”的意思是？", "why": "记住这个对应关系：“ruler”的意思是？ 尺子。"}, {"a": "铅笔", "opts": ["椅子", "班级", "尺子", "铅笔"], "q": "“pencil”的意思是？", "why": "记住这个对应关系：“pencil”的意思是？ 铅笔。"}, {"a": "课程", "opts": ["书包", "书", "书桌", "课程"], "q": "“lesson”的意思是？", "why": "记住这个对应关系：“lesson”的意思是？ 课程。"}, {"a": "班级", "opts": ["钢笔", "图书馆", "书桌", "班级"], "q": "“class”的意思是？", "why": "记住这个对应关系：“class”的意思是？ 班级。"}, {"a": "问题", "opts": ["学生", "钢笔", "尺子", "问题"], "q": "“question”的意思是？", "why": "记住这个对应关系：“question”的意思是？ 问题。"}, {"a": "地图", "opts": ["钢笔", "图书馆", "老师", "地图"], "q": "“map”的意思是？", "why": "记住这个对应关系：“map”的意思是？ 地图。"}, {"a": "钢笔", "opts": ["图书馆", "考试", "问题", "钢笔"], "q": "“pen”的意思是？", "why": "记住这个对应关系：“pen”的意思是？ 钢笔。"}, {"a": "学生", "opts": ["图书馆", "尺子", "地图", "学生"], "q": "“student”的意思是？", "why": "记住这个对应关系：“student”的意思是？ 学生。"}, {"a": "书", "opts": ["学生", "课程", "尺子", "书"], "q": "“book”的意思是？", "why": "记住这个对应关系：“book”的意思是？ 书。"}, {"a": "考试", "opts": ["学生", "地图", "老师", "考试"], "q": "“exam”的意思是？", "why": "记住这个对应关系：“exam”的意思是？ 考试。"}, {"a": "椅子", "opts": ["图书馆", "考试", "书", "椅子"], "q": "“chair”的意思是？", "why": "记住这个对应关系：“chair”的意思是？ 椅子。"}, {"a": "作业", "opts": ["老师", "课程", "钢笔", "作业"], "q": "“homework”的意思是？", "why": "记住这个对应关系：“homework”的意思是？ 作业。"}]};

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


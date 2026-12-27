// 体育常识答题·错题巩固大师版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "自由泳", "opts": ["英国", "4年", "5人", "自由泳"], "q": "游泳中速度最快的泳姿？", "why": "记住这个对应关系：游泳中速度最快的泳姿？ 自由泳。"}, {"a": "英国", "opts": ["许海峰", "21分", "自由泳", "英国"], "q": "乒乓球起源于哪个国家？", "why": "记住这个对应关系：乒乓球起源于哪个国家？ 英国。"}, {"a": "5人", "opts": ["4年", "4项", "4年", "5人"], "q": "篮球比赛每队上场人数？", "why": "记住这个对应关系：篮球比赛每队上场人数？ 5人。"}, {"a": "6人", "opts": ["42公里", "21分", "英国", "6人"], "q": "排球比赛中每队上场人数？", "why": "记住这个对应关系：排球比赛中每队上场人数？ 6人。"}, {"a": "4年", "opts": ["42公里", "5人", "英国", "4年"], "q": "冬季奥运会几年举办一次？", "why": "记住这个对应关系：冬季奥运会几年举办一次？ 4年。"}, {"a": "许海峰", "opts": ["19道", "5人", "英国", "许海峰"], "q": "中国第一个奥运冠军？", "why": "记住这个对应关系：中国第一个奥运冠军？ 许海峰。"}, {"a": "4年", "opts": ["自由泳", "21分", "希腊", "4年"], "q": "足球世界杯几年举办一次？", "why": "记住这个对应关系：足球世界杯几年举办一次？ 4年。"}, {"a": "希腊", "opts": ["4年", "4年", "自由泳", "希腊"], "q": "奥运会起源于哪个国家？", "why": "记住这个对应关系：奥运会起源于哪个国家？ 希腊。"}, {"a": "42公里", "opts": ["自由泳", "希腊", "4年", "42公里"], "q": "马拉松全程约多少公里？", "why": "记住这个对应关系：马拉松全程约多少公里？ 42公里。"}, {"a": "21分", "opts": ["5人", "4年", "4项", "21分"], "q": "羽毛球比赛中一局通常打到多少分？", "why": "记住这个对应关系：羽毛球比赛中一局通常打到多少分？ 21分。"}, {"a": "19道", "opts": ["4年", "42公里", "4项", "19道"], "q": "围棋棋盘纵横各多少道？", "why": "记住这个对应关系：围棋棋盘纵横各多少道？ 19道。"}, {"a": "4项", "opts": ["6人", "许海峰", "42公里", "4项"], "q": "网球大满贯有几项赛事？", "why": "记住这个对应关系：网球大满贯有几项赛事？ 4项。"}]};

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


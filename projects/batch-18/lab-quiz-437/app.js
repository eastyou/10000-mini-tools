// 英语词汇·科技答题·快速抢答大师版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "打印机", "opts": ["电池", "电脑", "键盘", "打印机"], "q": "“printer”的意思是？", "why": "记住这个对应关系：“printer”的意思是？ 打印机。"}, {"a": "代码", "opts": ["打印机", "鼠标", "电池", "代码"], "q": "“code”的意思是？", "why": "记住这个对应关系：“code”的意思是？ 代码。"}, {"a": "电子邮件", "opts": ["密码", "打印机", "代码", "电子邮件"], "q": "“email”的意思是？", "why": "记住这个对应关系：“email”的意思是？ 电子邮件。"}, {"a": "电池", "opts": ["电子邮件", "打印机", "鼠标", "电池"], "q": "“battery”的意思是？", "why": "记住这个对应关系：“battery”的意思是？ 电池。"}, {"a": "键盘", "opts": ["电子邮件", "电脑", "屏幕", "键盘"], "q": "“keyboard”的意思是？", "why": "记住这个对应关系：“keyboard”的意思是？ 键盘。"}, {"a": "鼠标", "opts": ["打印机", "手机", "网站", "鼠标"], "q": "“mouse”的意思是？", "why": "记住这个对应关系：“mouse”的意思是？ 鼠标。"}, {"a": "电脑", "opts": ["电池", "数据", "屏幕", "电脑"], "q": "“computer”的意思是？", "why": "记住这个对应关系：“computer”的意思是？ 电脑。"}, {"a": "软件", "opts": ["代码", "键盘", "打印机", "软件"], "q": "“software”的意思是？", "why": "记住这个对应关系：“software”的意思是？ 软件。"}, {"a": "屏幕", "opts": ["互联网", "密码", "打印机", "屏幕"], "q": "“screen”的意思是？", "why": "记住这个对应关系：“screen”的意思是？ 屏幕。"}, {"a": "手机", "opts": ["鼠标", "电子邮件", "摄像头", "手机"], "q": "“phone”的意思是？", "why": "记住这个对应关系：“phone”的意思是？ 手机。"}, {"a": "摄像头", "opts": ["互联网", "软件", "电子邮件", "摄像头"], "q": "“camera”的意思是？", "why": "记住这个对应关系：“camera”的意思是？ 摄像头。"}, {"a": "密码", "opts": ["电子邮件", "打印机", "屏幕", "密码"], "q": "“password”的意思是？", "why": "记住这个对应关系：“password”的意思是？ 密码。"}]};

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


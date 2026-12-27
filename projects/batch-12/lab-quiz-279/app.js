// 英语词汇·家庭答题·趣味挑战进阶版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "家庭", "opts": ["婴儿", "奶奶", "窗户", "家庭"], "q": "“family”的意思是？", "why": "记住这个对应关系：“family”的意思是？ 家庭。"}, {"a": "厨房", "opts": ["父亲", "叔叔", "婴儿", "厨房"], "q": "“kitchen”的意思是？", "why": "记住这个对应关系：“kitchen”的意思是？ 厨房。"}, {"a": "门", "opts": ["哥哥", "厨房", "花园", "门"], "q": "“door”的意思是？", "why": "记住这个对应关系：“door”的意思是？ 门。"}, {"a": "窗户", "opts": ["厨房", "哥哥", "表亲", "窗户"], "q": "“window”的意思是？", "why": "记住这个对应关系：“window”的意思是？ 窗户。"}, {"a": "阿姨", "opts": ["婴儿", "表亲", "爷爷", "阿姨"], "q": "“aunt”的意思是？", "why": "记住这个对应关系：“aunt”的意思是？ 阿姨。"}, {"a": "哥哥", "opts": ["窗户", "爷爷", "厨房", "哥哥"], "q": "“brother”的意思是？", "why": "记住这个对应关系：“brother”的意思是？ 哥哥。"}, {"a": "姐姐", "opts": ["叔叔", "阿姨", "爷爷", "姐姐"], "q": "“sister”的意思是？", "why": "记住这个对应关系：“sister”的意思是？ 姐姐。"}, {"a": "爷爷", "opts": ["家", "花园", "阿姨", "爷爷"], "q": "“grandpa”的意思是？", "why": "记住这个对应关系：“grandpa”的意思是？ 爷爷。"}, {"a": "家", "opts": ["花园", "门", "家庭", "家"], "q": "“home”的意思是？", "why": "记住这个对应关系：“home”的意思是？ 家。"}, {"a": "表亲", "opts": ["家", "厨房", "母亲", "表亲"], "q": "“cousin”的意思是？", "why": "记住这个对应关系：“cousin”的意思是？ 表亲。"}]};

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


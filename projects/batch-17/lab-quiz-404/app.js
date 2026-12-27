// 英语词汇·家庭答题·标准问答大师版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "姐姐", "opts": ["哥哥", "爷爷", "家", "姐姐"], "q": "“sister”的意思是？", "why": "记住这个对应关系：“sister”的意思是？ 姐姐。"}, {"a": "叔叔", "opts": ["家庭", "阿姨", "奶奶", "叔叔"], "q": "“uncle”的意思是？", "why": "记住这个对应关系：“uncle”的意思是？ 叔叔。"}, {"a": "爷爷", "opts": ["姐姐", "叔叔", "表亲", "爷爷"], "q": "“grandpa”的意思是？", "why": "记住这个对应关系：“grandpa”的意思是？ 爷爷。"}, {"a": "奶奶", "opts": ["叔叔", "哥哥", "父亲", "奶奶"], "q": "“grandma”的意思是？", "why": "记住这个对应关系：“grandma”的意思是？ 奶奶。"}, {"a": "家庭", "opts": ["厨房", "阿姨", "奶奶", "家庭"], "q": "“family”的意思是？", "why": "记住这个对应关系：“family”的意思是？ 家庭。"}, {"a": "表亲", "opts": ["窗户", "家", "婴儿", "表亲"], "q": "“cousin”的意思是？", "why": "记住这个对应关系：“cousin”的意思是？ 表亲。"}, {"a": "母亲", "opts": ["哥哥", "阿姨", "爷爷", "母亲"], "q": "“mother”的意思是？", "why": "记住这个对应关系：“mother”的意思是？ 母亲。"}, {"a": "窗户", "opts": ["阿姨", "姐姐", "母亲", "窗户"], "q": "“window”的意思是？", "why": "记住这个对应关系：“window”的意思是？ 窗户。"}, {"a": "厨房", "opts": ["花园", "父亲", "母亲", "厨房"], "q": "“kitchen”的意思是？", "why": "记住这个对应关系：“kitchen”的意思是？ 厨房。"}, {"a": "门", "opts": ["奶奶", "家庭", "父亲", "门"], "q": "“door”的意思是？", "why": "记住这个对应关系：“door”的意思是？ 门。"}, {"a": "花园", "opts": ["表亲", "家", "婴儿", "花园"], "q": "“garden”的意思是？", "why": "记住这个对应关系：“garden”的意思是？ 花园。"}, {"a": "哥哥", "opts": ["婴儿", "表亲", "门", "哥哥"], "q": "“brother”的意思是？", "why": "记住这个对应关系：“brother”的意思是？ 哥哥。"}]};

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


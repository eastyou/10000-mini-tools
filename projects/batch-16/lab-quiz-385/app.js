// 英语词汇·职业答题·趣味挑战挑战版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "演员", "opts": ["歌手", "护士", "科学家", "演员"], "q": "“actor”的意思是？", "why": "记住这个对应关系：“actor”的意思是？ 演员。"}, {"a": "科学家", "opts": ["医生", "厨师", "作家", "科学家"], "q": "“scientist”的意思是？", "why": "记住这个对应关系：“scientist”的意思是？ 科学家。"}, {"a": "警察", "opts": ["科学家", "理发师", "面包师", "警察"], "q": "“police”的意思是？", "why": "记住这个对应关系：“police”的意思是？ 警察。"}, {"a": "理发师", "opts": ["农民", "法官", "工程师", "理发师"], "q": "“barber”的意思是？", "why": "记住这个对应关系：“barber”的意思是？ 理发师。"}, {"a": "法官", "opts": ["警察", "作家", "护士", "法官"], "q": "“judge”的意思是？", "why": "记住这个对应关系：“judge”的意思是？ 法官。"}, {"a": "作家", "opts": ["警察", "医生", "科学家", "作家"], "q": "“writer”的意思是？", "why": "记住这个对应关系：“writer”的意思是？ 作家。"}, {"a": "画家", "opts": ["理发师", "飞行员", "护士", "画家"], "q": "“painter”的意思是？", "why": "记住这个对应关系：“painter”的意思是？ 画家。"}, {"a": "护士", "opts": ["飞行员", "演员", "法官", "护士"], "q": "“nurse”的意思是？", "why": "记住这个对应关系：“nurse”的意思是？ 护士。"}, {"a": "司机", "opts": ["农民", "法官", "作家", "司机"], "q": "“driver”的意思是？", "why": "记住这个对应关系：“driver”的意思是？ 司机。"}, {"a": "歌手", "opts": ["飞行员", "法官", "科学家", "歌手"], "q": "“singer”的意思是？", "why": "记住这个对应关系：“singer”的意思是？ 歌手。"}, {"a": "工程师", "opts": ["医生", "理发师", "护士", "工程师"], "q": "“engineer”的意思是？", "why": "记住这个对应关系：“engineer”的意思是？ 工程师。"}]};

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


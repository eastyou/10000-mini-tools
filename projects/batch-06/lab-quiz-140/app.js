// 中国省会答题·快速抢答基础版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "沈阳", "opts": ["台北", "呼和浩特", "成都", "沈阳"], "q": "辽宁的省会（首府）是？", "why": "记住这个对应关系：辽宁的省会（首府）是？ 沈阳。"}, {"a": "台北", "opts": ["郑州", "昆明", "合肥", "台北"], "q": "台湾的省会（首府）是？", "why": "记住这个对应关系：台湾的省会（首府）是？ 台北。"}, {"a": "南昌", "opts": ["南京", "银川", "长春", "南昌"], "q": "江西的省会（首府）是？", "why": "记住这个对应关系：江西的省会（首府）是？ 南昌。"}, {"a": "太原", "opts": ["石家庄", "福州", "兰州", "太原"], "q": "山西的省会（首府）是？", "why": "记住这个对应关系：山西的省会（首府）是？ 太原。"}, {"a": "武汉", "opts": ["乌鲁木齐", "太原", "杭州", "武汉"], "q": "湖北的省会（首府）是？", "why": "记住这个对应关系：湖北的省会（首府）是？ 武汉。"}, {"a": "福州", "opts": ["济南", "武汉", "沈阳", "福州"], "q": "福建的省会（首府）是？", "why": "记住这个对应关系：福建的省会（首府）是？ 福州。"}, {"a": "贵阳", "opts": ["太原", "济南", "成都", "贵阳"], "q": "贵州的省会（首府）是？", "why": "记住这个对应关系：贵州的省会（首府）是？ 贵阳。"}, {"a": "昆明", "opts": ["长春", "海口", "福州", "昆明"], "q": "云南的省会（首府）是？", "why": "记住这个对应关系：云南的省会（首府）是？ 昆明。"}, {"a": "广州", "opts": ["武汉", "南宁", "兰州", "广州"], "q": "广东的省会（首府）是？", "why": "记住这个对应关系：广东的省会（首府）是？ 广州。"}]};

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


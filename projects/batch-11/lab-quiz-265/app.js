// 中国省会答题·错题巩固进阶版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "郑州", "opts": ["石家庄", "台北", "乌鲁木齐", "郑州"], "q": "河南的省会（首府）是？", "why": "记住这个对应关系：河南的省会（首府）是？ 郑州。"}, {"a": "南昌", "opts": ["乌鲁木齐", "太原", "长春", "南昌"], "q": "江西的省会（首府）是？", "why": "记住这个对应关系：江西的省会（首府）是？ 南昌。"}, {"a": "成都", "opts": ["哈尔滨", "石家庄", "贵阳", "成都"], "q": "四川的省会（首府）是？", "why": "记住这个对应关系：四川的省会（首府）是？ 成都。"}, {"a": "昆明", "opts": ["贵阳", "银川", "南京", "昆明"], "q": "云南的省会（首府）是？", "why": "记住这个对应关系：云南的省会（首府）是？ 昆明。"}, {"a": "海口", "opts": ["长春", "台北", "成都", "海口"], "q": "海南的省会（首府）是？", "why": "记住这个对应关系：海南的省会（首府）是？ 海口。"}, {"a": "福州", "opts": ["郑州", "西宁", "哈尔滨", "福州"], "q": "福建的省会（首府）是？", "why": "记住这个对应关系：福建的省会（首府）是？ 福州。"}, {"a": "台北", "opts": ["西宁", "银川", "南京", "台北"], "q": "台湾的省会（首府）是？", "why": "记住这个对应关系：台湾的省会（首府）是？ 台北。"}, {"a": "广州", "opts": ["长沙", "呼和浩特", "南京", "广州"], "q": "广东的省会（首府）是？", "why": "记住这个对应关系：广东的省会（首府）是？ 广州。"}, {"a": "长春", "opts": ["兰州", "南京", "杭州", "长春"], "q": "吉林的省会（首府）是？", "why": "记住这个对应关系：吉林的省会（首府）是？ 长春。"}, {"a": "沈阳", "opts": ["南京", "济南", "乌鲁木齐", "沈阳"], "q": "辽宁的省会（首府）是？", "why": "记住这个对应关系：辽宁的省会（首府）是？ 沈阳。"}]};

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


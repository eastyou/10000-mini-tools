// 中国省会答题·标准问答进阶版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "长春", "opts": ["郑州", "台北", "石家庄", "长春"], "q": "吉林的省会（首府）是？", "why": "记住这个对应关系：吉林的省会（首府）是？ 长春。"}, {"a": "武汉", "opts": ["台北", "呼和浩特", "哈尔滨", "武汉"], "q": "湖北的省会（首府）是？", "why": "记住这个对应关系：湖北的省会（首府）是？ 武汉。"}, {"a": "兰州", "opts": ["长沙", "济南", "银川", "兰州"], "q": "甘肃的省会（首府）是？", "why": "记住这个对应关系：甘肃的省会（首府）是？ 兰州。"}, {"a": "成都", "opts": ["太原", "福州", "广州", "成都"], "q": "四川的省会（首府）是？", "why": "记住这个对应关系：四川的省会（首府）是？ 成都。"}, {"a": "太原", "opts": ["海口", "呼和浩特", "广州", "太原"], "q": "山西的省会（首府）是？", "why": "记住这个对应关系：山西的省会（首府）是？ 太原。"}, {"a": "郑州", "opts": ["兰州", "太原", "武汉", "郑州"], "q": "河南的省会（首府）是？", "why": "记住这个对应关系：河南的省会（首府）是？ 郑州。"}, {"a": "昆明", "opts": ["合肥", "南京", "石家庄", "昆明"], "q": "云南的省会（首府）是？", "why": "记住这个对应关系：云南的省会（首府）是？ 昆明。"}, {"a": "乌鲁木齐", "opts": ["郑州", "拉萨", "西安", "乌鲁木齐"], "q": "新疆的省会（首府）是？", "why": "记住这个对应关系：新疆的省会（首府）是？ 乌鲁木齐。"}, {"a": "呼和浩特", "opts": ["兰州", "拉萨", "太原", "呼和浩特"], "q": "内蒙古的省会（首府）是？", "why": "记住这个对应关系：内蒙古的省会（首府）是？ 呼和浩特。"}, {"a": "西安", "opts": ["太原", "福州", "银川", "西安"], "q": "陕西的省会（首府）是？", "why": "记住这个对应关系：陕西的省会（首府）是？ 西安。"}]};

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


// 中国省会答题·快速抢答进阶版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "贵阳", "opts": ["西宁", "西安", "郑州", "贵阳"], "q": "贵州的省会（首府）是？", "why": "记住这个对应关系：贵州的省会（首府）是？ 贵阳。"}, {"a": "海口", "opts": ["杭州", "乌鲁木齐", "昆明", "海口"], "q": "海南的省会（首府）是？", "why": "记住这个对应关系：海南的省会（首府）是？ 海口。"}, {"a": "拉萨", "opts": ["长沙", "昆明", "南昌", "拉萨"], "q": "西藏的省会（首府）是？", "why": "记住这个对应关系：西藏的省会（首府）是？ 拉萨。"}, {"a": "沈阳", "opts": ["南昌", "长春", "银川", "沈阳"], "q": "辽宁的省会（首府）是？", "why": "记住这个对应关系：辽宁的省会（首府）是？ 沈阳。"}, {"a": "合肥", "opts": ["石家庄", "杭州", "太原", "合肥"], "q": "安徽的省会（首府）是？", "why": "记住这个对应关系：安徽的省会（首府）是？ 合肥。"}, {"a": "太原", "opts": ["成都", "郑州", "银川", "太原"], "q": "山西的省会（首府）是？", "why": "记住这个对应关系：山西的省会（首府）是？ 太原。"}, {"a": "银川", "opts": ["南京", "长沙", "乌鲁木齐", "银川"], "q": "宁夏的省会（首府）是？", "why": "记住这个对应关系：宁夏的省会（首府）是？ 银川。"}, {"a": "西安", "opts": ["哈尔滨", "拉萨", "沈阳", "西安"], "q": "陕西的省会（首府）是？", "why": "记住这个对应关系：陕西的省会（首府）是？ 西安。"}, {"a": "昆明", "opts": ["乌鲁木齐", "长春", "台北", "昆明"], "q": "云南的省会（首府）是？", "why": "记住这个对应关系：云南的省会（首府）是？ 昆明。"}, {"a": "西宁", "opts": ["银川", "福州", "海口", "西宁"], "q": "青海的省会（首府）是？", "why": "记住这个对应关系：青海的省会（首府）是？ 西宁。"}]};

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


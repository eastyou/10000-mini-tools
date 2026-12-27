// 中国省会答题·趣味挑战大师版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "济南", "opts": ["杭州", "长沙", "呼和浩特", "济南"], "q": "山东的省会（首府）是？", "why": "记住这个对应关系：山东的省会（首府）是？ 济南。"}, {"a": "拉萨", "opts": ["郑州", "西安", "乌鲁木齐", "拉萨"], "q": "西藏的省会（首府）是？", "why": "记住这个对应关系：西藏的省会（首府）是？ 拉萨。"}, {"a": "福州", "opts": ["武汉", "台北", "贵阳", "福州"], "q": "福建的省会（首府）是？", "why": "记住这个对应关系：福建的省会（首府）是？ 福州。"}, {"a": "昆明", "opts": ["兰州", "南昌", "西安", "昆明"], "q": "云南的省会（首府）是？", "why": "记住这个对应关系：云南的省会（首府）是？ 昆明。"}, {"a": "长春", "opts": ["成都", "呼和浩特", "南昌", "长春"], "q": "吉林的省会（首府）是？", "why": "记住这个对应关系：吉林的省会（首府）是？ 长春。"}, {"a": "海口", "opts": ["乌鲁木齐", "兰州", "拉萨", "海口"], "q": "海南的省会（首府）是？", "why": "记住这个对应关系：海南的省会（首府）是？ 海口。"}, {"a": "成都", "opts": ["哈尔滨", "海口", "长春", "成都"], "q": "四川的省会（首府）是？", "why": "记住这个对应关系：四川的省会（首府）是？ 成都。"}, {"a": "石家庄", "opts": ["郑州", "南昌", "武汉", "石家庄"], "q": "河北的省会（首府）是？", "why": "记住这个对应关系：河北的省会（首府）是？ 石家庄。"}, {"a": "哈尔滨", "opts": ["太原", "杭州", "乌鲁木齐", "哈尔滨"], "q": "黑龙江的省会（首府）是？", "why": "记住这个对应关系：黑龙江的省会（首府）是？ 哈尔滨。"}, {"a": "银川", "opts": ["海口", "合肥", "石家庄", "银川"], "q": "宁夏的省会（首府）是？", "why": "记住这个对应关系：宁夏的省会（首府）是？ 银川。"}, {"a": "台北", "opts": ["福州", "呼和浩特", "济南", "台北"], "q": "台湾的省会（首府）是？", "why": "记住这个对应关系：台湾的省会（首府）是？ 台北。"}, {"a": "长沙", "opts": ["银川", "杭州", "拉萨", "长沙"], "q": "湖南的省会（首府）是？", "why": "记住这个对应关系：湖南的省会（首府）是？ 长沙。"}]};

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


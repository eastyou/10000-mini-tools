// 科学常识答题·快速抢答大师版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "相等", "opts": ["液化", "365天", "H2O", "相等"], "q": "串联电路中各处电流？", "why": "记住这个对应关系：串联电路中各处电流？ 相等。"}, {"a": "南极和北极", "opts": ["365天", "正电荷移动方向", "会聚", "南极和北极"], "q": "磁铁的两个极叫？", "why": "记住这个对应关系：磁铁的两个极叫？ 南极和北极。"}, {"a": "正电荷移动方向", "opts": ["每秒30万公里", "CO2", "真空", "正电荷移动方向"], "q": "导体中电流的方向规定为？", "why": "记住这个对应关系：导体中电流的方向规定为？ 正电荷移动方向。"}, {"a": "H2O", "opts": ["365天", "氧气", "南极和北极", "H2O"], "q": "水的化学式？", "why": "记住这个对应关系：水的化学式？ H2O。"}, {"a": "液化", "opts": ["CO2", "皮肤", "南极和北极", "液化"], "q": "水蒸气变成小水滴是？", "why": "记住这个对应关系：水蒸气变成小水滴是？ 液化。"}, {"a": "皮肤", "opts": ["CO2", "氧气", "每秒30万公里", "皮肤"], "q": "人体最大的器官？", "why": "记住这个对应关系：人体最大的器官？ 皮肤。"}, {"a": "CO2", "opts": ["相反", "H2O", "会聚", "CO2"], "q": "二氧化碳的化学式？", "why": "记住这个对应关系：二氧化碳的化学式？ CO2。"}, {"a": "会聚", "opts": ["氧气", "每秒30万公里", "相反", "会聚"], "q": "凸透镜对光线的作用？", "why": "记住这个对应关系：凸透镜对光线的作用？ 会聚。"}, {"a": "真空", "opts": ["液化", "相反", "发散", "真空"], "q": "声音不能在什么中传播？", "why": "记住这个对应关系：声音不能在什么中传播？ 真空。"}, {"a": "每秒30万公里", "opts": ["会聚", "皮肤", "正电荷移动方向", "每秒30万公里"], "q": "光在真空中的速度约？", "why": "记住这个对应关系：光在真空中的速度约？ 每秒30万公里。"}, {"a": "竖直向下", "opts": ["CO2", "H2O", "发散", "竖直向下"], "q": "重力的方向？", "why": "记住这个对应关系：重力的方向？ 竖直向下。"}, {"a": "发散", "opts": ["竖直向下", "氧气", "正电荷移动方向", "发散"], "q": "凹透镜对光线的作用？", "why": "记住这个对应关系：凹透镜对光线的作用？ 发散。"}]};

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


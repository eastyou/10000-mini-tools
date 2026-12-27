// 科学常识答题·趣味挑战挑战版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "真空", "opts": ["H2O", "竖直向下", "相反", "真空"], "q": "声音不能在什么中传播？", "why": "记住这个对应关系：声音不能在什么中传播？ 真空。"}, {"a": "每秒30万公里", "opts": ["竖直向下", "皮肤", "相反", "每秒30万公里"], "q": "光在真空中的速度约？", "why": "记住这个对应关系：光在真空中的速度约？ 每秒30万公里。"}, {"a": "发散", "opts": ["熔化", "真空", "会聚", "发散"], "q": "凹透镜对光线的作用？", "why": "记住这个对应关系：凹透镜对光线的作用？ 发散。"}, {"a": "正电荷移动方向", "opts": ["365天", "液化", "真空", "正电荷移动方向"], "q": "导体中电流的方向规定为？", "why": "记住这个对应关系：导体中电流的方向规定为？ 正电荷移动方向。"}, {"a": "相反", "opts": ["南极和北极", "H2O", "正电荷移动方向", "相反"], "q": "摩擦力的方向与运动方向？", "why": "记住这个对应关系：摩擦力的方向与运动方向？ 相反。"}, {"a": "氧气", "opts": ["每秒30万公里", "相等", "液化", "氧气"], "q": "植物光合作用释放的气体？", "why": "记住这个对应关系：植物光合作用释放的气体？ 氧气。"}, {"a": "液化", "opts": ["正电荷移动方向", "皮肤", "相反", "液化"], "q": "水蒸气变成小水滴是？", "why": "记住这个对应关系：水蒸气变成小水滴是？ 液化。"}, {"a": "H2O", "opts": ["相等", "真空", "竖直向下", "H2O"], "q": "水的化学式？", "why": "记住这个对应关系：水的化学式？ H2O。"}, {"a": "熔化", "opts": ["正电荷移动方向", "H2O", "皮肤", "熔化"], "q": "冰融化成水是？", "why": "记住这个对应关系：冰融化成水是？ 熔化。"}, {"a": "南极和北极", "opts": ["真空", "正电荷移动方向", "液化", "南极和北极"], "q": "磁铁的两个极叫？", "why": "记住这个对应关系：磁铁的两个极叫？ 南极和北极。"}, {"a": "CO2", "opts": ["H2O", "南极和北极", "365天", "CO2"], "q": "二氧化碳的化学式？", "why": "记住这个对应关系：二氧化碳的化学式？ CO2。"}]};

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


// 省会反查省份答题·错题巩固基础版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "新疆", "opts": ["台湾", "青海", "广西", "新疆"], "q": "省会（首府）是“乌鲁木齐”的是？", "why": "记住这个对应关系：省会（首府）是“乌鲁木齐”的是？ 新疆。"}, {"a": "安徽", "opts": ["河北", "内蒙古", "浙江", "安徽"], "q": "省会（首府）是“合肥”的是？", "why": "记住这个对应关系：省会（首府）是“合肥”的是？ 安徽。"}, {"a": "江西", "opts": ["内蒙古", "湖北", "陕西", "江西"], "q": "省会（首府）是“南昌”的是？", "why": "记住这个对应关系：省会（首府）是“南昌”的是？ 江西。"}, {"a": "四川", "opts": ["江西", "宁夏", "福建", "四川"], "q": "省会（首府）是“成都”的是？", "why": "记住这个对应关系：省会（首府）是“成都”的是？ 四川。"}, {"a": "河南", "opts": ["广西", "台湾", "青海", "河南"], "q": "省会（首府）是“郑州”的是？", "why": "记住这个对应关系：省会（首府）是“郑州”的是？ 河南。"}, {"a": "浙江", "opts": ["海南", "宁夏", "新疆", "浙江"], "q": "省会（首府）是“杭州”的是？", "why": "记住这个对应关系：省会（首府）是“杭州”的是？ 浙江。"}, {"a": "陕西", "opts": ["江苏", "四川", "河北", "陕西"], "q": "省会（首府）是“西安”的是？", "why": "记住这个对应关系：省会（首府）是“西安”的是？ 陕西。"}, {"a": "福建", "opts": ["黑龙江", "江苏", "西藏", "福建"], "q": "省会（首府）是“福州”的是？", "why": "记住这个对应关系：省会（首府）是“福州”的是？ 福建。"}, {"a": "广东", "opts": ["黑龙江", "湖北", "湖南", "广东"], "q": "省会（首府）是“广州”的是？", "why": "记住这个对应关系：省会（首府）是“广州”的是？ 广东。"}]};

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


// 省会反查省份答题·错题巩固大师版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "吉林", "opts": ["山西", "江苏", "黑龙江", "吉林"], "q": "省会（首府）是“长春”的是？", "why": "记住这个对应关系：省会（首府）是“长春”的是？ 吉林。"}, {"a": "辽宁", "opts": ["福建", "四川", "湖南", "辽宁"], "q": "省会（首府）是“沈阳”的是？", "why": "记住这个对应关系：省会（首府）是“沈阳”的是？ 辽宁。"}, {"a": "云南", "opts": ["青海", "山西", "山东", "云南"], "q": "省会（首府）是“昆明”的是？", "why": "记住这个对应关系：省会（首府）是“昆明”的是？ 云南。"}, {"a": "陕西", "opts": ["青海", "吉林", "浙江", "陕西"], "q": "省会（首府）是“西安”的是？", "why": "记住这个对应关系：省会（首府）是“西安”的是？ 陕西。"}, {"a": "河北", "opts": ["辽宁", "吉林", "西藏", "河北"], "q": "省会（首府）是“石家庄”的是？", "why": "记住这个对应关系：省会（首府）是“石家庄”的是？ 河北。"}, {"a": "内蒙古", "opts": ["西藏", "广西", "河北", "内蒙古"], "q": "省会（首府）是“呼和浩特”的是？", "why": "记住这个对应关系：省会（首府）是“呼和浩特”的是？ 内蒙古。"}, {"a": "贵州", "opts": ["西藏", "山西", "青海", "贵州"], "q": "省会（首府）是“贵阳”的是？", "why": "记住这个对应关系：省会（首府）是“贵阳”的是？ 贵州。"}, {"a": "海南", "opts": ["山西", "安徽", "云南", "海南"], "q": "省会（首府）是“海口”的是？", "why": "记住这个对应关系：省会（首府）是“海口”的是？ 海南。"}, {"a": "湖南", "opts": ["贵州", "广东", "广西", "湖南"], "q": "省会（首府）是“长沙”的是？", "why": "记住这个对应关系：省会（首府）是“长沙”的是？ 湖南。"}, {"a": "广西", "opts": ["江苏", "山西", "青海", "广西"], "q": "省会（首府）是“南宁”的是？", "why": "记住这个对应关系：省会（首府）是“南宁”的是？ 广西。"}, {"a": "江苏", "opts": ["新疆", "黑龙江", "陕西", "江苏"], "q": "省会（首府）是“南京”的是？", "why": "记住这个对应关系：省会（首府）是“南京”的是？ 江苏。"}, {"a": "宁夏", "opts": ["辽宁", "西藏", "浙江", "宁夏"], "q": "省会（首府）是“银川”的是？", "why": "记住这个对应关系：省会（首府）是“银川”的是？ 宁夏。"}]};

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


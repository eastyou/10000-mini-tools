// 省会反查省份答题·标准问答大师版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "贵州", "opts": ["云南", "青海", "宁夏", "贵州"], "q": "省会（首府）是“贵阳”的是？", "why": "记住这个对应关系：省会（首府）是“贵阳”的是？ 贵州。"}, {"a": "湖北", "opts": ["宁夏", "海南", "江西", "湖北"], "q": "省会（首府）是“武汉”的是？", "why": "记住这个对应关系：省会（首府）是“武汉”的是？ 湖北。"}, {"a": "甘肃", "opts": ["山东", "湖南", "贵州", "甘肃"], "q": "省会（首府）是“兰州”的是？", "why": "记住这个对应关系：省会（首府）是“兰州”的是？ 甘肃。"}, {"a": "黑龙江", "opts": ["河北", "贵州", "河南", "黑龙江"], "q": "省会（首府）是“哈尔滨”的是？", "why": "记住这个对应关系：省会（首府）是“哈尔滨”的是？ 黑龙江。"}, {"a": "青海", "opts": ["辽宁", "河北", "四川", "青海"], "q": "省会（首府）是“西宁”的是？", "why": "记住这个对应关系：省会（首府）是“西宁”的是？ 青海。"}, {"a": "河北", "opts": ["黑龙江", "海南", "山西", "河北"], "q": "省会（首府）是“石家庄”的是？", "why": "记住这个对应关系：省会（首府）是“石家庄”的是？ 河北。"}, {"a": "安徽", "opts": ["湖北", "河北", "辽宁", "安徽"], "q": "省会（首府）是“合肥”的是？", "why": "记住这个对应关系：省会（首府）是“合肥”的是？ 安徽。"}, {"a": "江西", "opts": ["广西", "青海", "台湾", "江西"], "q": "省会（首府）是“南昌”的是？", "why": "记住这个对应关系：省会（首府）是“南昌”的是？ 江西。"}, {"a": "湖南", "opts": ["青海", "内蒙古", "台湾", "湖南"], "q": "省会（首府）是“长沙”的是？", "why": "记住这个对应关系：省会（首府）是“长沙”的是？ 湖南。"}, {"a": "海南", "opts": ["陕西", "广西", "西藏", "海南"], "q": "省会（首府）是“海口”的是？", "why": "记住这个对应关系：省会（首府）是“海口”的是？ 海南。"}, {"a": "江苏", "opts": ["辽宁", "河北", "河南", "江苏"], "q": "省会（首府）是“南京”的是？", "why": "记住这个对应关系：省会（首府）是“南京”的是？ 江苏。"}, {"a": "新疆", "opts": ["湖南", "湖北", "安徽", "新疆"], "q": "省会（首府）是“乌鲁木齐”的是？", "why": "记住这个对应关系：省会（首府）是“乌鲁木齐”的是？ 新疆。"}]};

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


// 省会反查省份答题·快速抢答挑战版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "河北", "opts": ["海南", "台湾", "湖北", "河北"], "q": "省会（首府）是“石家庄”的是？", "why": "记住这个对应关系：省会（首府）是“石家庄”的是？ 河北。"}, {"a": "湖南", "opts": ["陕西", "河北", "宁夏", "湖南"], "q": "省会（首府）是“长沙”的是？", "why": "记住这个对应关系：省会（首府）是“长沙”的是？ 湖南。"}, {"a": "山东", "opts": ["陕西", "黑龙江", "甘肃", "山东"], "q": "省会（首府）是“济南”的是？", "why": "记住这个对应关系：省会（首府）是“济南”的是？ 山东。"}, {"a": "青海", "opts": ["台湾", "云南", "内蒙古", "青海"], "q": "省会（首府）是“西宁”的是？", "why": "记住这个对应关系：省会（首府）是“西宁”的是？ 青海。"}, {"a": "福建", "opts": ["河北", "黑龙江", "山东", "福建"], "q": "省会（首府）是“福州”的是？", "why": "记住这个对应关系：省会（首府）是“福州”的是？ 福建。"}, {"a": "广西", "opts": ["安徽", "贵州", "内蒙古", "广西"], "q": "省会（首府）是“南宁”的是？", "why": "记住这个对应关系：省会（首府）是“南宁”的是？ 广西。"}, {"a": "内蒙古", "opts": ["黑龙江", "青海", "云南", "内蒙古"], "q": "省会（首府）是“呼和浩特”的是？", "why": "记住这个对应关系：省会（首府）是“呼和浩特”的是？ 内蒙古。"}, {"a": "安徽", "opts": ["广西", "辽宁", "山东", "安徽"], "q": "省会（首府）是“合肥”的是？", "why": "记住这个对应关系：省会（首府）是“合肥”的是？ 安徽。"}, {"a": "黑龙江", "opts": ["新疆", "辽宁", "浙江", "黑龙江"], "q": "省会（首府）是“哈尔滨”的是？", "why": "记住这个对应关系：省会（首府）是“哈尔滨”的是？ 黑龙江。"}, {"a": "台湾", "opts": ["河南", "湖北", "贵州", "台湾"], "q": "省会（首府）是“台北”的是？", "why": "记住这个对应关系：省会（首府）是“台北”的是？ 台湾。"}, {"a": "四川", "opts": ["广西", "吉林", "河北", "四川"], "q": "省会（首府）是“成都”的是？", "why": "记住这个对应关系：省会（首府）是“成都”的是？ 四川。"}]};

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


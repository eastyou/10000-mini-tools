// 省会反查省份答题·趣味挑战基础版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "甘肃", "opts": ["湖北", "台湾", "江西", "甘肃"], "q": "省会（首府）是“兰州”的是？", "why": "记住这个对应关系：省会（首府）是“兰州”的是？ 甘肃。"}, {"a": "四川", "opts": ["陕西", "贵州", "内蒙古", "四川"], "q": "省会（首府）是“成都”的是？", "why": "记住这个对应关系：省会（首府）是“成都”的是？ 四川。"}, {"a": "山西", "opts": ["河北", "四川", "江西", "山西"], "q": "省会（首府）是“太原”的是？", "why": "记住这个对应关系：省会（首府）是“太原”的是？ 山西。"}, {"a": "宁夏", "opts": ["湖北", "台湾", "内蒙古", "宁夏"], "q": "省会（首府）是“银川”的是？", "why": "记住这个对应关系：省会（首府）是“银川”的是？ 宁夏。"}, {"a": "安徽", "opts": ["广西", "山西", "福建", "安徽"], "q": "省会（首府）是“合肥”的是？", "why": "记住这个对应关系：省会（首府）是“合肥”的是？ 安徽。"}, {"a": "广西", "opts": ["甘肃", "黑龙江", "河南", "广西"], "q": "省会（首府）是“南宁”的是？", "why": "记住这个对应关系：省会（首府）是“南宁”的是？ 广西。"}, {"a": "内蒙古", "opts": ["安徽", "海南", "青海", "内蒙古"], "q": "省会（首府）是“呼和浩特”的是？", "why": "记住这个对应关系：省会（首府）是“呼和浩特”的是？ 内蒙古。"}, {"a": "海南", "opts": ["浙江", "安徽", "福建", "海南"], "q": "省会（首府）是“海口”的是？", "why": "记住这个对应关系：省会（首府）是“海口”的是？ 海南。"}, {"a": "江苏", "opts": ["广西", "广东", "宁夏", "江苏"], "q": "省会（首府）是“南京”的是？", "why": "记住这个对应关系：省会（首府）是“南京”的是？ 江苏。"}]};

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


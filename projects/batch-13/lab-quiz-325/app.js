// 省会反查省份答题·标准问答挑战版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "河南", "opts": ["辽宁", "台湾", "湖北", "河南"], "q": "省会（首府）是“郑州”的是？", "why": "记住这个对应关系：省会（首府）是“郑州”的是？ 河南。"}, {"a": "陕西", "opts": ["贵州", "山东", "黑龙江", "陕西"], "q": "省会（首府）是“西安”的是？", "why": "记住这个对应关系：省会（首府）是“西安”的是？ 陕西。"}, {"a": "广东", "opts": ["河北", "湖北", "山东", "广东"], "q": "省会（首府）是“广州”的是？", "why": "记住这个对应关系：省会（首府）是“广州”的是？ 广东。"}, {"a": "广西", "opts": ["四川", "江苏", "河南", "广西"], "q": "省会（首府）是“南宁”的是？", "why": "记住这个对应关系：省会（首府）是“南宁”的是？ 广西。"}, {"a": "江西", "opts": ["安徽", "陕西", "广西", "江西"], "q": "省会（首府）是“南昌”的是？", "why": "记住这个对应关系：省会（首府）是“南昌”的是？ 江西。"}, {"a": "湖北", "opts": ["福建", "广东", "四川", "湖北"], "q": "省会（首府）是“武汉”的是？", "why": "记住这个对应关系：省会（首府）是“武汉”的是？ 湖北。"}, {"a": "安徽", "opts": ["吉林", "山东", "河南", "安徽"], "q": "省会（首府）是“合肥”的是？", "why": "记住这个对应关系：省会（首府）是“合肥”的是？ 安徽。"}, {"a": "山东", "opts": ["甘肃", "黑龙江", "吉林", "山东"], "q": "省会（首府）是“济南”的是？", "why": "记住这个对应关系：省会（首府）是“济南”的是？ 山东。"}, {"a": "青海", "opts": ["海南", "山东", "安徽", "青海"], "q": "省会（首府）是“西宁”的是？", "why": "记住这个对应关系：省会（首府）是“西宁”的是？ 青海。"}, {"a": "内蒙古", "opts": ["浙江", "广东", "河南", "内蒙古"], "q": "省会（首府）是“呼和浩特”的是？", "why": "记住这个对应关系：省会（首府）是“呼和浩特”的是？ 内蒙古。"}, {"a": "四川", "opts": ["江苏", "台湾", "甘肃", "四川"], "q": "省会（首府）是“成都”的是？", "why": "记住这个对应关系：省会（首府）是“成都”的是？ 四川。"}]};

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


// 英语词汇·自然答题·快速抢答大师版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "大海", "opts": ["月亮", "石头", "河流", "大海"], "q": "“sea”的意思是？", "why": "记住这个对应关系：“sea”的意思是？ 大海。"}, {"a": "树", "opts": ["风", "山", "雨", "树"], "q": "“tree”的意思是？", "why": "记住这个对应关系：“tree”的意思是？ 树。"}, {"a": "月亮", "opts": ["风", "雪", "石头", "月亮"], "q": "“moon”的意思是？", "why": "记住这个对应关系：“moon”的意思是？ 月亮。"}, {"a": "叶子", "opts": ["星星", "山", "大海", "叶子"], "q": "“leaf”的意思是？", "why": "记住这个对应关系：“leaf”的意思是？ 叶子。"}, {"a": "雨", "opts": ["风", "叶子", "雪", "雨"], "q": "“rain”的意思是？", "why": "记住这个对应关系：“rain”的意思是？ 雨。"}, {"a": "森林", "opts": ["月亮", "云", "湖", "森林"], "q": "“forest”的意思是？", "why": "记住这个对应关系：“forest”的意思是？ 森林。"}, {"a": "河流", "opts": ["石头", "雨", "星星", "河流"], "q": "“river”的意思是？", "why": "记住这个对应关系：“river”的意思是？ 河流。"}, {"a": "花", "opts": ["雪", "湖", "山", "花"], "q": "“flower”的意思是？", "why": "记住这个对应关系：“flower”的意思是？ 花。"}, {"a": "云", "opts": ["河流", "雪", "山", "云"], "q": "“cloud”的意思是？", "why": "记住这个对应关系：“cloud”的意思是？ 云。"}, {"a": "山", "opts": ["叶子", "雨", "森林", "山"], "q": "“mountain”的意思是？", "why": "记住这个对应关系：“mountain”的意思是？ 山。"}, {"a": "星星", "opts": ["雪", "雨", "森林", "星星"], "q": "“star”的意思是？", "why": "记住这个对应关系：“star”的意思是？ 星星。"}, {"a": "风", "opts": ["花", "湖", "石头", "风"], "q": "“wind”的意思是？", "why": "记住这个对应关系：“wind”的意思是？ 风。"}]};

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


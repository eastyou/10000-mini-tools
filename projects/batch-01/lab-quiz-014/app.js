// 世界首都答题·标准问答入门版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "曼谷", "opts": ["利马", "吉隆坡", "巴西利亚", "曼谷"], "q": "泰国的首都是？", "why": "记住这个对应关系：泰国的首都是？ 曼谷。"}, {"a": "罗马", "opts": ["里斯本", "伦敦", "吉隆坡", "罗马"], "q": "意大利的首都是？", "why": "记住这个对应关系：意大利的首都是？ 罗马。"}, {"a": "维也纳", "opts": ["惠灵顿", "内罗毕", "雅典", "维也纳"], "q": "奥地利的首都是？", "why": "记住这个对应关系：奥地利的首都是？ 维也纳。"}, {"a": "东京", "opts": ["开罗", "阿姆斯特丹", "曼谷", "东京"], "q": "日本的首都是？", "why": "记住这个对应关系：日本的首都是？ 东京。"}, {"a": "开罗", "opts": ["伦敦", "吉隆坡", "北京", "开罗"], "q": "埃及的首都是？", "why": "记住这个对应关系：埃及的首都是？ 开罗。"}, {"a": "巴格达", "opts": ["新加坡", "伯尔尼", "开罗", "巴格达"], "q": "伊拉克的首都是？", "why": "记住这个对应关系：伊拉克的首都是？ 巴格达。"}, {"a": "巴黎", "opts": ["雅加达", "里斯本", "马德里", "巴黎"], "q": "法国的首都是？", "why": "记住这个对应关系：法国的首都是？ 巴黎。"}, {"a": "墨西哥城", "opts": ["巴黎", "马德里", "伯尔尼", "墨西哥城"], "q": "墨西哥的首都是？", "why": "记住这个对应关系：墨西哥的首都是？ 墨西哥城。"}]};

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


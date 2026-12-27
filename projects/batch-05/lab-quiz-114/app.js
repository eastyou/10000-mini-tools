// 世界首都答题·标准问答基础版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "东京", "opts": ["吉隆坡", "巴格达", "巴黎", "东京"], "q": "日本的首都是？", "why": "记住这个对应关系：日本的首都是？ 东京。"}, {"a": "渥太华", "opts": ["新加坡", "巴格达", "维也纳", "渥太华"], "q": "加拿大的首都是？", "why": "记住这个对应关系：加拿大的首都是？ 渥太华。"}, {"a": "开罗", "opts": ["罗马", "圣地亚哥", "阿姆斯特丹", "开罗"], "q": "埃及的首都是？", "why": "记住这个对应关系：埃及的首都是？ 开罗。"}, {"a": "惠灵顿", "opts": ["阿姆斯特丹", "莫斯科", "新加坡", "惠灵顿"], "q": "新西兰的首都是？", "why": "记住这个对应关系：新西兰的首都是？ 惠灵顿。"}, {"a": "巴黎", "opts": ["德黑兰", "柏林", "墨西哥城", "巴黎"], "q": "法国的首都是？", "why": "记住这个对应关系：法国的首都是？ 巴黎。"}, {"a": "雅加达", "opts": ["开罗", "罗马", "北京", "雅加达"], "q": "印度尼西亚的首都是？", "why": "记住这个对应关系：印度尼西亚的首都是？ 雅加达。"}, {"a": "墨西哥城", "opts": ["雅典", "圣地亚哥", "罗马", "墨西哥城"], "q": "墨西哥的首都是？", "why": "记住这个对应关系：墨西哥的首都是？ 墨西哥城。"}, {"a": "巴西利亚", "opts": ["维也纳", "曼谷", "奥斯陆", "巴西利亚"], "q": "巴西的首都是？", "why": "记住这个对应关系：巴西的首都是？ 巴西利亚。"}, {"a": "维也纳", "opts": ["圣地亚哥", "开罗", "马德里", "维也纳"], "q": "奥地利的首都是？", "why": "记住这个对应关系：奥地利的首都是？ 维也纳。"}]};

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


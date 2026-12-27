// 世界首都答题·错题巩固挑战版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "河内", "opts": ["维也纳", "罗马", "惠灵顿", "河内"], "q": "越南的首都是？", "why": "记住这个对应关系：越南的首都是？ 河内。"}, {"a": "惠灵顿", "opts": ["新德里", "新加坡", "圣地亚哥", "惠灵顿"], "q": "新西兰的首都是？", "why": "记住这个对应关系：新西兰的首都是？ 惠灵顿。"}, {"a": "首尔", "opts": ["墨西哥城", "莫斯科", "伯尔尼", "首尔"], "q": "韩国的首都是？", "why": "记住这个对应关系：韩国的首都是？ 首尔。"}, {"a": "伊斯兰堡", "opts": ["北京", "维也纳", "斯德哥尔摩", "伊斯兰堡"], "q": "巴基斯坦的首都是？", "why": "记住这个对应关系：巴基斯坦的首都是？ 伊斯兰堡。"}, {"a": "奥斯陆", "opts": ["惠灵顿", "伦敦", "巴西利亚", "奥斯陆"], "q": "挪威的首都是？", "why": "记住这个对应关系：挪威的首都是？ 奥斯陆。"}, {"a": "布宜诺斯艾利斯", "opts": ["安卡拉", "莫斯科", "新加坡", "布宜诺斯艾利斯"], "q": "阿根廷的首都是？", "why": "记住这个对应关系：阿根廷的首都是？ 布宜诺斯艾利斯。"}, {"a": "堪培拉", "opts": ["巴黎", "新德里", "伊斯兰堡", "堪培拉"], "q": "澳大利亚的首都是？", "why": "记住这个对应关系：澳大利亚的首都是？ 堪培拉。"}, {"a": "赫尔辛基", "opts": ["雅典", "北京", "圣地亚哥", "赫尔辛基"], "q": "芬兰的首都是？", "why": "记住这个对应关系：芬兰的首都是？ 赫尔辛基。"}, {"a": "华沙", "opts": ["新加坡", "柏林", "巴格达", "华沙"], "q": "波兰的首都是？", "why": "记住这个对应关系：波兰的首都是？ 华沙。"}, {"a": "内罗毕", "opts": ["里斯本", "雅加达", "利马", "内罗毕"], "q": "肯尼亚的首都是？", "why": "记住这个对应关系：肯尼亚的首都是？ 内罗毕。"}, {"a": "雅加达", "opts": ["伊斯兰堡", "堪培拉", "渥太华", "雅加达"], "q": "印度尼西亚的首都是？", "why": "记住这个对应关系：印度尼西亚的首都是？ 雅加达。"}]};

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


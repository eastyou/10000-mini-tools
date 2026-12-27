// 世界首都答题·快速抢答挑战版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "斯德哥尔摩", "opts": ["布宜诺斯艾利斯", "吉隆坡", "华沙", "斯德哥尔摩"], "q": "瑞典的首都是？", "why": "记住这个对应关系：瑞典的首都是？ 斯德哥尔摩。"}, {"a": "北京", "opts": ["柏林", "开罗", "内罗毕", "北京"], "q": "中国的首都是？", "why": "记住这个对应关系：中国的首都是？ 北京。"}, {"a": "墨西哥城", "opts": ["巴格达", "新加坡", "曼谷", "墨西哥城"], "q": "墨西哥的首都是？", "why": "记住这个对应关系：墨西哥的首都是？ 墨西哥城。"}, {"a": "雅加达", "opts": ["维也纳", "内罗毕", "华沙", "雅加达"], "q": "印度尼西亚的首都是？", "why": "记住这个对应关系：印度尼西亚的首都是？ 雅加达。"}, {"a": "莫斯科", "opts": ["河内", "阿姆斯特丹", "赫尔辛基", "莫斯科"], "q": "俄罗斯的首都是？", "why": "记住这个对应关系：俄罗斯的首都是？ 莫斯科。"}, {"a": "柏林", "opts": ["堪培拉", "河内", "华沙", "柏林"], "q": "德国的首都是？", "why": "记住这个对应关系：德国的首都是？ 柏林。"}, {"a": "新德里", "opts": ["奥斯陆", "马德里", "巴格达", "新德里"], "q": "印度的首都是？", "why": "记住这个对应关系：印度的首都是？ 新德里。"}, {"a": "惠灵顿", "opts": ["巴西利亚", "华沙", "吉隆坡", "惠灵顿"], "q": "新西兰的首都是？", "why": "记住这个对应关系：新西兰的首都是？ 惠灵顿。"}, {"a": "巴格达", "opts": ["伊斯兰堡", "巴黎", "圣地亚哥", "巴格达"], "q": "伊拉克的首都是？", "why": "记住这个对应关系：伊拉克的首都是？ 巴格达。"}, {"a": "伯尔尼", "opts": ["首尔", "雅典", "巴西利亚", "伯尔尼"], "q": "瑞士的首都是？", "why": "记住这个对应关系：瑞士的首都是？ 伯尔尼。"}, {"a": "内罗毕", "opts": ["首尔", "华沙", "莫斯科", "内罗毕"], "q": "肯尼亚的首都是？", "why": "记住这个对应关系：肯尼亚的首都是？ 内罗毕。"}]};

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


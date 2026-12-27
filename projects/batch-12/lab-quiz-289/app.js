// 世界首都答题·趣味挑战进阶版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "雅典", "opts": ["伊斯兰堡", "哥本哈根", "巴格达", "雅典"], "q": "希腊的首都是？", "why": "记住这个对应关系：希腊的首都是？ 雅典。"}, {"a": "斯德哥尔摩", "opts": ["伦敦", "墨西哥城", "堪培拉", "斯德哥尔摩"], "q": "瑞典的首都是？", "why": "记住这个对应关系：瑞典的首都是？ 斯德哥尔摩。"}, {"a": "伊斯兰堡", "opts": ["北京", "东京", "巴格达", "伊斯兰堡"], "q": "巴基斯坦的首都是？", "why": "记住这个对应关系：巴基斯坦的首都是？ 伊斯兰堡。"}, {"a": "北京", "opts": ["赫尔辛基", "阿姆斯特丹", "开罗", "北京"], "q": "中国的首都是？", "why": "记住这个对应关系：中国的首都是？ 北京。"}, {"a": "堪培拉", "opts": ["马德里", "莫斯科", "渥太华", "堪培拉"], "q": "澳大利亚的首都是？", "why": "记住这个对应关系：澳大利亚的首都是？ 堪培拉。"}, {"a": "圣地亚哥", "opts": ["巴黎", "赫尔辛基", "斯德哥尔摩", "圣地亚哥"], "q": "智利的首都是？", "why": "记住这个对应关系：智利的首都是？ 圣地亚哥。"}, {"a": "墨西哥城", "opts": ["东京", "惠灵顿", "德黑兰", "墨西哥城"], "q": "墨西哥的首都是？", "why": "记住这个对应关系：墨西哥的首都是？ 墨西哥城。"}, {"a": "伦敦", "opts": ["吉隆坡", "北京", "开罗", "伦敦"], "q": "英国的首都是？", "why": "记住这个对应关系：英国的首都是？ 伦敦。"}, {"a": "利马", "opts": ["河内", "巴格达", "罗马", "利马"], "q": "秘鲁的首都是？", "why": "记住这个对应关系：秘鲁的首都是？ 利马。"}, {"a": "安卡拉", "opts": ["新加坡", "赫尔辛基", "开罗", "安卡拉"], "q": "土耳其的首都是？", "why": "记住这个对应关系：土耳其的首都是？ 安卡拉。"}]};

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


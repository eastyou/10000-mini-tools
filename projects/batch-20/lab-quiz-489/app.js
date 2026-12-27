// 世界首都答题·趣味挑战大师版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "巴格达", "opts": ["内罗毕", "巴黎", "德黑兰", "巴格达"], "q": "伊拉克的首都是？", "why": "记住这个对应关系：伊拉克的首都是？ 巴格达。"}, {"a": "堪培拉", "opts": ["里斯本", "雅加达", "首尔", "堪培拉"], "q": "澳大利亚的首都是？", "why": "记住这个对应关系：澳大利亚的首都是？ 堪培拉。"}, {"a": "吉隆坡", "opts": ["利马", "柏林", "布宜诺斯艾利斯", "吉隆坡"], "q": "马来西亚的首都是？", "why": "记住这个对应关系：马来西亚的首都是？ 吉隆坡。"}, {"a": "德黑兰", "opts": ["惠灵顿", "墨西哥城", "罗马", "德黑兰"], "q": "伊朗的首都是？", "why": "记住这个对应关系：伊朗的首都是？ 德黑兰。"}, {"a": "北京", "opts": ["伊斯兰堡", "布宜诺斯艾利斯", "巴黎", "北京"], "q": "中国的首都是？", "why": "记住这个对应关系：中国的首都是？ 北京。"}, {"a": "伯尔尼", "opts": ["安卡拉", "堪培拉", "惠灵顿", "伯尔尼"], "q": "瑞士的首都是？", "why": "记住这个对应关系：瑞士的首都是？ 伯尔尼。"}, {"a": "东京", "opts": ["罗马", "堪培拉", "利马", "东京"], "q": "日本的首都是？", "why": "记住这个对应关系：日本的首都是？ 东京。"}, {"a": "斯德哥尔摩", "opts": ["赫尔辛基", "伦敦", "新德里", "斯德哥尔摩"], "q": "瑞典的首都是？", "why": "记住这个对应关系：瑞典的首都是？ 斯德哥尔摩。"}, {"a": "柏林", "opts": ["开罗", "斯德哥尔摩", "安卡拉", "柏林"], "q": "德国的首都是？", "why": "记住这个对应关系：德国的首都是？ 柏林。"}, {"a": "开罗", "opts": ["首尔", "圣地亚哥", "利马", "开罗"], "q": "埃及的首都是？", "why": "记住这个对应关系：埃及的首都是？ 开罗。"}, {"a": "马尼拉", "opts": ["吉隆坡", "里斯本", "斯德哥尔摩", "马尼拉"], "q": "菲律宾的首都是？", "why": "记住这个对应关系：菲律宾的首都是？ 马尼拉。"}, {"a": "曼谷", "opts": ["开罗", "奥斯陆", "新加坡", "曼谷"], "q": "泰国的首都是？", "why": "记住这个对应关系：泰国的首都是？ 曼谷。"}]};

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


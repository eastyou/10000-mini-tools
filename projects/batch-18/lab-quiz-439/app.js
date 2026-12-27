// 世界首都答题·快速抢答大师版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "伯尔尼", "opts": ["内罗毕", "渥太华", "利马", "伯尔尼"], "q": "瑞士的首都是？", "why": "记住这个对应关系：瑞士的首都是？ 伯尔尼。"}, {"a": "东京", "opts": ["罗马", "首尔", "圣地亚哥", "东京"], "q": "日本的首都是？", "why": "记住这个对应关系：日本的首都是？ 东京。"}, {"a": "新德里", "opts": ["赫尔辛基", "柏林", "北京", "新德里"], "q": "印度的首都是？", "why": "记住这个对应关系：印度的首都是？ 新德里。"}, {"a": "斯德哥尔摩", "opts": ["墨西哥城", "开罗", "马尼拉", "斯德哥尔摩"], "q": "瑞典的首都是？", "why": "记住这个对应关系：瑞典的首都是？ 斯德哥尔摩。"}, {"a": "罗马", "opts": ["北京", "内罗毕", "伦敦", "罗马"], "q": "意大利的首都是？", "why": "记住这个对应关系：意大利的首都是？ 罗马。"}, {"a": "马尼拉", "opts": ["曼谷", "伊斯兰堡", "里斯本", "马尼拉"], "q": "菲律宾的首都是？", "why": "记住这个对应关系：菲律宾的首都是？ 马尼拉。"}, {"a": "伦敦", "opts": ["马德里", "惠灵顿", "圣地亚哥", "伦敦"], "q": "英国的首都是？", "why": "记住这个对应关系：英国的首都是？ 伦敦。"}, {"a": "安卡拉", "opts": ["巴格达", "新加坡", "惠灵顿", "安卡拉"], "q": "土耳其的首都是？", "why": "记住这个对应关系：土耳其的首都是？ 安卡拉。"}, {"a": "利马", "opts": ["吉隆坡", "维也纳", "柏林", "利马"], "q": "秘鲁的首都是？", "why": "记住这个对应关系：秘鲁的首都是？ 利马。"}, {"a": "里斯本", "opts": ["维也纳", "渥太华", "阿姆斯特丹", "里斯本"], "q": "葡萄牙的首都是？", "why": "记住这个对应关系：葡萄牙的首都是？ 里斯本。"}, {"a": "柏林", "opts": ["伦敦", "新德里", "墨西哥城", "柏林"], "q": "德国的首都是？", "why": "记住这个对应关系：德国的首都是？ 柏林。"}, {"a": "巴黎", "opts": ["奥斯陆", "巴格达", "伊斯兰堡", "巴黎"], "q": "法国的首都是？", "why": "记住这个对应关系：法国的首都是？ 巴黎。"}]};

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


// 世界首都答题·错题巩固大师版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "马尼拉", "opts": ["墨西哥城", "新德里", "惠灵顿", "马尼拉"], "q": "菲律宾的首都是？", "why": "记住这个对应关系：菲律宾的首都是？ 马尼拉。"}, {"a": "雅典", "opts": ["曼谷", "斯德哥尔摩", "德黑兰", "雅典"], "q": "希腊的首都是？", "why": "记住这个对应关系：希腊的首都是？ 雅典。"}, {"a": "曼谷", "opts": ["巴黎", "内罗毕", "哥本哈根", "曼谷"], "q": "泰国的首都是？", "why": "记住这个对应关系：泰国的首都是？ 曼谷。"}, {"a": "吉隆坡", "opts": ["渥太华", "柏林", "首尔", "吉隆坡"], "q": "马来西亚的首都是？", "why": "记住这个对应关系：马来西亚的首都是？ 吉隆坡。"}, {"a": "哥本哈根", "opts": ["柏林", "开罗", "河内", "哥本哈根"], "q": "丹麦的首都是？", "why": "记住这个对应关系：丹麦的首都是？ 哥本哈根。"}, {"a": "奥斯陆", "opts": ["马尼拉", "首尔", "北京", "奥斯陆"], "q": "挪威的首都是？", "why": "记住这个对应关系：挪威的首都是？ 奥斯陆。"}, {"a": "里斯本", "opts": ["曼谷", "墨西哥城", "华沙", "里斯本"], "q": "葡萄牙的首都是？", "why": "记住这个对应关系：葡萄牙的首都是？ 里斯本。"}, {"a": "利马", "opts": ["斯德哥尔摩", "东京", "开罗", "利马"], "q": "秘鲁的首都是？", "why": "记住这个对应关系：秘鲁的首都是？ 利马。"}, {"a": "斯德哥尔摩", "opts": ["维也纳", "开罗", "柏林", "斯德哥尔摩"], "q": "瑞典的首都是？", "why": "记住这个对应关系：瑞典的首都是？ 斯德哥尔摩。"}, {"a": "惠灵顿", "opts": ["赫尔辛基", "圣地亚哥", "布宜诺斯艾利斯", "惠灵顿"], "q": "新西兰的首都是？", "why": "记住这个对应关系：新西兰的首都是？ 惠灵顿。"}, {"a": "开罗", "opts": ["河内", "斯德哥尔摩", "里斯本", "开罗"], "q": "埃及的首都是？", "why": "记住这个对应关系：埃及的首都是？ 开罗。"}, {"a": "罗马", "opts": ["惠灵顿", "吉隆坡", "安卡拉", "罗马"], "q": "意大利的首都是？", "why": "记住这个对应关系：意大利的首都是？ 罗马。"}]};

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


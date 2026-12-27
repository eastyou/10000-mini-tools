// 世界首都答题·错题巩固基础版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "北京", "opts": ["马德里", "利马", "奥斯陆", "北京"], "q": "中国的首都是？", "why": "记住这个对应关系：中国的首都是？ 北京。"}, {"a": "内罗毕", "opts": ["阿姆斯特丹", "华沙", "赫尔辛基", "内罗毕"], "q": "肯尼亚的首都是？", "why": "记住这个对应关系：肯尼亚的首都是？ 内罗毕。"}, {"a": "圣地亚哥", "opts": ["曼谷", "里斯本", "德黑兰", "圣地亚哥"], "q": "智利的首都是？", "why": "记住这个对应关系：智利的首都是？ 圣地亚哥。"}, {"a": "新德里", "opts": ["雅典", "阿姆斯特丹", "吉隆坡", "新德里"], "q": "印度的首都是？", "why": "记住这个对应关系：印度的首都是？ 新德里。"}, {"a": "柏林", "opts": ["北京", "莫斯科", "巴西利亚", "柏林"], "q": "德国的首都是？", "why": "记住这个对应关系：德国的首都是？ 柏林。"}, {"a": "雅典", "opts": ["曼谷", "圣地亚哥", "伊斯兰堡", "雅典"], "q": "希腊的首都是？", "why": "记住这个对应关系：希腊的首都是？ 雅典。"}, {"a": "渥太华", "opts": ["华沙", "维也纳", "哥本哈根", "渥太华"], "q": "加拿大的首都是？", "why": "记住这个对应关系：加拿大的首都是？ 渥太华。"}, {"a": "开罗", "opts": ["柏林", "墨西哥城", "里斯本", "开罗"], "q": "埃及的首都是？", "why": "记住这个对应关系：埃及的首都是？ 开罗。"}, {"a": "伊斯兰堡", "opts": ["罗马", "布宜诺斯艾利斯", "首尔", "伊斯兰堡"], "q": "巴基斯坦的首都是？", "why": "记住这个对应关系：巴基斯坦的首都是？ 伊斯兰堡。"}]};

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


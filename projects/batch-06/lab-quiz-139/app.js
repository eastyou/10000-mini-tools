// 世界首都答题·快速抢答基础版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "伊斯兰堡", "opts": ["雅典", "华沙", "巴格达", "伊斯兰堡"], "q": "巴基斯坦的首都是？", "why": "记住这个对应关系：巴基斯坦的首都是？ 伊斯兰堡。"}, {"a": "赫尔辛基", "opts": ["巴格达", "新加坡", "吉隆坡", "赫尔辛基"], "q": "芬兰的首都是？", "why": "记住这个对应关系：芬兰的首都是？ 赫尔辛基。"}, {"a": "伦敦", "opts": ["阿姆斯特丹", "堪培拉", "新德里", "伦敦"], "q": "英国的首都是？", "why": "记住这个对应关系：英国的首都是？ 伦敦。"}, {"a": "新加坡", "opts": ["伯尔尼", "马德里", "华沙", "新加坡"], "q": "新加坡的首都是？", "why": "记住这个对应关系：新加坡的首都是？ 新加坡。"}, {"a": "内罗毕", "opts": ["雅典", "马德里", "伊斯兰堡", "内罗毕"], "q": "肯尼亚的首都是？", "why": "记住这个对应关系：肯尼亚的首都是？ 内罗毕。"}, {"a": "哥本哈根", "opts": ["渥太华", "巴西利亚", "新加坡", "哥本哈根"], "q": "丹麦的首都是？", "why": "记住这个对应关系：丹麦的首都是？ 哥本哈根。"}, {"a": "利马", "opts": ["首尔", "阿姆斯特丹", "墨西哥城", "利马"], "q": "秘鲁的首都是？", "why": "记住这个对应关系：秘鲁的首都是？ 利马。"}, {"a": "里斯本", "opts": ["马尼拉", "柏林", "巴西利亚", "里斯本"], "q": "葡萄牙的首都是？", "why": "记住这个对应关系：葡萄牙的首都是？ 里斯本。"}, {"a": "曼谷", "opts": ["北京", "利马", "罗马", "曼谷"], "q": "泰国的首都是？", "why": "记住这个对应关系：泰国的首都是？ 曼谷。"}]};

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


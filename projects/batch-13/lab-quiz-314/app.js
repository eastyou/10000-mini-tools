// 世界首都答题·标准问答挑战版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "新德里", "opts": ["渥太华", "巴格达", "东京", "新德里"], "q": "印度的首都是？", "why": "记住这个对应关系：印度的首都是？ 新德里。"}, {"a": "莫斯科", "opts": ["东京", "河内", "开罗", "莫斯科"], "q": "俄罗斯的首都是？", "why": "记住这个对应关系：俄罗斯的首都是？ 莫斯科。"}, {"a": "伊斯兰堡", "opts": ["利马", "里斯本", "内罗毕", "伊斯兰堡"], "q": "巴基斯坦的首都是？", "why": "记住这个对应关系：巴基斯坦的首都是？ 伊斯兰堡。"}, {"a": "布宜诺斯艾利斯", "opts": ["伦敦", "马德里", "新加坡", "布宜诺斯艾利斯"], "q": "阿根廷的首都是？", "why": "记住这个对应关系：阿根廷的首都是？ 布宜诺斯艾利斯。"}, {"a": "内罗毕", "opts": ["河内", "德黑兰", "吉隆坡", "内罗毕"], "q": "肯尼亚的首都是？", "why": "记住这个对应关系：肯尼亚的首都是？ 内罗毕。"}, {"a": "渥太华", "opts": ["墨西哥城", "巴格达", "惠灵顿", "渥太华"], "q": "加拿大的首都是？", "why": "记住这个对应关系：加拿大的首都是？ 渥太华。"}, {"a": "新加坡", "opts": ["巴西利亚", "雅典", "伦敦", "新加坡"], "q": "新加坡的首都是？", "why": "记住这个对应关系：新加坡的首都是？ 新加坡。"}, {"a": "巴黎", "opts": ["伦敦", "马尼拉", "伊斯兰堡", "巴黎"], "q": "法国的首都是？", "why": "记住这个对应关系：法国的首都是？ 巴黎。"}, {"a": "利马", "opts": ["内罗毕", "河内", "德黑兰", "利马"], "q": "秘鲁的首都是？", "why": "记住这个对应关系：秘鲁的首都是？ 利马。"}, {"a": "惠灵顿", "opts": ["巴西利亚", "内罗毕", "吉隆坡", "惠灵顿"], "q": "新西兰的首都是？", "why": "记住这个对应关系：新西兰的首都是？ 惠灵顿。"}, {"a": "马尼拉", "opts": ["北京", "圣地亚哥", "开罗", "马尼拉"], "q": "菲律宾的首都是？", "why": "记住这个对应关系：菲律宾的首都是？ 马尼拉。"}]};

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


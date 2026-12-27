// 首都反查国家答题·标准问答基础版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "瑞典", "opts": ["挪威", "巴基斯坦", "埃及", "瑞典"], "q": "首都是“斯德哥尔摩”的国家是？", "why": "记住这个对应关系：首都是“斯德哥尔摩”的国家是？ 瑞典。"}, {"a": "马来西亚", "opts": ["肯尼亚", "巴西", "日本", "马来西亚"], "q": "首都是“吉隆坡”的国家是？", "why": "记住这个对应关系：首都是“吉隆坡”的国家是？ 马来西亚。"}, {"a": "土耳其", "opts": ["马来西亚", "瑞士", "印度", "土耳其"], "q": "首都是“安卡拉”的国家是？", "why": "记住这个对应关系：首都是“安卡拉”的国家是？ 土耳其。"}, {"a": "俄罗斯", "opts": ["波兰", "埃及", "印度尼西亚", "俄罗斯"], "q": "首都是“莫斯科”的国家是？", "why": "记住这个对应关系：首都是“莫斯科”的国家是？ 俄罗斯。"}, {"a": "巴西", "opts": ["新加坡", "土耳其", "埃及", "巴西"], "q": "首都是“巴西利亚”的国家是？", "why": "记住这个对应关系：首都是“巴西利亚”的国家是？ 巴西。"}, {"a": "巴基斯坦", "opts": ["巴西", "土耳其", "加拿大", "巴基斯坦"], "q": "首都是“伊斯兰堡”的国家是？", "why": "记住这个对应关系：首都是“伊斯兰堡”的国家是？ 巴基斯坦。"}, {"a": "新西兰", "opts": ["阿根廷", "巴西", "意大利", "新西兰"], "q": "首都是“惠灵顿”的国家是？", "why": "记住这个对应关系：首都是“惠灵顿”的国家是？ 新西兰。"}, {"a": "越南", "opts": ["新西兰", "西班牙", "土耳其", "越南"], "q": "首都是“河内”的国家是？", "why": "记住这个对应关系：首都是“河内”的国家是？ 越南。"}, {"a": "印度", "opts": ["日本", "荷兰", "英国", "印度"], "q": "首都是“新德里”的国家是？", "why": "记住这个对应关系：首都是“新德里”的国家是？ 印度。"}]};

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


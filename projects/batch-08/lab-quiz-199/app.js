// 首都反查国家答题·趣味挑战基础版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "葡萄牙", "opts": ["波兰", "德国", "新西兰", "葡萄牙"], "q": "首都是“里斯本”的国家是？", "why": "记住这个对应关系：首都是“里斯本”的国家是？ 葡萄牙。"}, {"a": "澳大利亚", "opts": ["日本", "越南", "泰国", "澳大利亚"], "q": "首都是“堪培拉”的国家是？", "why": "记住这个对应关系：首都是“堪培拉”的国家是？ 澳大利亚。"}, {"a": "德国", "opts": ["韩国", "西班牙", "土耳其", "德国"], "q": "首都是“柏林”的国家是？", "why": "记住这个对应关系：首都是“柏林”的国家是？ 德国。"}, {"a": "伊朗", "opts": ["挪威", "伊拉克", "葡萄牙", "伊朗"], "q": "首都是“德黑兰”的国家是？", "why": "记住这个对应关系：首都是“德黑兰”的国家是？ 伊朗。"}, {"a": "瑞典", "opts": ["德国", "荷兰", "奥地利", "瑞典"], "q": "首都是“斯德哥尔摩”的国家是？", "why": "记住这个对应关系：首都是“斯德哥尔摩”的国家是？ 瑞典。"}, {"a": "韩国", "opts": ["葡萄牙", "阿根廷", "法国", "韩国"], "q": "首都是“首尔”的国家是？", "why": "记住这个对应关系：首都是“首尔”的国家是？ 韩国。"}, {"a": "马来西亚", "opts": ["伊拉克", "越南", "智利", "马来西亚"], "q": "首都是“吉隆坡”的国家是？", "why": "记住这个对应关系：首都是“吉隆坡”的国家是？ 马来西亚。"}, {"a": "新西兰", "opts": ["巴基斯坦", "波兰", "伊朗", "新西兰"], "q": "首都是“惠灵顿”的国家是？", "why": "记住这个对应关系：首都是“惠灵顿”的国家是？ 新西兰。"}, {"a": "秘鲁", "opts": ["西班牙", "马来西亚", "法国", "秘鲁"], "q": "首都是“利马”的国家是？", "why": "记住这个对应关系：首都是“利马”的国家是？ 秘鲁。"}]};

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


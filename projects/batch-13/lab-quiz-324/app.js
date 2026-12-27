// 首都反查国家答题·标准问答挑战版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "巴基斯坦", "opts": ["印度尼西亚", "芬兰", "德国", "巴基斯坦"], "q": "首都是“伊斯兰堡”的国家是？", "why": "记住这个对应关系：首都是“伊斯兰堡”的国家是？ 巴基斯坦。"}, {"a": "新西兰", "opts": ["阿根廷", "越南", "伊朗", "新西兰"], "q": "首都是“惠灵顿”的国家是？", "why": "记住这个对应关系：首都是“惠灵顿”的国家是？ 新西兰。"}, {"a": "智利", "opts": ["越南", "波兰", "西班牙", "智利"], "q": "首都是“圣地亚哥”的国家是？", "why": "记住这个对应关系：首都是“圣地亚哥”的国家是？ 智利。"}, {"a": "葡萄牙", "opts": ["秘鲁", "埃及", "瑞士", "葡萄牙"], "q": "首都是“里斯本”的国家是？", "why": "记住这个对应关系：首都是“里斯本”的国家是？ 葡萄牙。"}, {"a": "希腊", "opts": ["挪威", "澳大利亚", "中国", "希腊"], "q": "首都是“雅典”的国家是？", "why": "记住这个对应关系：首都是“雅典”的国家是？ 希腊。"}, {"a": "加拿大", "opts": ["波兰", "阿根廷", "法国", "加拿大"], "q": "首都是“渥太华”的国家是？", "why": "记住这个对应关系：首都是“渥太华”的国家是？ 加拿大。"}, {"a": "印度", "opts": ["土耳其", "瑞士", "俄罗斯", "印度"], "q": "首都是“新德里”的国家是？", "why": "记住这个对应关系：首都是“新德里”的国家是？ 印度。"}, {"a": "法国", "opts": ["土耳其", "加拿大", "荷兰", "法国"], "q": "首都是“巴黎”的国家是？", "why": "记住这个对应关系：首都是“巴黎”的国家是？ 法国。"}, {"a": "波兰", "opts": ["智利", "丹麦", "希腊", "波兰"], "q": "首都是“华沙”的国家是？", "why": "记住这个对应关系：首都是“华沙”的国家是？ 波兰。"}, {"a": "日本", "opts": ["奥地利", "法国", "中国", "日本"], "q": "首都是“东京”的国家是？", "why": "记住这个对应关系：首都是“东京”的国家是？ 日本。"}, {"a": "越南", "opts": ["加拿大", "葡萄牙", "挪威", "越南"], "q": "首都是“河内”的国家是？", "why": "记住这个对应关系：首都是“河内”的国家是？ 越南。"}]};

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


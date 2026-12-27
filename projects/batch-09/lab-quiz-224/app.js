// 首都反查国家答题·标准问答进阶版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "波兰", "opts": ["英国", "巴基斯坦", "葡萄牙", "波兰"], "q": "首都是“华沙”的国家是？", "why": "记住这个对应关系：首都是“华沙”的国家是？ 波兰。"}, {"a": "泰国", "opts": ["阿根廷", "瑞士", "澳大利亚", "泰国"], "q": "首都是“曼谷”的国家是？", "why": "记住这个对应关系：首都是“曼谷”的国家是？ 泰国。"}, {"a": "智利", "opts": ["巴西", "希腊", "挪威", "智利"], "q": "首都是“圣地亚哥”的国家是？", "why": "记住这个对应关系：首都是“圣地亚哥”的国家是？ 智利。"}, {"a": "芬兰", "opts": ["埃及", "俄罗斯", "瑞典", "芬兰"], "q": "首都是“赫尔辛基”的国家是？", "why": "记住这个对应关系：首都是“赫尔辛基”的国家是？ 芬兰。"}, {"a": "德国", "opts": ["菲律宾", "伊拉克", "芬兰", "德国"], "q": "首都是“柏林”的国家是？", "why": "记住这个对应关系：首都是“柏林”的国家是？ 德国。"}, {"a": "越南", "opts": ["新西兰", "德国", "中国", "越南"], "q": "首都是“河内”的国家是？", "why": "记住这个对应关系：首都是“河内”的国家是？ 越南。"}, {"a": "印度尼西亚", "opts": ["肯尼亚", "泰国", "芬兰", "印度尼西亚"], "q": "首都是“雅加达”的国家是？", "why": "记住这个对应关系：首都是“雅加达”的国家是？ 印度尼西亚。"}, {"a": "巴基斯坦", "opts": ["印度尼西亚", "韩国", "阿根廷", "巴基斯坦"], "q": "首都是“伊斯兰堡”的国家是？", "why": "记住这个对应关系：首都是“伊斯兰堡”的国家是？ 巴基斯坦。"}, {"a": "秘鲁", "opts": ["马来西亚", "俄罗斯", "挪威", "秘鲁"], "q": "首都是“利马”的国家是？", "why": "记住这个对应关系：首都是“利马”的国家是？ 秘鲁。"}, {"a": "菲律宾", "opts": ["西班牙", "阿根廷", "智利", "菲律宾"], "q": "首都是“马尼拉”的国家是？", "why": "记住这个对应关系：首都是“马尼拉”的国家是？ 菲律宾。"}]};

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


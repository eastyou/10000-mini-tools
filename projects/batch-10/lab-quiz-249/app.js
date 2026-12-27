// 首都反查国家答题·快速抢答进阶版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "葡萄牙", "opts": ["芬兰", "巴基斯坦", "瑞典", "葡萄牙"], "q": "首都是“里斯本”的国家是？", "why": "记住这个对应关系：首都是“里斯本”的国家是？ 葡萄牙。"}, {"a": "菲律宾", "opts": ["丹麦", "秘鲁", "越南", "菲律宾"], "q": "首都是“马尼拉”的国家是？", "why": "记住这个对应关系：首都是“马尼拉”的国家是？ 菲律宾。"}, {"a": "新加坡", "opts": ["菲律宾", "伊拉克", "奥地利", "新加坡"], "q": "首都是“新加坡”的国家是？", "why": "记住这个对应关系：首都是“新加坡”的国家是？ 新加坡。"}, {"a": "西班牙", "opts": ["加拿大", "埃及", "土耳其", "西班牙"], "q": "首都是“马德里”的国家是？", "why": "记住这个对应关系：首都是“马德里”的国家是？ 西班牙。"}, {"a": "荷兰", "opts": ["土耳其", "阿根廷", "埃及", "荷兰"], "q": "首都是“阿姆斯特丹”的国家是？", "why": "记住这个对应关系：首都是“阿姆斯特丹”的国家是？ 荷兰。"}, {"a": "奥地利", "opts": ["澳大利亚", "埃及", "伊拉克", "奥地利"], "q": "首都是“维也纳”的国家是？", "why": "记住这个对应关系：首都是“维也纳”的国家是？ 奥地利。"}, {"a": "土耳其", "opts": ["意大利", "秘鲁", "瑞典", "土耳其"], "q": "首都是“安卡拉”的国家是？", "why": "记住这个对应关系：首都是“安卡拉”的国家是？ 土耳其。"}, {"a": "巴基斯坦", "opts": ["法国", "韩国", "澳大利亚", "巴基斯坦"], "q": "首都是“伊斯兰堡”的国家是？", "why": "记住这个对应关系：首都是“伊斯兰堡”的国家是？ 巴基斯坦。"}, {"a": "挪威", "opts": ["印度尼西亚", "土耳其", "韩国", "挪威"], "q": "首都是“奥斯陆”的国家是？", "why": "记住这个对应关系：首都是“奥斯陆”的国家是？ 挪威。"}, {"a": "丹麦", "opts": ["埃及", "法国", "芬兰", "丹麦"], "q": "首都是“哥本哈根”的国家是？", "why": "记住这个对应关系：首都是“哥本哈根”的国家是？ 丹麦。"}]};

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


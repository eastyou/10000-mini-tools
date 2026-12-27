// 首都反查国家答题·快速抢答大师版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "印度尼西亚", "opts": ["荷兰", "新加坡", "菲律宾", "印度尼西亚"], "q": "首都是“雅加达”的国家是？", "why": "记住这个对应关系：首都是“雅加达”的国家是？ 印度尼西亚。"}, {"a": "埃及", "opts": ["韩国", "墨西哥", "芬兰", "埃及"], "q": "首都是“开罗”的国家是？", "why": "记住这个对应关系：首都是“开罗”的国家是？ 埃及。"}, {"a": "丹麦", "opts": ["墨西哥", "阿根廷", "荷兰", "丹麦"], "q": "首都是“哥本哈根”的国家是？", "why": "记住这个对应关系：首都是“哥本哈根”的国家是？ 丹麦。"}, {"a": "越南", "opts": ["伊朗", "智利", "荷兰", "越南"], "q": "首都是“河内”的国家是？", "why": "记住这个对应关系：首都是“河内”的国家是？ 越南。"}, {"a": "中国", "opts": ["挪威", "土耳其", "伊拉克", "中国"], "q": "首都是“北京”的国家是？", "why": "记住这个对应关系：首都是“北京”的国家是？ 中国。"}, {"a": "泰国", "opts": ["意大利", "土耳其", "菲律宾", "泰国"], "q": "首都是“曼谷”的国家是？", "why": "记住这个对应关系：首都是“曼谷”的国家是？ 泰国。"}, {"a": "意大利", "opts": ["希腊", "菲律宾", "法国", "意大利"], "q": "首都是“罗马”的国家是？", "why": "记住这个对应关系：首都是“罗马”的国家是？ 意大利。"}, {"a": "马来西亚", "opts": ["希腊", "菲律宾", "秘鲁", "马来西亚"], "q": "首都是“吉隆坡”的国家是？", "why": "记住这个对应关系：首都是“吉隆坡”的国家是？ 马来西亚。"}, {"a": "荷兰", "opts": ["丹麦", "新加坡", "希腊", "荷兰"], "q": "首都是“阿姆斯特丹”的国家是？", "why": "记住这个对应关系：首都是“阿姆斯特丹”的国家是？ 荷兰。"}, {"a": "挪威", "opts": ["瑞士", "葡萄牙", "马来西亚", "挪威"], "q": "首都是“奥斯陆”的国家是？", "why": "记住这个对应关系：首都是“奥斯陆”的国家是？ 挪威。"}, {"a": "葡萄牙", "opts": ["新加坡", "法国", "芬兰", "葡萄牙"], "q": "首都是“里斯本”的国家是？", "why": "记住这个对应关系：首都是“里斯本”的国家是？ 葡萄牙。"}, {"a": "奥地利", "opts": ["智利", "日本", "澳大利亚", "奥地利"], "q": "首都是“维也纳”的国家是？", "why": "记住这个对应关系：首都是“维也纳”的国家是？ 奥地利。"}]};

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


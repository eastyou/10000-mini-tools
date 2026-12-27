// 首都反查国家答题·错题巩固大师版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "肯尼亚", "opts": ["葡萄牙", "阿根廷", "荷兰", "肯尼亚"], "q": "首都是“内罗毕”的国家是？", "why": "记住这个对应关系：首都是“内罗毕”的国家是？ 肯尼亚。"}, {"a": "土耳其", "opts": ["马来西亚", "埃及", "肯尼亚", "土耳其"], "q": "首都是“安卡拉”的国家是？", "why": "记住这个对应关系：首都是“安卡拉”的国家是？ 土耳其。"}, {"a": "芬兰", "opts": ["越南", "阿根廷", "印度尼西亚", "芬兰"], "q": "首都是“赫尔辛基”的国家是？", "why": "记住这个对应关系：首都是“赫尔辛基”的国家是？ 芬兰。"}, {"a": "奥地利", "opts": ["马来西亚", "埃及", "德国", "奥地利"], "q": "首都是“维也纳”的国家是？", "why": "记住这个对应关系：首都是“维也纳”的国家是？ 奥地利。"}, {"a": "俄罗斯", "opts": ["西班牙", "印度", "澳大利亚", "俄罗斯"], "q": "首都是“莫斯科”的国家是？", "why": "记住这个对应关系：首都是“莫斯科”的国家是？ 俄罗斯。"}, {"a": "菲律宾", "opts": ["挪威", "巴基斯坦", "印度", "菲律宾"], "q": "首都是“马尼拉”的国家是？", "why": "记住这个对应关系：首都是“马尼拉”的国家是？ 菲律宾。"}, {"a": "印度", "opts": ["智利", "俄罗斯", "挪威", "印度"], "q": "首都是“新德里”的国家是？", "why": "记住这个对应关系：首都是“新德里”的国家是？ 印度。"}, {"a": "印度尼西亚", "opts": ["葡萄牙", "澳大利亚", "意大利", "印度尼西亚"], "q": "首都是“雅加达”的国家是？", "why": "记住这个对应关系：首都是“雅加达”的国家是？ 印度尼西亚。"}, {"a": "巴西", "opts": ["马来西亚", "新加坡", "瑞典", "巴西"], "q": "首都是“巴西利亚”的国家是？", "why": "记住这个对应关系：首都是“巴西利亚”的国家是？ 巴西。"}, {"a": "伊拉克", "opts": ["墨西哥", "俄罗斯", "中国", "伊拉克"], "q": "首都是“巴格达”的国家是？", "why": "记住这个对应关系：首都是“巴格达”的国家是？ 伊拉克。"}, {"a": "意大利", "opts": ["希腊", "挪威", "秘鲁", "意大利"], "q": "首都是“罗马”的国家是？", "why": "记住这个对应关系：首都是“罗马”的国家是？ 意大利。"}, {"a": "马来西亚", "opts": ["俄罗斯", "日本", "德国", "马来西亚"], "q": "首都是“吉隆坡”的国家是？", "why": "记住这个对应关系：首都是“吉隆坡”的国家是？ 马来西亚。"}]};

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


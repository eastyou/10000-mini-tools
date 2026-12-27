// 首都反查国家答题·错题巩固进阶版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "新加坡", "opts": ["巴基斯坦", "丹麦", "加拿大", "新加坡"], "q": "首都是“新加坡”的国家是？", "why": "记住这个对应关系：首都是“新加坡”的国家是？ 新加坡。"}, {"a": "西班牙", "opts": ["瑞士", "巴基斯坦", "新西兰", "西班牙"], "q": "首都是“马德里”的国家是？", "why": "记住这个对应关系：首都是“马德里”的国家是？ 西班牙。"}, {"a": "俄罗斯", "opts": ["加拿大", "巴基斯坦", "日本", "俄罗斯"], "q": "首都是“莫斯科”的国家是？", "why": "记住这个对应关系：首都是“莫斯科”的国家是？ 俄罗斯。"}, {"a": "日本", "opts": ["意大利", "韩国", "智利", "日本"], "q": "首都是“东京”的国家是？", "why": "记住这个对应关系：首都是“东京”的国家是？ 日本。"}, {"a": "印度尼西亚", "opts": ["阿根廷", "荷兰", "瑞士", "印度尼西亚"], "q": "首都是“雅加达”的国家是？", "why": "记住这个对应关系：首都是“雅加达”的国家是？ 印度尼西亚。"}, {"a": "瑞典", "opts": ["巴基斯坦", "秘鲁", "伊朗", "瑞典"], "q": "首都是“斯德哥尔摩”的国家是？", "why": "记住这个对应关系：首都是“斯德哥尔摩”的国家是？ 瑞典。"}, {"a": "巴西", "opts": ["奥地利", "瑞典", "埃及", "巴西"], "q": "首都是“巴西利亚”的国家是？", "why": "记住这个对应关系：首都是“巴西利亚”的国家是？ 巴西。"}, {"a": "菲律宾", "opts": ["肯尼亚", "巴西", "韩国", "菲律宾"], "q": "首都是“马尼拉”的国家是？", "why": "记住这个对应关系：首都是“马尼拉”的国家是？ 菲律宾。"}, {"a": "印度", "opts": ["秘鲁", "加拿大", "巴基斯坦", "印度"], "q": "首都是“新德里”的国家是？", "why": "记住这个对应关系：首都是“新德里”的国家是？ 印度。"}, {"a": "智利", "opts": ["土耳其", "巴基斯坦", "奥地利", "智利"], "q": "首都是“圣地亚哥”的国家是？", "why": "记住这个对应关系：首都是“圣地亚哥”的国家是？ 智利。"}]};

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


// 首都反查国家答题·错题巩固挑战版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "奥地利", "opts": ["阿根廷", "法国", "英国", "奥地利"], "q": "首都是“维也纳”的国家是？", "why": "记住这个对应关系：首都是“维也纳”的国家是？ 奥地利。"}, {"a": "俄罗斯", "opts": ["加拿大", "瑞典", "泰国", "俄罗斯"], "q": "首都是“莫斯科”的国家是？", "why": "记住这个对应关系：首都是“莫斯科”的国家是？ 俄罗斯。"}, {"a": "巴西", "opts": ["新西兰", "加拿大", "阿根廷", "巴西"], "q": "首都是“巴西利亚”的国家是？", "why": "记住这个对应关系：首都是“巴西利亚”的国家是？ 巴西。"}, {"a": "加拿大", "opts": ["伊朗", "瑞士", "巴西", "加拿大"], "q": "首都是“渥太华”的国家是？", "why": "记住这个对应关系：首都是“渥太华”的国家是？ 加拿大。"}, {"a": "越南", "opts": ["俄罗斯", "伊拉克", "西班牙", "越南"], "q": "首都是“河内”的国家是？", "why": "记住这个对应关系：首都是“河内”的国家是？ 越南。"}, {"a": "韩国", "opts": ["加拿大", "荷兰", "瑞士", "韩国"], "q": "首都是“首尔”的国家是？", "why": "记住这个对应关系：首都是“首尔”的国家是？ 韩国。"}, {"a": "阿根廷", "opts": ["加拿大", "芬兰", "英国", "阿根廷"], "q": "首都是“布宜诺斯艾利斯”的国家是？", "why": "记住这个对应关系：首都是“布宜诺斯艾利斯”的国家是？ 阿根廷。"}, {"a": "智利", "opts": ["菲律宾", "肯尼亚", "秘鲁", "智利"], "q": "首都是“圣地亚哥”的国家是？", "why": "记住这个对应关系：首都是“圣地亚哥”的国家是？ 智利。"}, {"a": "伊拉克", "opts": ["希腊", "伊朗", "荷兰", "伊拉克"], "q": "首都是“巴格达”的国家是？", "why": "记住这个对应关系：首都是“巴格达”的国家是？ 伊拉克。"}, {"a": "瑞士", "opts": ["加拿大", "新加坡", "韩国", "瑞士"], "q": "首都是“伯尔尼”的国家是？", "why": "记住这个对应关系：首都是“伯尔尼”的国家是？ 瑞士。"}, {"a": "泰国", "opts": ["加拿大", "智利", "新加坡", "泰国"], "q": "首都是“曼谷”的国家是？", "why": "记住这个对应关系：首都是“曼谷”的国家是？ 泰国。"}]};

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


// 世界河流答题·快速抢答大师版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "亚马孙河", "opts": ["塞纳河", "密西西比河", "恒河", "亚马孙河"], "q": "南美洲最大的河流是？", "why": "记住这个对应关系：南美洲最大的河流是？ 亚马孙河。"}, {"a": "塞纳河", "opts": ["泰晤士河", "亚马孙河", "广州", "塞纳河"], "q": "流经巴黎的河流是？", "why": "记住这个对应关系：流经巴黎的河流是？ 塞纳河。"}, {"a": "泰晤士河", "opts": ["伏尔加河", "黑龙江", "恒河", "泰晤士河"], "q": "流经伦敦的河流是？", "why": "记住这个对应关系：流经伦敦的河流是？ 泰晤士河。"}, {"a": "黑龙江", "opts": ["恒河", "亚马孙河", "密西西比河", "黑龙江"], "q": "中国东北的界河是？", "why": "记住这个对应关系：中国东北的界河是？ 黑龙江。"}, {"a": "尼罗河", "opts": ["广州", "伏尔加河", "密西西比河", "尼罗河"], "q": "世界最长的河流是？", "why": "记住这个对应关系：世界最长的河流是？ 尼罗河。"}, {"a": "广州", "opts": ["伏尔加河", "黑龙江", "黄河", "广州"], "q": "珠江的入海口城市是？", "why": "记住这个对应关系：珠江的入海口城市是？ 广州。"}, {"a": "长江", "opts": ["泰晤士河", "亚马孙河", "黑龙江", "长江"], "q": "中国最长的河流是？", "why": "记住这个对应关系：中国最长的河流是？ 长江。"}, {"a": "尼罗河", "opts": ["恒河", "黑龙江", "塞纳河", "尼罗河"], "q": "流经开罗的河流是？", "why": "记住这个对应关系：流经开罗的河流是？ 尼罗河。"}, {"a": "恒河", "opts": ["塞纳河", "广州", "亚马孙河", "恒河"], "q": "印度的母亲河是？", "why": "记住这个对应关系：印度的母亲河是？ 恒河。"}, {"a": "密西西比河", "opts": ["尼罗河", "泰晤士河", "黑龙江", "密西西比河"], "q": "美国的母亲河是？", "why": "记住这个对应关系：美国的母亲河是？ 密西西比河。"}, {"a": "黄河", "opts": ["伏尔加河", "亚马孙河", "黑龙江", "黄河"], "q": "中国第二长河是？", "why": "记住这个对应关系：中国第二长河是？ 黄河。"}, {"a": "伏尔加河", "opts": ["黑龙江", "恒河", "黄河", "伏尔加河"], "q": "俄罗斯的母亲河是？", "why": "记住这个对应关系：俄罗斯的母亲河是？ 伏尔加河。"}]};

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


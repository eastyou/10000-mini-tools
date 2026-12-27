// 英语词汇·食物答题·快速抢答大师版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "鸡蛋", "opts": ["奶酪", "桃子", "面包", "鸡蛋"], "q": "“egg”的意思是？", "why": "记住这个对应关系：“egg”的意思是？ 鸡蛋。"}, {"a": "面条", "opts": ["蛋糕", "鸡蛋", "汤", "面条"], "q": "“noodle”的意思是？", "why": "记住这个对应关系：“noodle”的意思是？ 面条。"}, {"a": "面包", "opts": ["葡萄", "鸡蛋", "沙拉", "面包"], "q": "“bread”的意思是？", "why": "记住这个对应关系：“bread”的意思是？ 面包。"}, {"a": "奶酪", "opts": ["沙拉", "米饭", "面包", "奶酪"], "q": "“cheese”的意思是？", "why": "记住这个对应关系：“cheese”的意思是？ 奶酪。"}, {"a": "汤", "opts": ["面条", "鸡蛋", "葡萄", "汤"], "q": "“soup”的意思是？", "why": "记住这个对应关系：“soup”的意思是？ 汤。"}, {"a": "柠檬", "opts": ["橙子", "奶酪", "苹果", "柠檬"], "q": "“lemon”的意思是？", "why": "记住这个对应关系：“lemon”的意思是？ 柠檬。"}, {"a": "橙子", "opts": ["奶酪", "沙拉", "香蕉", "橙子"], "q": "“orange”的意思是？", "why": "记住这个对应关系：“orange”的意思是？ 橙子。"}, {"a": "香蕉", "opts": ["汤", "面条", "面包", "香蕉"], "q": "“banana”的意思是？", "why": "记住这个对应关系：“banana”的意思是？ 香蕉。"}, {"a": "葡萄", "opts": ["汤", "奶酪", "牛奶", "葡萄"], "q": "“grape”的意思是？", "why": "记住这个对应关系：“grape”的意思是？ 葡萄。"}, {"a": "沙拉", "opts": ["香蕉", "橙子", "桃子", "沙拉"], "q": "“salad”的意思是？", "why": "记住这个对应关系：“salad”的意思是？ 沙拉。"}, {"a": "桃子", "opts": ["香蕉", "汤", "苹果", "桃子"], "q": "“peach”的意思是？", "why": "记住这个对应关系：“peach”的意思是？ 桃子。"}, {"a": "蜂蜜", "opts": ["面包", "奶酪", "米饭", "蜂蜜"], "q": "“honey”的意思是？", "why": "记住这个对应关系：“honey”的意思是？ 蜂蜜。"}]};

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


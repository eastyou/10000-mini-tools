// 英语词汇·天气季节答题·趣味挑战进阶版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "温暖", "opts": ["雾", "夏天", "冬天", "温暖"], "q": "“warm”的意思是？", "why": "记住这个对应关系：“warm”的意思是？ 温暖。"}, {"a": "彩虹", "opts": ["春天", "霜", "寒冷", "彩虹"], "q": "“rainbow”的意思是？", "why": "记住这个对应关系：“rainbow”的意思是？ 彩虹。"}, {"a": "暴风雨", "opts": ["温暖", "冰", "晴朗", "暴风雨"], "q": "“storm”的意思是？", "why": "记住这个对应关系：“storm”的意思是？ 暴风雨。"}, {"a": "秋天", "opts": ["夏天", "晴朗", "炎热", "秋天"], "q": "“autumn”的意思是？", "why": "记住这个对应关系：“autumn”的意思是？ 秋天。"}, {"a": "炎热", "opts": ["微风", "冰", "暴风雨", "炎热"], "q": "“hot”的意思是？", "why": "记住这个对应关系：“hot”的意思是？ 炎热。"}, {"a": "春天", "opts": ["晴朗", "彩虹", "冬天", "春天"], "q": "“spring”的意思是？", "why": "记住这个对应关系：“spring”的意思是？ 春天。"}, {"a": "雷", "opts": ["微风", "炎热", "霜", "雷"], "q": "“thunder”的意思是？", "why": "记住这个对应关系：“thunder”的意思是？ 雷。"}, {"a": "寒冷", "opts": ["暴风雨", "冰", "炎热", "寒冷"], "q": "“cold”的意思是？", "why": "记住这个对应关系：“cold”的意思是？ 寒冷。"}, {"a": "晴朗", "opts": ["微风", "霜", "夏天", "晴朗"], "q": "“sunny”的意思是？", "why": "记住这个对应关系：“sunny”的意思是？ 晴朗。"}, {"a": "冬天", "opts": ["霜", "雾", "雷", "冬天"], "q": "“winter”的意思是？", "why": "记住这个对应关系：“winter”的意思是？ 冬天。"}]};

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


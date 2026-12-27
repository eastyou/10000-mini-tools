// 太阳系天体答题·标准问答大师版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "彗星", "opts": ["天王星", "木星", "地球", "彗星"], "q": "拖着长尾巴的天体是？", "why": "记住这个对应关系：拖着长尾巴的天体是？ 彗星。"}, {"a": "太阳", "opts": ["地球", "月球", "火星", "太阳"], "q": "太阳系的中心天体是？", "why": "记住这个对应关系：太阳系的中心天体是？ 太阳。"}, {"a": "月球", "opts": ["彗星", "火星", "海王星", "月球"], "q": "地球的天然卫星是？", "why": "记住这个对应关系：地球的天然卫星是？ 月球。"}, {"a": "土星", "opts": ["太阳", "小行星带", "地球", "土星"], "q": "有明显光环的行星是？", "why": "记住这个对应关系：有明显光环的行星是？ 土星。"}, {"a": "地球", "opts": ["水星", "火星", "小行星带", "地球"], "q": "我们居住的行星是？", "why": "记住这个对应关系：我们居住的行星是？ 地球。"}, {"a": "火星", "opts": ["月球", "土星", "水星", "火星"], "q": "红色的行星是？", "why": "记住这个对应关系：红色的行星是？ 火星。"}, {"a": "水星", "opts": ["彗星", "土星", "金星", "水星"], "q": "离太阳最近的行星是？", "why": "记住这个对应关系：离太阳最近的行星是？ 水星。"}, {"a": "小行星带", "opts": ["木星", "天王星", "地球", "小行星带"], "q": "火星和木星之间的小天体带是？", "why": "记住这个对应关系：火星和木星之间的小天体带是？ 小行星带。"}, {"a": "天王星", "opts": ["小行星带", "海王星", "地球", "天王星"], "q": "侧躺着自转的行星是？", "why": "记住这个对应关系：侧躺着自转的行星是？ 天王星。"}, {"a": "金星", "opts": ["土星", "小行星带", "火星", "金星"], "q": "最热的行星是？", "why": "记住这个对应关系：最热的行星是？ 金星。"}, {"a": "海王星", "opts": ["木星", "太阳", "地球", "海王星"], "q": "离太阳最远的行星是？", "why": "记住这个对应关系：离太阳最远的行星是？ 海王星。"}, {"a": "木星", "opts": ["地球", "小行星带", "彗星", "木星"], "q": "最大的行星是？", "why": "记住这个对应关系：最大的行星是？ 木星。"}]};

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


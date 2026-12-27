// 乐器常识答题·错题巩固大师版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "古琴", "opts": ["萨克斯", "哨片", "吉他", "古琴"], "q": "中国最古老的弹拨乐器之一是？", "why": "记住这个对应关系：中国最古老的弹拨乐器之一是？ 古琴。"}, {"a": "钢琴", "opts": ["哨片", "定音鼓", "单簧管", "钢琴"], "q": "被称为乐器之王的键盘乐器是？", "why": "记住这个对应关系：被称为乐器之王的键盘乐器是？ 钢琴。"}, {"a": "二胡", "opts": ["钢琴", "大号", "小提琴", "二胡"], "q": "只有两根弦的中国乐器是？", "why": "记住这个对应关系：只有两根弦的中国乐器是？ 二胡。"}, {"a": "吉他", "opts": ["单簧管", "定音鼓", "风笛", "吉他"], "q": "西班牙民族乐器是？", "why": "记住这个对应关系：西班牙民族乐器是？ 吉他。"}, {"a": "琵琶", "opts": ["大号", "钢琴", "二胡", "琵琶"], "q": "中国传统四弦乐器是？", "why": "记住这个对应关系：中国传统四弦乐器是？ 琵琶。"}, {"a": "单簧管", "opts": ["定音鼓", "风笛", "哨片", "单簧管"], "q": "靠簧片发声的木管乐器是？", "why": "记住这个对应关系：靠簧片发声的木管乐器是？ 单簧管。"}, {"a": "大号", "opts": ["哨片", "定音鼓", "吉他", "大号"], "q": "最大的铜管乐器是？", "why": "记住这个对应关系：最大的铜管乐器是？ 大号。"}, {"a": "哨片", "opts": ["风笛", "琵琶", "小提琴", "哨片"], "q": "中国吹奏乐器唢呐的发声部件是？", "why": "记住这个对应关系：中国吹奏乐器唢呐的发声部件是？ 哨片。"}, {"a": "小提琴", "opts": ["二胡", "萨克斯", "定音鼓", "小提琴"], "q": "西洋弦乐四重奏的主力是？", "why": "记住这个对应关系：西洋弦乐四重奏的主力是？ 小提琴。"}, {"a": "定音鼓", "opts": ["钢琴", "大号", "哨片", "定音鼓"], "q": "打击乐器中定音的鼓是？", "why": "记住这个对应关系：打击乐器中定音的鼓是？ 定音鼓。"}, {"a": "萨克斯", "opts": ["琵琶", "二胡", "单簧管", "萨克斯"], "q": "爵士乐常用的铜管乐器是？", "why": "记住这个对应关系：爵士乐常用的铜管乐器是？ 萨克斯。"}, {"a": "风笛", "opts": ["定音鼓", "单簧管", "古琴", "风笛"], "q": "苏格兰民族乐器是？", "why": "记住这个对应关系：苏格兰民族乐器是？ 风笛。"}]};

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


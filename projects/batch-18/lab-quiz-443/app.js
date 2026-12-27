// 名山大川答题·快速抢答大师版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "江西", "opts": ["陕西", "黄山", "泰山", "江西"], "q": "庐山所在省是？", "why": "记住这个对应关系：庐山所在省是？ 江西。"}, {"a": "黄山", "opts": ["陕西", "江西", "四川", "黄山"], "q": "中国最著名的奇山是？", "why": "记住这个对应关系：中国最著名的奇山是？ 黄山。"}, {"a": "乞力马扎罗山", "opts": ["阿空加瓜山", "湖北", "德纳里山", "乞力马扎罗山"], "q": "非洲最高峰是？", "why": "记住这个对应关系：非洲最高峰是？ 乞力马扎罗山。"}, {"a": "泰山", "opts": ["湖北", "珠穆朗玛峰", "厄尔布鲁士山", "泰山"], "q": "中国五岳之首是？", "why": "记住这个对应关系：中国五岳之首是？ 泰山。"}, {"a": "厄尔布鲁士山", "opts": ["陕西", "乞力马扎罗山", "富士山", "厄尔布鲁士山"], "q": "欧洲的最高峰是？", "why": "记住这个对应关系：欧洲的最高峰是？ 厄尔布鲁士山。"}, {"a": "富士山", "opts": ["阿空加瓜山", "黄山", "泰山", "富士山"], "q": "日本最高的山是？", "why": "记住这个对应关系：日本最高的山是？ 富士山。"}, {"a": "珠穆朗玛峰", "opts": ["德纳里山", "富士山", "阿空加瓜山", "珠穆朗玛峰"], "q": "世界最高峰是？", "why": "记住这个对应关系：世界最高峰是？ 珠穆朗玛峰。"}, {"a": "四川", "opts": ["阿空加瓜山", "陕西", "富士山", "四川"], "q": "峨眉山所在省是？", "why": "记住这个对应关系：峨眉山所在省是？ 四川。"}, {"a": "湖北", "opts": ["珠穆朗玛峰", "陕西", "德纳里山", "湖北"], "q": "道教名山武当山所在省是？", "why": "记住这个对应关系：道教名山武当山所在省是？ 湖北。"}, {"a": "陕西", "opts": ["珠穆朗玛峰", "厄尔布鲁士山", "富士山", "陕西"], "q": "华山所在省是？", "why": "记住这个对应关系：华山所在省是？ 陕西。"}, {"a": "阿空加瓜山", "opts": ["乞力马扎罗山", "黄山", "湖北", "阿空加瓜山"], "q": "南美洲最高峰是？", "why": "记住这个对应关系：南美洲最高峰是？ 阿空加瓜山。"}, {"a": "德纳里山", "opts": ["乞力马扎罗山", "陕西", "四川", "德纳里山"], "q": "北美洲最高峰是？", "why": "记住这个对应关系：北美洲最高峰是？ 德纳里山。"}]};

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


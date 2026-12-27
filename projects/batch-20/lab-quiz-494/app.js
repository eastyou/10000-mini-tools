// 中国朝代答题·趣味挑战大师版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "杨坚", "opts": ["唐朝", "明朝", "汉朝", "杨坚"], "q": "隋朝的开国皇帝是？", "why": "记住这个对应关系：隋朝的开国皇帝是？ 杨坚。"}, {"a": "秦朝", "opts": ["元朝", "蜀汉", "朱棣", "秦朝"], "q": "秦始皇建立的朝代是？", "why": "记住这个对应关系：秦始皇建立的朝代是？ 秦朝。"}, {"a": "元朝", "opts": ["明朝", "杨坚", "清朝", "元朝"], "q": "忽必烈建立的朝代是？", "why": "记住这个对应关系：忽必烈建立的朝代是？ 元朝。"}, {"a": "李渊", "opts": ["夏朝", "宋朝", "元朝", "李渊"], "q": "唐朝的开国皇帝是？", "why": "记住这个对应关系：唐朝的开国皇帝是？ 李渊。"}, {"a": "宋朝", "opts": ["蜀汉", "朱棣", "唐朝", "宋朝"], "q": "赵匡胤建立的朝代是？", "why": "记住这个对应关系：赵匡胤建立的朝代是？ 宋朝。"}, {"a": "唐朝", "opts": ["汉朝", "李渊", "清朝", "唐朝"], "q": "李世民所在的朝代是？", "why": "记住这个对应关系：李世民所在的朝代是？ 唐朝。"}, {"a": "夏朝", "opts": ["李渊", "汉朝", "杨坚", "夏朝"], "q": "中国第一个世袭王朝是？", "why": "记住这个对应关系：中国第一个世袭王朝是？ 夏朝。"}, {"a": "明朝", "opts": ["朱棣", "汉朝", "元朝", "明朝"], "q": "朱元璋建立的朝代是？", "why": "记住这个对应关系：朱元璋建立的朝代是？ 明朝。"}, {"a": "清朝", "opts": ["李渊", "唐朝", "宋朝", "清朝"], "q": "中国最后一个封建王朝是？", "why": "记住这个对应关系：中国最后一个封建王朝是？ 清朝。"}, {"a": "蜀汉", "opts": ["汉朝", "唐朝", "明朝", "蜀汉"], "q": "三国中刘备建立的政权是？", "why": "记住这个对应关系：三国中刘备建立的政权是？ 蜀汉。"}, {"a": "朱棣", "opts": ["李渊", "元朝", "唐朝", "朱棣"], "q": "明朝迁都北京的皇帝是？", "why": "记住这个对应关系：明朝迁都北京的皇帝是？ 朱棣。"}, {"a": "汉朝", "opts": ["清朝", "蜀汉", "杨坚", "汉朝"], "q": "刘邦建立的朝代是？", "why": "记住这个对应关系：刘邦建立的朝代是？ 汉朝。"}]};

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


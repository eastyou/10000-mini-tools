// 首都反查国家答题·标准问答大师版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "芬兰", "opts": ["波兰", "马来西亚", "墨西哥", "芬兰"], "q": "首都是“赫尔辛基”的国家是？", "why": "记住这个对应关系：首都是“赫尔辛基”的国家是？ 芬兰。"}, {"a": "墨西哥", "opts": ["越南", "伊朗", "阿根廷", "墨西哥"], "q": "首都是“墨西哥城”的国家是？", "why": "记住这个对应关系：首都是“墨西哥城”的国家是？ 墨西哥。"}, {"a": "荷兰", "opts": ["西班牙", "丹麦", "越南", "荷兰"], "q": "首都是“阿姆斯特丹”的国家是？", "why": "记住这个对应关系：首都是“阿姆斯特丹”的国家是？ 荷兰。"}, {"a": "智利", "opts": ["意大利", "马来西亚", "西班牙", "智利"], "q": "首都是“圣地亚哥”的国家是？", "why": "记住这个对应关系：首都是“圣地亚哥”的国家是？ 智利。"}, {"a": "印度", "opts": ["埃及", "新西兰", "巴西", "印度"], "q": "首都是“新德里”的国家是？", "why": "记住这个对应关系：首都是“新德里”的国家是？ 印度。"}, {"a": "英国", "opts": ["印度", "肯尼亚", "瑞士", "英国"], "q": "首都是“伦敦”的国家是？", "why": "记住这个对应关系：首都是“伦敦”的国家是？ 英国。"}, {"a": "德国", "opts": ["新西兰", "肯尼亚", "希腊", "德国"], "q": "首都是“柏林”的国家是？", "why": "记住这个对应关系：首都是“柏林”的国家是？ 德国。"}, {"a": "日本", "opts": ["土耳其", "秘鲁", "西班牙", "日本"], "q": "首都是“东京”的国家是？", "why": "记住这个对应关系：首都是“东京”的国家是？ 日本。"}, {"a": "阿根廷", "opts": ["芬兰", "韩国", "奥地利", "阿根廷"], "q": "首都是“布宜诺斯艾利斯”的国家是？", "why": "记住这个对应关系：首都是“布宜诺斯艾利斯”的国家是？ 阿根廷。"}, {"a": "澳大利亚", "opts": ["英国", "奥地利", "越南", "澳大利亚"], "q": "首都是“堪培拉”的国家是？", "why": "记住这个对应关系：首都是“堪培拉”的国家是？ 澳大利亚。"}, {"a": "越南", "opts": ["巴基斯坦", "伊朗", "俄罗斯", "越南"], "q": "首都是“河内”的国家是？", "why": "记住这个对应关系：首都是“河内”的国家是？ 越南。"}, {"a": "西班牙", "opts": ["瑞士", "阿根廷", "瑞典", "西班牙"], "q": "首都是“马德里”的国家是？", "why": "记住这个对应关系：首都是“马德里”的国家是？ 西班牙。"}]};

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


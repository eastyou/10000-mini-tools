// 首都反查国家答题·标准问答入门版 — config + shared quiz engine (MIT)
const C={"questions": [{"a": "俄罗斯", "opts": ["新加坡", "越南", "英国", "俄罗斯"], "q": "首都是“莫斯科”的国家是？", "why": "记住这个对应关系：首都是“莫斯科”的国家是？ 俄罗斯。"}, {"a": "西班牙", "opts": ["阿根廷", "埃及", "瑞士", "西班牙"], "q": "首都是“马德里”的国家是？", "why": "记住这个对应关系：首都是“马德里”的国家是？ 西班牙。"}, {"a": "埃及", "opts": ["越南", "印度", "菲律宾", "埃及"], "q": "首都是“开罗”的国家是？", "why": "记住这个对应关系：首都是“开罗”的国家是？ 埃及。"}, {"a": "法国", "opts": ["马来西亚", "葡萄牙", "韩国", "法国"], "q": "首都是“巴黎”的国家是？", "why": "记住这个对应关系：首都是“巴黎”的国家是？ 法国。"}, {"a": "加拿大", "opts": ["秘鲁", "新西兰", "印度尼西亚", "加拿大"], "q": "首都是“渥太华”的国家是？", "why": "记住这个对应关系：首都是“渥太华”的国家是？ 加拿大。"}, {"a": "墨西哥", "opts": ["日本", "智利", "菲律宾", "墨西哥"], "q": "首都是“墨西哥城”的国家是？", "why": "记住这个对应关系：首都是“墨西哥城”的国家是？ 墨西哥。"}, {"a": "新西兰", "opts": ["巴西", "印度尼西亚", "越南", "新西兰"], "q": "首都是“惠灵顿”的国家是？", "why": "记住这个对应关系：首都是“惠灵顿”的国家是？ 新西兰。"}, {"a": "伊拉克", "opts": ["马来西亚", "墨西哥", "荷兰", "伊拉克"], "q": "首都是“巴格达”的国家是？", "why": "记住这个对应关系：首都是“巴格达”的国家是？ 伊拉克。"}]};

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


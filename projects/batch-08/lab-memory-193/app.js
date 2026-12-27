// 名山大川记忆翻牌·12对基础版 — config + shared memory engine (MIT)
const C={"cols": 6, "pairs": ["湖北", "陕西", "乞力马扎罗山", "泰山", "珠穆朗玛峰", "厄尔布鲁士山", "四川", "阿空加瓜山", "德纳里山", "富士山", "黄山", "江西"], "peekMs": 800};

const $=s=>document.querySelector(s);
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const store={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const fmt=(n,d)=>{if(!isFinite(n))return '—';const p=Math.pow(10,d==null?2:d);return String(Math.round(n*p)/p);};
function btn(label,cls){const b=document.createElement('button');b.type='button';b.className='btn '+(cls||'');b.textContent=label;return b;}


let first=null,lock=false,moves=0,matched=0,start=null,timerInt=null;
function render(){
  const words=shuffle(C.pairs.concat(C.pairs));
  first=null;lock=false;moves=0;matched=0;start=null;clearInterval(timerInt);
  app.innerHTML='<section class="panel"><p class="meta" id="meta">步数 0 · 已配对 0 / '+C.pairs.length+'</p><div class="grid" id="grid"></div></section>';
  const grid=$('#grid');grid.style.gridTemplateColumns='repeat('+C.cols+',1fr)';
  words.forEach(w=>{
    const b=btn('?','tile');b.dataset.w=w;
    b.onclick=()=>{
      if(lock||b.classList.contains('open')||b.classList.contains('done'))return;
      if(!start){start=Date.now();timerInt=setInterval(meta,500);}
      b.textContent=w;b.classList.add('open');
      if(!first){first=b;return;}
      moves++;const a=first;first=null;
      if(a.dataset.w===w){a.classList.add('done');b.classList.add('done');matched++;meta();
        if(matched===C.pairs.length){clearInterval(timerInt);$('#meta').textContent='完成！步数 '+moves+' · 用时 '+Math.round((Date.now()-start)/1000)+' 秒';}}
      else{lock=true;setTimeout(()=>{a.textContent='?';b.textContent='?';a.classList.remove('open');b.classList.remove('open');lock=false;},C.peekMs||700);meta();}
    };
    grid.appendChild(b);
  });
  const r=btn('重新洗牌');r.onclick=render;app.appendChild(r);
}
function meta(){if(matched<C.pairs.length)$('#meta').textContent='步数 '+moves+' · 已配对 '+matched+' / '+C.pairs.length+(start?' · '+Math.round((Date.now()-start)/1000)+' 秒':'');}
render();


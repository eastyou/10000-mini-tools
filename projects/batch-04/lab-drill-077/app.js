// 四则混合口算速算·20到200入门版 — config + shared drill engine (MIT)
const C={"count": 10, "max": 200, "min": 20, "mulMax": 9, "ops": ["+", "-", "*", "/"], "timeLimit": 120, "title": "四则混合口算速算·20到200入门版"};

const $=s=>document.querySelector(s);
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const store={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const fmt=(n,d)=>{if(!isFinite(n))return '—';const p=Math.pow(10,d==null?2:d);return String(Math.round(n*p)/p);};
function btn(label,cls){const b=document.createElement('button');b.type='button';b.className='btn '+(cls||'');b.textContent=label;return b;}


let qs=[],i=0,score=0,left=C.timeLimit,timer=null,started=false;
function gen(){
  const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  qs=[];
  for(let n=0;n<C.count;n++){
    let a=rnd(C.min,C.max),b=rnd(C.min,C.max),op=C.ops[Math.floor(Math.random()*C.ops.length)],ans,text;
    if(op==='+'){ans=a+b;text=a+' + '+b;}
    else if(op==='-'){if(b>a)[a,b]=[b,a];ans=a-b;text=a+' − '+b;}
    else if(op==='*'){a=rnd(2,C.mulMax);b=rnd(2,C.mulMax);ans=a*b;text=a+' × '+b;}
    else if(op==='/'){b=rnd(2,C.mulMax);ans=rnd(2,C.mulMax);a=b*ans;text=a+' ÷ '+b;}
    else if(op==='%'){a=rnd(1,20)*5;b=[10,20,25,50][rnd(0,3)];ans=a*b/100;text=a+' 的 '+b+'%';}
    else{ans=a*a;text=a+'²';}
    qs.push({text,ans});
  }
}
function render(){
  if(!started){
    app.innerHTML='<section class="panel"><h2>'+esc(C.title)+'</h2><p>'+C.count+' 道题 · 限时 '+C.timeLimit+' 秒</p></section>';
    const s=btn('开始');s.onclick=()=>{started=true;gen();i=0;score=0;left=C.timeLimit;
      timer=setInterval(()=>{left--;const el=$('#time');if(el)el.textContent='剩余 '+left+' 秒';if(left<=0)finish();},1000);render();};
    app.appendChild(s);return;
  }
  if(i>=qs.length){finish();return;}
  app.innerHTML='<section class="panel"><p class="meta">第 '+(i+1)+' / '+qs.length+' 题 · 得分 '+score+' · <span id="time">剩余 '+left+' 秒</span></p><div class="big">'+esc(qs[i].text)+' = ?</div><div class="row"><input id="ans" type="number" step="any" aria-label="答案"><button type="button" class="btn" id="ok">提交</button></div><p class="note" id="fb"></p></section>';
  const submit=()=>{
    const v=parseFloat($('#ans').value);
    if(!isNaN(v)&&Math.abs(v-qs[i].ans)<0.001){score++;$('#fb').textContent='答对了';}
    else $('#fb').textContent='正确答案是 '+qs[i].ans;
    i++;setTimeout(render,450);
  };
  $('#ok').onclick=submit;$('#ans').onkeydown=e=>{if(e.key==='Enter')submit();};$('#ans').focus();
}
function finish(){
  clearInterval(timer);started=false;
  const best=store.get('best',0);if(score>best)store.set('best',score);
  app.innerHTML='<section class="panel"><h2>完成！答对 '+score+' / '+qs.length+'</h2><p>历史最佳：'+Math.max(best,score)+'</p></section>';
  const r=btn('再来一轮');r.onclick=render;app.appendChild(r);
}
render();


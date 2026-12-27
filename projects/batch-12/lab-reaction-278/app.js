// 健康反应速度测试·闪电点击进阶版 — config + shared reaction engine (MIT)
const C={"fastMs": 280, "goHue": 218, "midMs": 420, "rounds": 5, "signal": "闪电点击！", "waitHue": 178, "waitMax": 3000, "waitMin": 1200};

const $=s=>document.querySelector(s);
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const store={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const fmt=(n,d)=>{if(!isFinite(n))return '—';const p=Math.pow(10,d==null?2:d);return String(Math.round(n*p)/p);};
function btn(label,cls){const b=document.createElement('button');b.type='button';b.className='btn '+(cls||'');b.textContent=label;return b;}


let state='idle',t0=0,round=0,times=[],timeout=null;
app.innerHTML='<section class="panel"><p class="meta" id="meta">共 '+C.rounds+' 轮 · 点开始，等变色后立刻点</p><div class="react" id="box">点这里开始</div><div class="result" id="out"></div></section>';
const box=$('#box');
function arm(){
  state='wait';box.textContent='等待变色…';box.style.background='hsl('+C.waitHue+',70%,80%)';
  const wait=C.waitMin+Math.random()*(C.waitMax-C.waitMin);
  timeout=setTimeout(()=>{state='go';t0=performance.now();box.textContent=C.signal;box.style.background='hsl('+C.goHue+',80%,55%)';},wait);
}
box.onclick=()=>{
  if(state==='idle'||state==='done'){round=0;times=[];$('#out').textContent='';arm();return;}
  if(state==='wait'){clearTimeout(timeout);state='idle';box.textContent='太早了！点这里重来';box.style.background='hsl(0,70%,80%)';return;}
  if(state==='go'){
    const ms=Math.round(performance.now()-t0);times.push(ms);round++;
    box.style.background='hsl('+C.waitHue+',70%,88%)';
    if(round>=C.rounds){
      state='done';const avg=Math.round(times.reduce((a,b)=>a+b,0)/times.length),best=Math.min(...times);
      box.textContent='完成，点这里再来';
      $('#out').textContent='平均 '+avg+' 毫秒 · 最快 '+best+' 毫秒 · '+(avg<=C.fastMs?'反应很快！':avg<=C.midMs?'不错，继续练':'多练几次会更快');
      const prev=store.get('bestAvg',null);if(prev===null||avg<prev)store.set('bestAvg',avg);
      $('#meta').textContent='历史最佳平均：'+store.get('bestAvg',avg)+' 毫秒';
    }else{box.textContent='第 '+round+' 轮：'+ms+' 毫秒，点继续';state='between';}
    return;
  }
  if(state==='between')arm();
};


// 国际博物馆日倒计时·健康版 — config + shared countdown engine (MIT)
const C={"day": 18, "event": "国际博物馆日", "month": 5, "tips": ["提前准备：折一个纸艺", "提前准备：听古典音乐", "提前准备：拍一张构图练习", "提前准备：学一个乐理概念", "提前准备：欣赏建筑照片"]};

const $=s=>document.querySelector(s);
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const store={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const fmt=(n,d)=>{if(!isFinite(n))return '—';const p=Math.pow(10,d==null?2:d);return String(Math.round(n*p)/p);};
function btn(label,cls){const b=document.createElement('button');b.type='button';b.className='btn '+(cls||'');b.textContent=label;return b;}


function target(){
  const now=new Date();let t=new Date(now.getFullYear(),C.month-1,C.day,0,0,0);
  if(t<=now)t=new Date(now.getFullYear()+1,C.month-1,C.day,0,0,0);
  return t;
}
app.innerHTML='<section class="panel"><h2>距离'+esc(C.event)+'</h2><div class="big" id="cd">—</div><p class="note" id="date"></p><div class="bar"><i id="bar"></i></div><h3>准备清单</h3><div id="tips"></div></section>';
const done=store.get('tips',{});
C.tips.forEach((t,i)=>{
  const lab=document.createElement('label');lab.className='check';
  const cb=document.createElement('input');cb.type='checkbox';cb.checked=!!done[i];
  cb.onchange=()=>{done[i]=cb.checked;store.set('tips',done);};
  lab.append(cb,document.createTextNode(' '+t));$('#tips').appendChild(lab);
});
function tick(){
  const now=new Date(),t=target(),diff=t-now;
  const d=Math.floor(diff/86400000),h=Math.floor(diff/3600000)%24,m=Math.floor(diff/60000)%60,s=Math.floor(diff/1000)%60;
  $('#cd').textContent=d+' 天 '+h+' 时 '+m+' 分 '+s+' 秒';
  $('#date').textContent='目标日期：'+t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');
  const yearStart=new Date(now.getFullYear(),0,1),yearEnd=new Date(now.getFullYear()+1,0,1);
  $('#bar').style.width=Math.min(100,Math.max(0,(now-yearStart)/(yearEnd-yearStart)*100))+'%';
}
tick();setInterval(tick,1000);


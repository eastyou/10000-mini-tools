// 工作打卡清单·14天全能版 — config + shared tracker engine (MIT)
const C={"goalDays": 14, "items": ["列今日三件事", "准备明日计划", "整理待办清单", "清理收件箱", "回复重要消息", "复盘会议纪要", "备份重要文件", "整理桌面文件"]};

const $=s=>document.querySelector(s);
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const store={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const fmt=(n,d)=>{if(!isFinite(n))return '—';const p=Math.pow(10,d==null?2:d);return String(Math.round(n*p)/p);};
function btn(label,cls){const b=document.createElement('button');b.type='button';b.className='btn '+(cls||'');b.textContent=label;return b;}


const today=new Date().toISOString().slice(0,10);
let log=store.get('log',{});
if(!log[today])log[today]={};
function streak(){
  let n=0;const d=new Date();
  while(true){const k=d.toISOString().slice(0,10);const day=log[k]||{};
    if(Object.values(day).filter(Boolean).length>=Math.ceil(C.items.length/2))n++;else if(k!==today)break;
    d.setDate(d.getDate()-1);if(n>365)break;}
  return n;
}
function render(){
  const doneToday=C.items.filter((_,i)=>log[today][i]).length;
  const totalDays=Object.keys(log).filter(k=>Object.values(log[k]).some(Boolean)).length;
  app.innerHTML='<section class="panel"><p class="meta">目标：坚持 '+C.goalDays+' 天 · 已打卡 '+totalDays+' 天 · 连续 '+streak()+' 天</p><div class="bar"><i style="width:'+Math.min(100,totalDays/C.goalDays*100)+'%"></i></div><h3>今日清单（'+doneToday+'/'+C.items.length+'）</h3><div id="items"></div></section>';
  C.items.forEach((t,i)=>{
    const lab=document.createElement('label');lab.className='check';
    const cb=document.createElement('input');cb.type='checkbox';cb.checked=!!log[today][i];
    cb.onchange=()=>{log[today][i]=cb.checked;store.set('log',log);render();};
    lab.append(cb,document.createTextNode(' '+t));$('#items').appendChild(lab);
  });
  const r=btn('清空全部记录','ghost');r.onclick=()=>{log={};log[today]={};store.set('log',log);render();};
  app.appendChild(r);
}
render();


// 编程规划器·14天全能版 — config + shared planner engine (MIT)
const C={"activities": ["刷一道算法题", "写单元测试", "复习概念", "做一个小页面", "修一个小bug", "写注释文档", "重构一小段", "写一个小函数", "学一个API", "整理代码片段", "读一段源码", "提交一次代码"], "days": 14, "note": "计划仅供参考，可按自己的节奏调整。", "slotLabels": ["清晨", "上午", "中午", "下午", "傍晚", "晚上"], "slots": 6};

const $=s=>document.querySelector(s);
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const store={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const fmt=(n,d)=>{if(!isFinite(n))return '—';const p=Math.pow(10,d==null?2:d);return String(Math.round(n*p)/p);};
function btn(label,cls){const b=document.createElement('button');b.type='button';b.className='btn '+(cls||'');b.textContent=label;return b;}


let plan=[];
function gen(){
  const pool=shuffle(C.activities);plan=[];
  for(let d=0;d<C.days;d++){const day=[];for(let s=0;s<C.slots;s++)day.push(pool[(d*C.slots+s)%pool.length]);plan.push(day);}
}
function render(){
  let h='<section class="panel"><div class="row" id="row"></div><table><tr><th>天</th>'+C.slotLabels.map(s=>'<th>'+esc(s)+'</th>').join('')+'</tr>';
  plan.forEach((day,d)=>{h+='<tr><td>第'+(d+1)+'天</td>'+day.map(a=>'<td>'+esc(a)+'</td>').join('')+'</tr>';});
  h+='</table><p class="note">'+esc(C.note||'')+'</p></section>';
  app.innerHTML=h;
  const r=btn('重新生成');r.onclick=()=>{gen();render();};
  const cp=btn('复制为文本','ghost');cp.onclick=()=>{
    const text=plan.map((day,d)=>'第'+(d+1)+'天：'+day.join(' / ')).join('\n');
    navigator.clipboard&&navigator.clipboard.writeText(text).catch(()=>{});cp.textContent='已复制';setTimeout(()=>cp.textContent='复制为文本',1200);};
  $('#row').append(r,cp);
}
gen();render();


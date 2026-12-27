// 创业启动预算规划器·宽裕储蓄优先版 — config + shared budget engine (MIT)
const C={"categories": [{"name": "设备", "ratio": 0.2653}, {"name": "软件服务", "ratio": 0.1474}, {"name": "推广", "ratio": 0.2473}, {"name": "办公", "ratio": 0.1402}, {"name": "预留金", "ratio": 0.1998}], "income": 12800};

const $=s=>document.querySelector(s);
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const store={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const fmt=(n,d)=>{if(!isFinite(n))return '—';const p=Math.pow(10,d==null?2:d);return String(Math.round(n*p)/p);};
function btn(label,cls){const b=document.createElement('button');b.type='button';b.className='btn '+(cls||'');b.textContent=label;return b;}


app.innerHTML='<section class="panel"><label class="field"><span>总预算（元）</span><input id="total" type="number" step="any" value="'+C.income+'"></label><div id="cats"></div><div class="result" id="out"></div><p class="note">按建议比例自动分配，可修改每一项金额，剩余会实时更新。</p></section>';
const inputs=[];
C.categories.forEach((c,i)=>{
  const wrap=document.createElement('label');wrap.className='field';
  wrap.innerHTML='<span>'+esc(c.name)+'（建议 '+Math.round(c.ratio*100)+'%）</span>';
  const inp=document.createElement('input');inp.type='number';inp.step='any';inp.dataset.i=i;
  inp.oninput=()=>compute(false);inputs.push(inp);wrap.appendChild(inp);$('#cats').appendChild(wrap);
  const bar=document.createElement('div');bar.className='bar';bar.innerHTML='<i id="bar'+i+'"></i>';$('#cats').appendChild(bar);
});
function compute(auto){
  const total=parseFloat($('#total').value)||0;
  if(auto)inputs.forEach((inp,i)=>inp.value=Math.round(total*C.categories[i].ratio));
  let used=0;inputs.forEach((inp,i)=>{const v=parseFloat(inp.value)||0;used+=v;
    document.getElementById('bar'+i).style.width=(total>0?Math.min(100,v/total*100):0)+'%';});
  const left=total-used;
  $('#out').textContent='已分配 '+fmt(used,0)+' 元 · 剩余 '+fmt(left,0)+' 元'+(left<0?'（超支了！）':'');
}
$('#total').oninput=()=>compute(true);compute(true);


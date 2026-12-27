// 地板用量计算器·旅行版 — config + shared calc engine (MIT)
const C={"dec": 0, "expr": "a*b*(1+c/100)", "fields": [{"k": "a", "label": "房间长", "unit": "米", "v": 7.5}, {"k": "b", "label": "房间宽", "unit": "米", "v": 6.0}, {"k": "c", "label": "损耗率", "unit": "%", "v": 15.0}], "note": "长 × 宽 × (1+损耗率)", "presets": [{"label": "示例1", "values": {"a": 3.75, "b": 3.0, "c": 7.5}}, {"label": "示例2", "values": {"a": 7.5, "b": 6.0, "c": 15.0}}, {"label": "示例3", "values": {"a": 15.0, "b": 12.0, "c": 30.0}}], "resultLabel": "需购面积", "resultUnit": "m²"};

const $=s=>document.querySelector(s);
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const store={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const fmt=(n,d)=>{if(!isFinite(n))return '—';const p=Math.pow(10,d==null?2:d);return String(Math.round(n*p)/p);};
function btn(label,cls){const b=document.createElement('button');b.type='button';b.className='btn '+(cls||'');b.textContent=label;return b;}


app.innerHTML='<section class="panel"><div id="fields"></div><div class="result" id="out"></div><p class="note">公式：'+esc(C.note)+'</p><div class="row" id="presets"></div></section>';
const fields=$('#fields'),inputs={};
C.fields.forEach(f=>{
  const wrap=document.createElement('label');wrap.className='field';
  wrap.innerHTML='<span>'+esc(f.label)+(f.unit?'（'+esc(f.unit)+'）':'')+'</span>';
  const inp=document.createElement('input');inp.type='number';inp.step='any';inp.value=f.v;inp.setAttribute('aria-label',f.label);
  inp.oninput=compute;inputs[f.k]=inp;wrap.appendChild(inp);fields.appendChild(wrap);
});
function compute(){
  const vars={};let ok=true;
  C.fields.forEach(f=>{const v=parseFloat(inputs[f.k].value);if(isNaN(v))ok=false;vars[f.k]=v;});
  if(!ok){$('#out').textContent='请输入有效数字';return;}
  try{
    const keys=Object.keys(vars);
    const fn=new Function(...keys,'return ('+C.expr+');');
    const r=fn(...keys.map(k=>vars[k]));
    $('#out').textContent=C.resultLabel+' = '+fmt(r,C.dec)+(C.resultUnit?' '+C.resultUnit:'');
  }catch(e){$('#out').textContent='计算出错，请检查输入';}
}
(C.presets||[]).forEach(p=>{
  const b=btn(p.label,'ghost');b.onclick=()=>{Object.keys(p.values).forEach(k=>{if(inputs[k])inputs[k].value=p.values[k];});compute();};
  $('#presets').appendChild(b);
});
compute();


// 华氏度转开尔文换算器·购物版 — config + shared conv engine (MIT)
const C={"dec": 3, "from": {"factor": 0.5555555555555556, "label": "华氏度", "offset": -32}, "note": "温度单位换算，系数按国际标准定义。", "samples": [1.25, 2.5, 5.0, 12.5, 25.0, 125.0, 250.0], "to": {"factor": 1, "label": "开尔文", "offset": -273.15}};

const $=s=>document.querySelector(s);
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const store={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const fmt=(n,d)=>{if(!isFinite(n))return '—';const p=Math.pow(10,d==null?2:d);return String(Math.round(n*p)/p);};
function btn(label,cls){const b=document.createElement('button');b.type='button';b.className='btn '+(cls||'');b.textContent=label;return b;}


let from=C.from,to=C.to;
app.innerHTML='<section class="panel"><div class="row"><label class="field"><span id="fl"></span><input id="fv" type="number" step="any" value="1"></label><button type="button" class="btn ghost" id="swap">⇄ 交换</button><label class="field"><span id="tl"></span><input id="tv" type="number" step="any"></label></div><div class="result" id="out"></div><h3>常用对照</h3><table id="tbl"></table><p class="note">'+esc(C.note||'')+'</p></section>';
function conv(x,a,b){return (x+a.offset)*a.factor/b.factor-b.offset;}
function labels(){$('#fl').textContent=from.label;$('#tl').textContent=to.label;}
function table(){
  let h='<tr><th>'+esc(from.label)+'</th><th>'+esc(to.label)+'</th></tr>';
  C.samples.forEach(v=>{h+='<tr><td>'+v+'</td><td>'+fmt(conv(v,from,to),C.dec)+'</td></tr>';});
  $('#tbl').innerHTML=h;
}
function fromInput(){const v=parseFloat($('#fv').value);if(isNaN(v)){$('#out').textContent='请输入数字';return;}$('#tv').value=fmt(conv(v,from,to),C.dec);$('#out').textContent=v+' '+from.label+' = '+fmt(conv(v,from,to),C.dec)+' '+to.label;}
function toInput(){const v=parseFloat($('#tv').value);if(isNaN(v))return;$('#fv').value=fmt(conv(v,to,from),C.dec);$('#out').textContent=fmt(conv(v,to,from),C.dec)+' '+from.label+' = '+v+' '+to.label;}
$('#fv').oninput=fromInput;$('#tv').oninput=toInput;
$('#swap').onclick=()=>{const t=from;from=to;to=t;labels();table();fromInput();};
labels();table();fromInput();


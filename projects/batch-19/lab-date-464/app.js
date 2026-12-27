// 写作日期工具·工作日计算大师版 — config + shared date engine (MIT)
const C={"labelA": "开始日期", "labelB": "结束日期", "mode": "workdays", "note": "日期按本地时区计算。", "offset": 365, "presetA": -135, "presetB": 75};

const $=s=>document.querySelector(s);
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const store={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const fmt=(n,d)=>{if(!isFinite(n))return '—';const p=Math.pow(10,d==null?2:d);return String(Math.round(n*p)/p);};
function btn(label,cls){const b=document.createElement('button');b.type='button';b.className='btn '+(cls||'');b.textContent=label;return b;}


const today=new Date();const iso=d=>d.toISOString().slice(0,10);
app.innerHTML='<section class="panel"><label class="field"><span>'+esc(C.labelA)+'</span><input id="da" type="date"></label><label class="field"><span>'+esc(C.labelB)+'</span><input id="db" type="date"></label><label class="field"><span>天数偏移（加减天数模式用）</span><input id="off" type="number" value="'+C.offset+'"></label><div class="result" id="out"></div><p class="note">'+esc(C.note||'')+'</p></section>';
const a=new Date(today);a.setDate(a.getDate()+C.presetA);
const b=new Date(today);b.setDate(b.getDate()+C.presetB);
$('#da').value=iso(a);$('#db').value=iso(b);
function parse(id){const v=$(id).value;return v?new Date(v+'T00:00:00'):null;}
function workdays(x,y){let n=0;const d=new Date(x);while(d<y){d.setDate(d.getDate()+1);const w=d.getDay();if(w!==0&&w!==6)n++;}return n;}
function compute(){
  const x=parse('#da'),y=parse('#db');if(!x||!y){$('#out').textContent='请选择日期';return;}
  const days=Math.round((y-x)/86400000);
  if(C.mode==='diff')$('#out').textContent='相差 '+Math.abs(days)+' 天（约 '+(Math.abs(days)/7).toFixed(1)+' 周）';
  else if(C.mode==='add'){const off=parseInt($('#off').value,10)||0;const r=new Date(x);r.setDate(r.getDate()+off);
    $('#out').textContent='结果日期：'+iso(r)+'（星期'+'日一二三四五六'[r.getDay()]+'）';}
  else if(C.mode==='age'){let age=y.getFullYear()-x.getFullYear();const m=y.getMonth()-x.getMonth();
    if(m<0||(m===0&&y.getDate()<x.getDate()))age--;
    $('#out').textContent='年龄 '+age+' 岁 · 已生活 '+days+' 天';}
  else $('#out').textContent='期间工作日约 '+workdays(x<y?x:y,x<y?y:x)+' 天（不含法定节假日）';
}
['#da','#db','#off'].forEach(id=>$(id).oninput=compute);compute();


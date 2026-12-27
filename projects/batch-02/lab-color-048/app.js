// 薰衣草色系配色工具·互补色入门版 — config + shared color engine (MIT)
const C={"baseHue": 317, "sat": 45, "scheme": "complementary", "schemeLabel": "互补色"};

const $=s=>document.querySelector(s);
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const store={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const fmt=(n,d)=>{if(!isFinite(n))return '—';const p=Math.pow(10,d==null?2:d);return String(Math.round(n*p)/p);};
function btn(label,cls){const b=document.createElement('button');b.type='button';b.className='btn '+(cls||'');b.textContent=label;return b;}


let hue=C.baseHue;
app.innerHTML='<section class="panel"><label class="field"><span>基础色相 <b id="hv"></b></span><input id="hue" type="range" min="0" max="360" step="1"></label><div class="palette" id="pal"></div><p class="note">点色块复制 HEX 值。配色方案：'+esc(C.schemeLabel)+'</p><div class="row" id="row"></div></section>';
function hslToHex(h,s,l){
  s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l);
  const f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));
  return '#'+[f(0),f(8),f(4)].map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('').toUpperCase();
}
function colors(){
  const offs={'analogous':[0,30,60,-30,-60],'complementary':[0,180,30,210,-30],'triadic':[0,120,240,60,180],'mono':[0,0,0,0,0],'split':[0,150,210,30,-30]}[C.scheme]||[0,30,60,90,120];
  const ls=C.scheme==='mono'?[25,40,55,70,85]:[45,55,65,50,75];
  return offs.map((o,i)=>hslToHex(((hue+o)%360+360)%360,C.sat,ls[i]));
}
function render(){
  $('#hv').textContent=hue+'°';$('#hue').value=hue;
  const pal=$('#pal');pal.innerHTML='';
  colors().forEach(hex=>{
    const d=document.createElement('button');d.type='button';d.className='swatch';d.style.background=hex;
    d.innerHTML='<span>'+hex+'</span>';
    d.onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(hex).catch(()=>{});d.querySelector('span').textContent='已复制';setTimeout(render,900);};
    pal.appendChild(d);
  });
}
$('#hue').oninput=e=>{hue=parseInt(e.target.value,10);render();};
const rnd=btn('随机色相');rnd.onclick=()=>{hue=Math.floor(Math.random()*360);render();};
$('#row').appendChild(rnd);render();


// 校园生活打字练习·180秒进阶版 — config + shared typing engine (MIT)
const C={"duration": 180, "texts": ["清晨的阳光洒在操场上，同学们背着书包走进校园，新的一天开始了。坚持练习，速度会越来越快。", "图书馆里很安静，大家都在认真看书，偶尔传来翻书的声音。坚持练习，速度会越来越快。"]};

const $=s=>document.querySelector(s);
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const store={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const fmt=(n,d)=>{if(!isFinite(n))return '—';const p=Math.pow(10,d==null?2:d);return String(Math.round(n*p)/p);};
function btn(label,cls){const b=document.createElement('button');b.type='button';b.className='btn '+(cls||'');b.textContent=label;return b;}


let text=C.texts[0],start=null,timer=null,left=C.duration,done=false;
function render(){
  app.innerHTML='<section class="panel"><p class="meta" id="meta">限时 '+C.duration+' 秒 · 照着下面文字输入</p><div class="typebox" id="target"></div><textarea id="inp" rows="4" placeholder="在这里输入…" aria-label="打字输入"></textarea><div class="result" id="out"></div><div class="row" id="row"></div></section>';
  drawTarget('');
  $('#inp').oninput=e=>{
    if(done)return;
    if(!start){start=Date.now();timer=setInterval(tick,500);}
    drawTarget(e.target.value);
    if(e.target.value.length>=text.length)finish();
  };
  const ch=btn('换一篇','ghost');ch.onclick=()=>{text=C.texts[Math.floor(Math.random()*C.texts.length)];start=null;done=false;left=C.duration;clearInterval(timer);render();};
  $('#row').appendChild(ch);
}
function drawTarget(typed){
  $('#target').innerHTML=[...text].map((ch,i)=>{
    const cls=i<typed.length?(typed[i]===ch?'ok':'bad'):'';
    return '<span class="'+cls+'">'+esc(ch)+'</span>';
  }).join('');
}
function tick(){
  left=C.duration-Math.floor((Date.now()-start)/1000);
  const m=$('#meta');if(m)m.textContent='剩余 '+Math.max(0,left)+' 秒';
  if(left<=0)finish();
}
function finish(){
  if(done)return;done=true;clearInterval(timer);
  const typed=$('#inp').value;let correct=0;
  for(let i=0;i<Math.min(typed.length,text.length);i++)if(typed[i]===text[i])correct++;
  const mins=Math.max(1,(Date.now()-start)/60000);
  const acc=typed.length?Math.round(correct/typed.length*100):0;
  $('#out').textContent='完成！正确率 '+acc+'% · 速度约 '+Math.round(correct/mins)+' 字/分钟';
  const best=store.get('bestAcc',0);if(acc>best)store.set('bestAcc',acc);
}
render();


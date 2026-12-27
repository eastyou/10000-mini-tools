// 睡眠呼吸放松计时器·进阶版 — config + shared timer engine (MIT)
const C={"cycles": 4, "note": "建议配合：午睡不超过半小时 / 保持卧室凉爽。提示音需要浏览器允许播放声音。", "phases": [{"label": "吸气", "sec": 4}, {"label": "屏息", "sec": 4}, {"label": "呼气", "sec": 4}, {"label": "停顿", "sec": 4}]};

const $=s=>document.querySelector(s);
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const store={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const fmt=(n,d)=>{if(!isFinite(n))return '—';const p=Math.pow(10,d==null?2:d);return String(Math.round(n*p)/p);};
function btn(label,cls){const b=document.createElement('button');b.type='button';b.className='btn '+(cls||'');b.textContent=label;return b;}


let phase=0,cycle=1,left=C.phases[0].sec,running=false,timer=null;
app.innerHTML='<section class="panel"><p class="meta" id="meta"></p><div class="big" id="clock"></div><div class="bar"><i id="bar"></i></div><div class="row" id="row"></div><p class="note">'+esc(C.note||'')+'</p></section>';
function beep(){try{const ctx=new (window.AudioContext||window.webkitAudioContext)();const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=880;g.gain.value=0.08;o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+0.25);}catch(e){}}
function draw(){
  const p=C.phases[phase];
  $('#meta').textContent='第 '+cycle+' / '+C.cycles+' 轮 · '+p.label;
  $('#clock').textContent=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0');
  $('#bar').style.width=((p.sec-left)/p.sec*100)+'%';
}
function step(){
  left--;
  if(left<0){
    beep();phase++;
    if(phase>=C.phases.length){phase=0;cycle++;if(cycle>C.cycles){stop();left=0;$('#meta').textContent='全部完成，辛苦了！';draw();return;}}
    left=C.phases[phase].sec;
  }
  draw();
}
function stop(){running=false;clearInterval(timer);timer=null;toggle.textContent='开始';}
const toggle=btn('开始');toggle.onclick=()=>{
  if(running){stop();return;}
  if(cycle>C.cycles){phase=0;cycle=1;left=C.phases[0].sec;}
  running=true;toggle.textContent='暂停';timer=setInterval(step,1000);
};
const reset=btn('重置','ghost');reset.onclick=()=>{stop();phase=0;cycle=1;left=C.phases[0].sec;draw();};
$('#row').append(toggle,reset);draw();


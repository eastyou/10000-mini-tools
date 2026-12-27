// 插入排序可视化·逆序数据24元素中速版 — config + shared sortviz engine (MIT)
const C={"algo": "insertion", "algoLabel": "插入排序", "note": "像整理扑克牌，对接近有序的数据很快。", "pattern": "reversed", "size": 24, "speedMs": 120};

const $=s=>document.querySelector(s);
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const store={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const fmt=(n,d)=>{if(!isFinite(n))return '—';const p=Math.pow(10,d==null?2:d);return String(Math.round(n*p)/p);};
function btn(label,cls){const b=document.createElement('button');b.type='button';b.className='btn '+(cls||'');b.textContent=label;return b;}


let arr=[],steps=[],si=0,playing=false,timer=null;
function makeArray(){
  arr=[];const n=C.size;
  for(let i=0;i<n;i++){
    if(C.pattern==='random')arr.push(5+Math.floor(Math.random()*95));
    else if(C.pattern==='nearly')arr.push(Math.round(5+i/(n-1)*90+(Math.random()*10-5)));
    else if(C.pattern==='reversed')arr.push(Math.round(95-i/(n-1)*90));
    else if(C.pattern==='few')arr.push([20,45,70,95][Math.floor(Math.random()*4)]);
    else arr.push(Math.round(50+45*Math.sin(i/n*Math.PI*2)));
  }
  arr=arr.map(v=>Math.max(3,Math.min(100,v)));
}
function record(a,hi){steps.push({a:a.slice(),hi:hi||[]});}
function buildSteps(){
  steps=[];const a=arr.slice();record(a);
  const swap=(i,j)=>{[a[i],a[j]]=[a[j],a[i]];record(a,[i,j]);};
  if(C.algo==='bubble'){for(let i=0;i<a.length;i++)for(let j=0;j<a.length-1-i;j++)if(a[j]>a[j+1])swap(j,j+1);}
  else if(C.algo==='selection'){for(let i=0;i<a.length;i++){let m=i;for(let j=i+1;j<a.length;j++)if(a[j]<a[m])m=j;if(m!==i)swap(i,m);}}
  else if(C.algo==='insertion'){for(let i=1;i<a.length;i++){let j=i;while(j>0&&a[j]<a[j-1]){swap(j,j-1);j--;}}}
  else if(C.algo==='quick'){
    const qs=(lo,hi)=>{if(lo>=hi)return;const pivot=a[hi];let i=lo;
      for(let j=lo;j<hi;j++)if(a[j]<pivot){if(i!==j)swap(i,j);i++;}
      if(i!==hi)swap(i,hi);qs(lo,i-1);qs(i+1,hi);};
    qs(0,a.length-1);
  }else{
    const merge=(lo,mid,hi)=>{const L=a.slice(lo,mid+1),R=a.slice(mid+1,hi+1);let i=0,j=0,k=lo;
      while(i<L.length&&j<R.length){a[k]=L[i]<=R[j]?L[i++]:R[j++];record(a,[k]);k++;}
      while(i<L.length){a[k]=L[i++];record(a,[k]);k++;}
      while(j<R.length){a[k]=R[j++];record(a,[k]);k++;}};
    const ms=(lo,hi)=>{if(lo>=hi)return;const mid=(lo+hi)>>1;ms(lo,mid);ms(mid+1,hi);merge(lo,mid,hi);};
    ms(0,a.length-1);
  }
  record(a);
}
function draw(){
  const s=steps[si];
  $('#bars').innerHTML=s.a.map((v,i)=>'<i style="height:'+v+'%" class="'+(s.hi.includes(i)?'hi':'')+'"></i>').join('');
  $('#meta').textContent='步骤 '+si+' / '+(steps.length-1)+' · '+C.algoLabel+' · '+C.size+' 个元素';
}
app.innerHTML='<section class="panel"><p class="meta" id="meta"></p><div class="bars" id="bars"></div><div class="row" id="row"></div><p class="note">'+esc(C.note||'')+'</p></section>';
function reset(){makeArray();buildSteps();si=0;playing=false;clearInterval(timer);play.textContent='播放';draw();}
const play=btn('播放');play.onclick=()=>{
  if(playing){playing=false;clearInterval(timer);play.textContent='播放';return;}
  if(si>=steps.length-1)si=0;
  playing=true;play.textContent='暂停';
  timer=setInterval(()=>{si++;draw();if(si>=steps.length-1){playing=false;clearInterval(timer);play.textContent='重播';}},C.speedMs);
};
const stepB=btn('单步','ghost');stepB.onclick=()=>{if(si<steps.length-1){si++;draw();}};
const resetB=btn('换一组数据','ghost');resetB.onclick=reset;
$('#row').append(play,stepB,resetB);reset();


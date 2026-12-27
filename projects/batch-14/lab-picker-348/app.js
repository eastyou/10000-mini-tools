// 写作题材随机抽选器·加权抽选挑战版 — config + shared picker engine (MIT)
const C={"options": ["梦想职业", "小动物", "未来世界", "家乡变化", "科技生活", "一次旅行", "我的朋友", "雨天的故事", "神秘礼物", "童年回忆", "一次失败", "四季之美"], "weights": [2, 3, 2, 5, 2, 1, 2, 1, 2, 3, 3, 1]};

const $=s=>document.querySelector(s);
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const store={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const fmt=(n,d)=>{if(!isFinite(n))return '—';const p=Math.pow(10,d==null?2:d);return String(Math.round(n*p)/p);};
function btn(label,cls){const b=document.createElement('button');b.type='button';b.className='btn '+(cls||'');b.textContent=label;return b;}


let options=C.options.slice(),history=[],spinning=false;
app.innerHTML='<section class="panel"><div class="big" id="show">点按钮抽一个</div><div class="row" id="row"></div><label class="check"><input type="checkbox" id="exclude"> 抽过的不再重复</label><h3>选项池</h3><div id="pool"></div><div class="row"><input id="newOpt" type="text" placeholder="添加自定义选项"><button type="button" class="btn ghost" id="add">添加</button></div><p class="note" id="hist"></p></section>';
function pool(){
  $('#pool').innerHTML=options.map(o=>'<span class="chip">'+esc(o)+'</span>').join(' ');
  $('#hist').textContent=history.length?'已抽：'+history.join('、'):'';
}
const pick=btn('抽一个');pick.onclick=()=>{
  if(spinning)return;
  let poolOpts=options.filter(o=>!$('#exclude').checked||!history.includes(o));
  if(!poolOpts.length){$('#show').textContent='都抽完啦，重置后再来';return;}
  spinning=true;let n=0;
  const iv=setInterval(()=>{
    $('#show').textContent=poolOpts[Math.floor(Math.random()*poolOpts.length)];
    if(++n>=14){clearInterval(iv);spinning=false;
      const weights=C.weights;
      let chosen;
      if(weights&&poolOpts.length===options.length){
        let total=weights.reduce((a,b)=>a+b,0),r=Math.random()*total;chosen=poolOpts[0];
        for(let i=0;i<poolOpts.length;i++){r-=weights[i];if(r<=0){chosen=poolOpts[i];break;}}
      }else chosen=poolOpts[Math.floor(Math.random()*poolOpts.length)];
      $('#show').textContent=chosen;history.push(chosen);pool();}
  },70);
};
const reset=btn('重置记录','ghost');reset.onclick=()=>{history=[];$('#show').textContent='点按钮抽一个';pool();};
$('#row').append(pick,reset);
$('#add').onclick=()=>{const v=$('#newOpt').value.trim();if(v&&!options.includes(v)){options.push(v);$('#newOpt').value='';pool();}};
pool();


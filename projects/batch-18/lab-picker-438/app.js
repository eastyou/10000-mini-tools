// 编程练习随机抽选器·加权抽选大师版 — config + shared picker engine (MIT)
const C={"options": ["画图表", "练算法题", "写爬虫练习", "做图片轮播", "做待办清单", "写聊天机器人", "写小游戏", "做记账本", "做倒计时", "做计算器", "做天气页面", "练正则表达式"], "weights": [4, 2, 4, 2, 3, 5, 5, 4, 3, 1, 1, 3]};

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


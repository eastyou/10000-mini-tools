// 项目点子生成器·创意挑战版 — config + shared generator engine (MIT)
const C={"count": 8, "joiner": "，", "pools": [["离线", "温暖", "创意", "绿色", "极简", "高效", "智能", "趣味"], ["读书笔记", "旅行计划", "记账本", "菜谱收藏", "单词卡", "心情日记", "习惯打卡", "课程表"], ["命令行工具", "手机应用", "网页工具", "浏览器插件", "小程序", "桌面应用"]]};

const $=s=>document.querySelector(s);
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const store={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const fmt=(n,d)=>{if(!isFinite(n))return '—';const p=Math.pow(10,d==null?2:d);return String(Math.round(n*p)/p);};
function btn(label,cls){const b=document.createElement('button');b.type='button';b.className='btn '+(cls||'');b.textContent=label;return b;}


let favs=store.get('favs',[]);
function one(){return C.pools.map(p=>p[Math.floor(Math.random()*p.length)]).join(C.joiner);}
function render(list){
  app.innerHTML='<section class="panel"><div id="list"></div><div class="row" id="row"></div><h3>收藏（'+favs.length+'）</h3><div id="favs"></div></section>';
  const box=$('#list');
  list.forEach(t=>{
    const div=document.createElement('div');div.className='idea';
    const span=document.createElement('span');span.textContent=t;
    const f=btn(favs.includes(t)?'已收藏':'收藏','ghost small');
    f.onclick=()=>{if(!favs.includes(t))favs.push(t);store.set('favs',favs);render(list);};
    div.append(span,f);box.appendChild(div);
  });
  $('#favs').innerHTML=favs.length?favs.map(t=>'<div class="idea"><span>'+esc(t)+'</span></div>').join(''):'<p class="note">点「收藏」把喜欢的留下来</p>';
  const more=btn('再生成一批');more.onclick=()=>render(Array.from({length:C.count},one));
  const clear=btn('清空收藏','ghost');clear.onclick=()=>{favs=[];store.set('favs',favs);render(list);};
  $('#row').append(more,clear);
}
render(Array.from({length:C.count},one));


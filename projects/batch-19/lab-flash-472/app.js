// 科学常识闪卡·想一想再翻大师版 — config + shared flash engine (MIT)
const C={"cards": [{"b": "熔化", "f": "冰融化成水是？（先想一想）"}, {"b": "氧气", "f": "植物光合作用释放的气体？（先想一想）"}, {"b": "相等", "f": "串联电路中各处电流？（先想一想）"}, {"b": "每秒30万公里", "f": "光在真空中的速度约？（先想一想）"}, {"b": "发散", "f": "凹透镜对光线的作用？（先想一想）"}, {"b": "相反", "f": "摩擦力的方向与运动方向？（先想一想）"}, {"b": "液化", "f": "水蒸气变成小水滴是？（先想一想）"}, {"b": "皮肤", "f": "人体最大的器官？（先想一想）"}, {"b": "正电荷移动方向", "f": "导体中电流的方向规定为？（先想一想）"}, {"b": "H2O", "f": "水的化学式？（先想一想）"}, {"b": "会聚", "f": "凸透镜对光线的作用？（先想一想）"}, {"b": "南极和北极", "f": "磁铁的两个极叫？（先想一想）"}, {"b": "365天", "f": "地球绕太阳一周约？（先想一想）"}, {"b": "真空", "f": "声音不能在什么中传播？（先想一想）"}, {"b": "竖直向下", "f": "重力的方向？（先想一想）"}, {"b": "CO2", "f": "二氧化碳的化学式？（先想一想）"}]};

const $=s=>document.querySelector(s);
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const store={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const fmt=(n,d)=>{if(!isFinite(n))return '—';const p=Math.pow(10,d==null?2:d);return String(Math.round(n*p)/p);};
function btn(label,cls){const b=document.createElement('button');b.type='button';b.className='btn '+(cls||'');b.textContent=label;return b;}


let cards=shuffle(C.cards),i=0,flipped=false,known=store.get('known',{}),wrongOnly=false;
function list(){return wrongOnly?cards.filter(c=>known[c.f]===false):cards;}
function render(){
  const L=list();
  if(!L.length){app.innerHTML='<section class="panel"><h2>没有待复习的卡片</h2><p>切换回全部卡片继续。</p></section>';}
  else{
    if(i>=L.length)i=0;const c=L[i];
    const done=Object.values(known).filter(v=>v===true).length;
    app.innerHTML='<section class="panel"><p class="meta">'+(wrongOnly?'错卡重练':'全部卡片')+' · 第 '+(i+1)+' / '+L.length+' 张 · 已掌握 '+done+' / '+cards.length+'</p><div class="flash" id="card" role="button" tabindex="0">'+esc(flipped?c.b:c.f)+'</div><p class="note">点卡片翻面</p><div class="row" id="row"></div></section>';
    const flip=()=>{flipped=!flipped;render();};
    $('#card').onclick=flip;$('#card').onkeydown=e=>{if(e.key==='Enter'||e.key===' ')flip();};
    const row=$('#row');
    const k=btn('认识');k.onclick=()=>{known[c.f]=true;store.set('known',known);i++;flipped=false;render();};
    const u=btn('不认识','ghost');u.onclick=()=>{known[c.f]=false;store.set('known',known);i++;flipped=false;render();};
    const p=btn('上一张','ghost');p.onclick=()=>{i=(i-1+L.length)%L.length;flipped=false;render();};
    row.append(k,u,p);
  }
  const row2=document.createElement('div');row2.className='row';
  const s=btn('洗牌','ghost');s.onclick=()=>{cards=shuffle(cards);i=0;flipped=false;render();};
  const w=btn(wrongOnly?'看全部':'只练错卡','ghost');w.onclick=()=>{wrongOnly=!wrongOnly;i=0;flipped=false;render();};
  const r=btn('重置进度','ghost');r.onclick=()=>{known={};store.set('known',known);i=0;render();};
  row2.append(s,w,r);app.appendChild(row2);
}
render();


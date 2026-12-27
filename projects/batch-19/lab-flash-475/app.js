// 省会反查省份闪卡·想一想再翻大师版 — config + shared flash engine (MIT)
const C={"cards": [{"b": "内蒙古", "f": "省会（首府）是“呼和浩特”的是？（先想一想）"}, {"b": "陕西", "f": "省会（首府）是“西安”的是？（先想一想）"}, {"b": "西藏", "f": "省会（首府）是“拉萨”的是？（先想一想）"}, {"b": "广西", "f": "省会（首府）是“南宁”的是？（先想一想）"}, {"b": "山西", "f": "省会（首府）是“太原”的是？（先想一想）"}, {"b": "云南", "f": "省会（首府）是“昆明”的是？（先想一想）"}, {"b": "广东", "f": "省会（首府）是“广州”的是？（先想一想）"}, {"b": "河北", "f": "省会（首府）是“石家庄”的是？（先想一想）"}, {"b": "江西", "f": "省会（首府）是“南昌”的是？（先想一想）"}, {"b": "湖北", "f": "省会（首府）是“武汉”的是？（先想一想）"}, {"b": "辽宁", "f": "省会（首府）是“沈阳”的是？（先想一想）"}, {"b": "江苏", "f": "省会（首府）是“南京”的是？（先想一想）"}, {"b": "河南", "f": "省会（首府）是“郑州”的是？（先想一想）"}, {"b": "贵州", "f": "省会（首府）是“贵阳”的是？（先想一想）"}, {"b": "四川", "f": "省会（首府）是“成都”的是？（先想一想）"}, {"b": "青海", "f": "省会（首府）是“西宁”的是？（先想一想）"}]};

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


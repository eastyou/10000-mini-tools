// 英语词汇·颜色形状闪卡·想一想再翻大师版 — config + shared flash engine (MIT)
const C={"cards": [{"b": "蓝色", "f": "“blue”的意思是？（先想一想）"}, {"b": "三角形", "f": "“triangle”的意思是？（先想一想）"}, {"b": "坚硬的", "f": "“hard”的意思是？（先想一想）"}, {"b": "圆的", "f": "“round”的意思是？（先想一想）"}, {"b": "明亮的", "f": "“bright”的意思是？（先想一想）"}, {"b": "黑暗的", "f": "“dark”的意思是？（先想一想）"}, {"b": "红色", "f": "“red”的意思是？（先想一想）"}, {"b": "紫色", "f": "“purple”的意思是？（先想一想）"}, {"b": "正方形", "f": "“square”的意思是？（先想一想）"}, {"b": "圆形", "f": "“circle”的意思是？（先想一想）"}, {"b": "黄色", "f": "“yellow”的意思是？（先想一想）"}, {"b": "线条", "f": "“line”的意思是？（先想一想）"}, {"b": "柔软的", "f": "“soft”的意思是？（先想一想）"}, {"b": "小的", "f": "“small”的意思是？（先想一想）"}, {"b": "大的", "f": "“big”的意思是？（先想一想）"}, {"b": "绿色", "f": "“green”的意思是？（先想一想）"}]};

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


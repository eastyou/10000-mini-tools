// 元素名称反查闪卡·想一想再翻大师版 — config + shared flash engine (MIT)
const C={"cards": [{"b": "钛", "f": "符号“Ti”代表的元素是？（先想一想）"}, {"b": "氯", "f": "符号“Cl”代表的元素是？（先想一想）"}, {"b": "镍", "f": "符号“Ni”代表的元素是？（先想一想）"}, {"b": "碳", "f": "符号“C”代表的元素是？（先想一想）"}, {"b": "硅", "f": "符号“Si”代表的元素是？（先想一想）"}, {"b": "金", "f": "符号“Au”代表的元素是？（先想一想）"}, {"b": "铜", "f": "符号“Cu”代表的元素是？（先想一想）"}, {"b": "锌", "f": "符号“Zn”代表的元素是？（先想一想）"}, {"b": "锂", "f": "符号“Li”代表的元素是？（先想一想）"}, {"b": "磷", "f": "符号“P”代表的元素是？（先想一想）"}, {"b": "银", "f": "符号“Ag”代表的元素是？（先想一想）"}, {"b": "汞", "f": "符号“Hg”代表的元素是？（先想一想）"}, {"b": "氖", "f": "符号“Ne”代表的元素是？（先想一想）"}, {"b": "氩", "f": "符号“Ar”代表的元素是？（先想一想）"}, {"b": "铅", "f": "符号“Pb”代表的元素是？（先想一想）"}, {"b": "镁", "f": "符号“Mg”代表的元素是？（先想一想）"}]};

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


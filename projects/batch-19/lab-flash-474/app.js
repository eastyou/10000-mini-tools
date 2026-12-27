// 首都反查国家闪卡·想一想再翻大师版 — config + shared flash engine (MIT)
const C={"cards": [{"b": "泰国", "f": "首都是“曼谷”的国家是？（先想一想）"}, {"b": "埃及", "f": "首都是“开罗”的国家是？（先想一想）"}, {"b": "墨西哥", "f": "首都是“墨西哥城”的国家是？（先想一想）"}, {"b": "中国", "f": "首都是“北京”的国家是？（先想一想）"}, {"b": "巴西", "f": "首都是“巴西利亚”的国家是？（先想一想）"}, {"b": "菲律宾", "f": "首都是“马尼拉”的国家是？（先想一想）"}, {"b": "新西兰", "f": "首都是“惠灵顿”的国家是？（先想一想）"}, {"b": "秘鲁", "f": "首都是“利马”的国家是？（先想一想）"}, {"b": "奥地利", "f": "首都是“维也纳”的国家是？（先想一想）"}, {"b": "肯尼亚", "f": "首都是“内罗毕”的国家是？（先想一想）"}, {"b": "俄罗斯", "f": "首都是“莫斯科”的国家是？（先想一想）"}, {"b": "法国", "f": "首都是“巴黎”的国家是？（先想一想）"}, {"b": "马来西亚", "f": "首都是“吉隆坡”的国家是？（先想一想）"}, {"b": "丹麦", "f": "首都是“哥本哈根”的国家是？（先想一想）"}, {"b": "加拿大", "f": "首都是“渥太华”的国家是？（先想一想）"}, {"b": "智利", "f": "首都是“圣地亚哥”的国家是？（先想一想）"}]};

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


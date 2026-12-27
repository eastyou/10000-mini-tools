// 旅行纪念祝福卡生成器·缤纷文案三 — config + shared card engine (MIT)
const C={"phrases": ["把风景装进口袋，把快乐带回家", "愿每一次出发都有收获", "世界很大，慢慢去看", "旅途愉快，平安归来"], "styles": [219, 259, 299, 339], "templates": ["送给{who}的旅行纪念祝福：\n{msg}\n愿你每天都有好心情。", "【旅行纪念】\n{who}：{msg}", "{who}，在这个旅行纪念的日子里，\n{msg}\n记得照顾好自己。", "亲爱的{who}：\n{msg}\n—— 祝你旅行纪念快乐！", "{who}，旅行纪念快乐！\n{msg}"]};

const $=s=>document.querySelector(s);
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const store={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const fmt=(n,d)=>{if(!isFinite(n))return '—';const p=Math.pow(10,d==null?2:d);return String(Math.round(n*p)/p);};
function btn(label,cls){const b=document.createElement('button');b.type='button';b.className='btn '+(cls||'');b.textContent=label;return b;}


app.innerHTML='<section class="panel"><label class="field"><span>送给谁</span><input id="who" type="text" placeholder="对方名字"></label><label class="field"><span>你的留言</span><input id="msg" type="text" placeholder="写一句心里话（可留空）"></label><div class="row" id="styles"></div><div class="gcard" id="preview"></div><div class="row" id="actions"></div></section>';
let styleIdx=0,tplIdx=0;
function text(){
  const who=$('#who').value.trim()||'朋友',msg=$('#msg').value.trim();
  return C.templates[tplIdx].replace('{who}',who).replace('{msg}',msg||C.phrases[tplIdx%C.phrases.length]);
}
function render(){
  const p=$('#preview');p.style.background='linear-gradient(135deg,hsl('+C.styles[styleIdx]+',75%,88%),hsl('+((C.styles[styleIdx]+50)%360)+',80%,72%))';
  p.textContent=text();
}
C.styles.forEach((h,i)=>{const b=btn('配色 '+(i+1),'ghost');b.onclick=()=>{styleIdx=i;render();};$('#styles').appendChild(b);});
const act=$('#actions');
const ch=btn('换一句祝福');ch.onclick=()=>{tplIdx=(tplIdx+1)%C.templates.length;render();};
const cp=btn('复制文字','ghost');cp.onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(text()).catch(()=>{});cp.textContent='已复制';setTimeout(()=>cp.textContent='复制文字',1200);};
const dl=btn('下载卡片文本','ghost');dl.onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text()],{type:'text/plain'}));a.download='card.txt';a.click();};
act.append(ch,cp,dl);
$('#who').oninput=render;$('#msg').oninput=render;render();


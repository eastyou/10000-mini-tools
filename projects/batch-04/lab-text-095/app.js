// 替换标点为空格文本工具·英文短文版 — config + shared text engine (MIT)
const C={"op": "punct2space", "param": 35, "sample": "Hello World\nThis is a Sample Text\nFor Testing Tools\nGood Luck"};

const $=s=>document.querySelector(s);
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const store={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const fmt=(n,d)=>{if(!isFinite(n))return '—';const p=Math.pow(10,d==null?2:d);return String(Math.round(n*p)/p);};
function btn(label,cls){const b=document.createElement('button');b.type='button';b.className='btn '+(cls||'');b.textContent=label;return b;}


app.innerHTML='<section class="panel"><label class="field"><span>输入文本</span><textarea id="inp" rows="7"></textarea></label><div class="row" id="row"></div><label class="field"><span>处理结果</span><textarea id="out" rows="7" readonly></textarea></label><p class="note" id="stats"></p></section>';
$('#inp').value=C.sample;
function transform(t){
  const lines=t.split('\n');
  switch(C.op){
    case 'upper':return t.toUpperCase();
    case 'lower':return t.toLowerCase();
    case 'title':return t.replace(/\b\w/g,c=>c.toUpperCase());
    case 'reverse':return [...t].reverse().join('');
    case 'nospace':return t.replace(/\s+/g,'');
    case 'noempty':return lines.filter(l=>l.trim()).join('\n');
    case 'sortlines':return lines.slice().sort((a,b)=>a.localeCompare(b,'zh')).join('\n');
    case 'dedupelines':return [...new Set(lines)].join('\n');
    case 'numbers':return (t.match(/\d+(?:\.\d+)?/g)||[]).join('\n');
    case 'words':return (t.match(/[A-Za-z]+/g)||[]).join('\n');
    case 'count':return '字符数：'+[...t].length+'\n不含空格：'+t.replace(/\s/g,'').length+'\n行数：'+lines.length+'\n中文字符：'+(t.match(/[\u4e00-\u9fff]/g)||[]).length+'\n英文单词：'+(t.match(/[A-Za-z]+/g)||[]).length;
    case 'numberlines':return lines.map((l,i)=>(i+1)+'. '+l).join('\n');
    case 'comma2line':return t.split(/[,，、]/).map(s=>s.trim()).filter(Boolean).join('\n');
    case 'line2comma':return lines.map(s=>s.trim()).filter(Boolean).join('，');
    case 'slug':return t.trim().toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]+/g,'-').replace(/^-|-$/g,'');
    case 'camel':return t.toLowerCase().replace(/[^a-z0-9]+(.)/g,(m,c)=>c.toUpperCase()).replace(/[^a-zA-Z0-9]/g,'');
    case 'snake':return t.trim().toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'');
    case 'repeat':return Array(C.param||3).fill(t).join('\n');
    case 'truncate':return [...t].slice(0,C.param||50).join('')+([...t].length>(C.param||50)?'…':'');
    case 'punct2space':return t.replace(/[，。！？、；：「」『』（）,.!?;:"'()]/g,' ');
    case 'chinese':return (t.match(/[\u4e00-\u9fff]/g)||[]).join('');
    case 'halfwidth':return t.replace(/[\uff01-\uff5e]/g,c=>String.fromCharCode(c.charCodeAt(0)-0xfee0)).replace(/\u3000/g,' ');
    case 'sentencelines':return t.split(/(?<=[。！？.!?])\s*/).filter(Boolean).join('\n');
    case 'shufflelines':return shuffle(lines).join('\n');
    case 'quotelines':return lines.map(l=>'「'+l+'」').join('\n');
    default:return t;
  }
}
function run(){
  const t=$('#inp').value,out=transform(t);$('#out').value=out;
  $('#stats').textContent='输入 '+[...t].length+' 字 · 输出 '+[...out].length+' 字';
}
const go=btn('处理');go.onclick=run;
const cp=btn('复制结果','ghost');cp.onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText($('#out').value).catch(()=>{});cp.textContent='已复制';setTimeout(()=>cp.textContent='复制结果',1200);};
const ex=btn('恢复示例','ghost');ex.onclick=()=>{$('#inp').value=C.sample;run();};
$('#row').append(go,cp,ex);$('#inp').oninput=run;run();


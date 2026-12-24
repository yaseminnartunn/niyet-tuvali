import {validate} from './model.js';
const root=document.querySelector('#app');
let user=localStorage.getItem('niyet-session')||'',widgets=[],preview=null,selected=null,editing=null,busy=false,notice='',mode='unknown';
const key=()=> 'niyet-board:'+user.toLocaleLowerCase('tr-TR');
function load(){try{widgets=JSON.parse(localStorage.getItem(key())||'[]')}catch{widgets=[]}}
function save(){localStorage.setItem(key(),JSON.stringify(widgets))}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const labels={note:'Not',todo:'Görev listesi',countdown:'Geri sayım',clock:'Saat',weather:'Hava durumu',link:'Bağlantı'};
const icons={note:'▤',todo:'☑',countdown:'◷',clock:'◴',weather:'☼',link:'↗'};
function render(){
 root.innerHTML=`<div class="shell"><aside><div class="brand"><span class="logo">✳</span><div>Niyet<span class="muted">Tuvali</span><small>KİŞİSEL ÇALIŞMA ALANI</small></div></div><div class="side-label">ÇALIŞMA ALANI</div><div class="nav active"><span>▦</span> Tuvalim</div><div class="side-label second">KUTULARIN</div><div class="inventory">${widgets.length?widgets.map(w=>`<button data-select="${w.id}">${icons[w.type]} &nbsp; ${esc(w.title)}</button>`).join(''):'<p>Henüz kutu yok.</p>'}</div><div class="side-bottom"><span class="avatar">${esc(user?user[0].toLocaleUpperCase('tr-TR'):'?')}</span><div>${esc(user||'Misafir')}<small>Yerel oturum</small></div>${user?'<button id="logout" title="Çıkış">↪</button>':''}</div></aside>
 <main><header><div class="crumb">Çalışma alanı <span>/</span> <b>Tuvalim</b></div><div class="status"><i></i> Yerel kayıt</div></header>
 <section class="intro"><div class="eyebrow"><span></span> AI ÇALIŞMA ALANI</div><h1>Akıllı tuvalin<span>.</span></h1><p>Ne görmek istediğini söyle. Tuvalini adım adım şekillendir.</p></section>
 ${!user?`<div class="login"><h2>Tuvaline giriş yap</h2><p>Kullanıcı adını girerek bu tarayıcıdaki kişisel alanını aç.</p><form id="login"><input name="username" required maxlength="40" placeholder="Kullanıcı adın"><button class="primary">Giriş yap →</button></form></div>`:`<section class="board-head"><div><b>Tuval</b><span class="count">${widgets.length} kutu</span></div><span class="hint">▦ &nbsp; Serbest düzen</span></section>
 <section class="board" id="board">${!widgets.length?`<div class="empty"><div class="empty-icon">✳</div><h2>Tuvalin hazır</h2><p>İlk kutunu oluşturmak için aşağıya bir istek yaz.</p></div>`:widgets.map(w=>card(w)).join('')}</section>
 <section class="composer"><div class="compose-title"><span class="spark">✳</span><b>${editing?'Kutuyu düzenle':'Tuvaline bir şey ekle'}</b><span class="mode">${mode==='gemini'?'Gemini':mode==='local'?'Yerel yorumlama':'İstek hazır'}</span></div>
 <form id="prompt"><input name="prompt" maxlength="1500" required autocomplete="off" placeholder="${editing?'Örn. Görev listesine yeni bir madde ekle':'Örn. 2027-01-15 için final geri sayımı koy'}"><button class="primary" ${busy?'disabled':''}>${busy?'Bekle…':'Oluştur →'}</button></form>
 ${editing?'<button id="cancelEdit">Düzenlemeyi bitir</button>':'<div class="examples"><span>Örnekler</span><button data-example="Bugünkü görevler: Ders çalış, Projeyi tamamla">☑ Görev listesi</button><button data-example="Not: Haftalık hedeflerim">▤ Not</button><button data-example="Yerel saat koy">◴ Saat</button></div>'}
 ${notice?`<p class="notice" role="status">${esc(notice)}</p>`:''}</section>`}
 <footer>NİYET TUVALİ <span>•</span> Kişisel çalışma alanı</footer></main></div>
 ${preview?`<div class="overlay"><div class="dialog" role="dialog" aria-modal="true"><div class="eyebrow">ÖNİZLEME</div><h2>Saklayayım mı?</h2><p>Bu kutuyu tuvaline ekleyebilirsin.</p><div class="preview-card"><b>${icons[preview.type]} ${esc(preview.title)}</b><p>${esc(labels[preview.type])} · ${esc(preview.target||preview.items.join(' · '))}</p></div><div class="actions"><button id="no">Hayır</button><button id="yes" class="primary">Evet, sakla</button></div></div></div>`:''}`;
 bind();tick();
}
function card(w){return `<article class="widget ${selected===w.id?'selected':''}" data-id="${w.id}" style="left:${w.x}%;top:${w.y}px;width:${w.w}%;height:${w.h}px"><div class="card-head" data-drag="${w.id}"><span class="type-icon">${icons[w.type]}</span><b>${esc(w.title)}</b><button data-edit="${w.id}" title="Düzenle">✎</button><button data-delete="${w.id}" title="Sil">×</button></div><div class="card-body">${body(w)}</div><button class="resize" data-resize="${w.id}" title="Boyutlandır">◢</button></article>`}
function body(w){
 if(w.type==='todo')return w.items.map((s,i)=>`<label class="task"><input type="checkbox" data-check="${w.id}:${i}" ${w.done?.includes(i)?'checked':''}> ${esc(s)}</label>`).join('');
 if(w.type==='countdown')return `<div class="big" data-count="${esc(w.target)}">…</div><small>${esc(w.target)}</small>${w.items.includes("progress")?`<progress max="100" value="${Math.min(100,Math.max(0,100*(Date.now()-(w.createdAt||Date.now()))/(Date.parse(w.target)-(w.createdAt||Date.now()))))}"></progress>`:""}`;
 if(w.type==='clock')return '<div class="big" data-clock></div>';
 if(w.type==='link')return /^https?:\/\//i.test(w.target)?`<a href="${esc(w.target)}" target="_blank" rel="noopener">Bağlantıyı aç ↗</a>`:'Bağlantı yok';
 if(w.type==='weather')return `<div data-weather="${esc(w.target||w.title)}">Hava bilgisi yükleniyor…</div>`;
 return w.items.map(s=>`<p>${esc(s)}</p>`).join('');
}
function tick(){document.querySelectorAll('[data-clock]').forEach(e=>e.textContent=new Date().toLocaleTimeString('tr-TR'));document.querySelectorAll('[data-count]').forEach(e=>{let n=Math.max(0,Date.parse(e.dataset.count)-Date.now());e.textContent=Math.floor(n/86400000)+' gün '+Math.floor(n/3600000)%24+' sa'});document.querySelectorAll('[data-weather]').forEach(async e=>{try{let g=await fetch('https://geocoding-api.open-meteo.com/v1/search?count=1&language=tr&name='+encodeURIComponent(e.dataset.weather)).then(r=>r.json());let p=g.results?.[0];if(!p)throw Error();let d=await fetch('https://api.open-meteo.com/v1/forecast?current=temperature_2m&latitude='+p.latitude+'&longitude='+p.longitude).then(r=>r.json());e.textContent=p.name+' · '+d.current.temperature_2m+' °C'}catch{e.textContent='Hava bilgisi alınamadı.'}})}
setInterval(()=>{document.querySelectorAll('[data-clock]').forEach(e=>e.textContent=new Date().toLocaleTimeString('tr-TR'));document.querySelectorAll('[data-count]').forEach(e=>{let n=Math.max(0,Date.parse(e.dataset.count)-Date.now());e.textContent=Math.floor(n/86400000)+' gün '+Math.floor(n/3600000)%24+' sa'})},1000);

function bind(){
 const on=(sel,event,fn)=>root.querySelectorAll(sel).forEach(e=>e.addEventListener(event,fn));
 on('#login','submit',e=>{e.preventDefault();user=new FormData(e.target).get('username').trim();if(!user)return;localStorage.setItem('niyet-session',user);load();notice='';render()});
 on('#logout','click',()=>{localStorage.removeItem('niyet-session');user='';widgets=[];editing=selected=null;notice='';render()});
 on('[data-example]','click',e=>{root.querySelector('[name=prompt]').value=e.currentTarget.dataset.example;root.querySelector('[name=prompt]').focus()});
 on('#prompt','submit',async e=>{e.preventDefault();let prompt=new FormData(e.target).get('prompt').trim();if(!prompt||busy)return;let old=widgets.find(w=>w.id===editing);busy=true;notice='';let button=e.target.querySelector('button');button.disabled=true;button.textContent='Bekle…';
 try{let r=await fetch('/api/generate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt,previous:old?{type:old.type,title:old.title,items:old.items,target:old.target}:null}),signal:AbortSignal.timeout(15000)});let d=await r.json();if(!r.ok)throw Error(d.error||'İstek başarısız.');let w=validate(d.widget);mode=d.mode;if(old){Object.assign(old,w);save();editing=null;notice='Kutu güncellendi.'}else preview=w;
 }catch(err){notice=err.name==='TimeoutError'?'İstek zaman aşımına uğradı. Tekrar dene.':err.message||'İstek tamamlanamadı.'}finally{busy=false;render()}});
 on('#yes','click',()=>{let i=widgets.length;widgets.push({...preview,id:crypto.randomUUID(),createdAt:Date.now(),x:(i%3)*33,y:Math.floor(i/3)*190,w:31,h:175});preview=null;save();notice='Kutu tuvale eklendi.';render()});
 on('#no','click',()=>{preview=null;notice='Önizleme kapatıldı.';render()});
 on('[data-select]','click',e=>{selected=e.currentTarget.dataset.select;render()});
 on('[data-edit]','click',e=>{editing=e.currentTarget.dataset.edit;selected=editing;notice='Değişiklik isteğini aşağıya yaz.';render();root.querySelector('[name=prompt]').focus()});
 on('#cancelEdit','click',()=>{editing=null;notice='';render()});
 on('[data-delete]','click',e=>{let id=e.currentTarget.dataset.delete;widgets=widgets.filter(w=>w.id!==id);if(editing===id)editing=null;save();notice='Kutu silindi.';render()});
 on('[data-check]','change',e=>{let [id,i]=e.currentTarget.dataset.check.split(':');let w=widgets.find(w=>w.id===id);w.done=(w.done||[]).filter(v=>v!==+i);if(e.target.checked)w.done.push(+i);save()});
 on('[data-drag], [data-resize]','pointerdown',e=>{
 if(e.target.closest('button')&&!e.currentTarget.dataset.resize)return;
 let id=e.currentTarget.dataset.drag||e.currentTarget.dataset.resize,w=widgets.find(v=>v.id===id),board=root.querySelector('#board'),el=root.querySelector('[data-id="'+id+'"]');if(!w||!board)return;
 let resize=!!e.currentTarget.dataset.resize,startX=e.clientX,startY=e.clientY,orig={...w},width=board.clientWidth; e.preventDefault();e.currentTarget.setPointerCapture(e.pointerId);
 let target=e.currentTarget;
 const move=ev=>{let dx=(ev.clientX-startX)/width*100,dy=ev.clientY-startY;if(resize){w.w=Math.max(20,Math.min(100-w.x,orig.w+dx));w.h=Math.max(120,Math.min(500,orig.h+dy));el.style.width=w.w+'%';el.style.height=w.h+'px'}else{w.x=Math.max(0,Math.min(100-w.w,orig.x+dx));w.y=Math.max(0,Math.min(1800,orig.y+dy));el.style.left=w.x+'%';el.style.top=w.y+'px'}board.style.minHeight=Math.max(440,...widgets.map(v=>v.y+v.h+24))+'px'};
 const end=()=>{target.removeEventListener('pointermove',move);target.removeEventListener('pointerup',end);target.removeEventListener('pointercancel',end);save()};target.addEventListener('pointermove',move);target.addEventListener('pointerup',end);target.addEventListener('pointercancel',end)
 });
 let board=root.querySelector('#board');if(board)board.style.minHeight=Math.max(440,...widgets.map(v=>v.y+v.h+24))+'px';
}
if(user)load();render();


(()=>{
const $=s=>document.querySelector(s),box=$('#nx'),body=box.firstElementChild;
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const files=[];
const row=(t,a='',v='')=>`<button class="r" data-a="${a}" data-v="${esc(v||t)}">${esc(t)}</button>`;
const group=(h,l)=>l.length?`<h4>${h}</h4>`+l.join(''):'';
const open=(title,html)=>{body.innerHTML=`<b>${title}</b>`+html;box.style.display='flex'};
const close=()=>box.style.display='none';
function search(){
 open('Cari di Nexus','<input id="nx-q" placeholder="Obrolan, pesan, berkas, anggota"><div id="nx-res"></div>');
 const q=$('#nx-q'),draw=()=>{const k=q.value.toLowerCase(),has=s=>String(s).toLowerCase().includes(k);
  const h=group('Obrolan',conversations.filter(c=>has(c.name)||c.messages.some(m=>m.text&&has(m.text))).map(c=>{const m=k&&!document.body.classList.contains('nx-bp')&&c.messages.find(m=>m.text&&has(m.text));return row(c.name+(m?' — '+m.text:''),'chat',c.id)}))
  +group('Berkas',files.filter(has).map(f=>row(f,'file')))
  +group('Anggota',conversations.filter(c=>!c.isGroup&&(has(c.name)||has(c.subtitle))).map(c=>row(c.subtitle.split(' • ')[0],'chat',c.id)));
  $('#nx-res').innerHTML=h||'<h4>Tidak ada hasil</h4>'};
 q.oninput=draw;draw();q.focus()}
const showFiles=()=>open('Berkas',group('Daftar berkas',files.map(f=>row(f,'file')))+row('+ Upload File','upload'));
const notif=()=>{const u=conversations.filter(c=>c.unread>0);open('Notifikasi',u.length?u.map(c=>row(`${c.name} · ${c.unread} pesan baru`,'chat',c.id)).join(''):'<h4>Tidak ada pesan baru</h4>')};
const plus=()=>open('Aksi cepat',row('Chat baru','group')+row('Upload File','upload'));
box.onclick=e=>{if(e.target===box)return close();const b=e.target.closest('[data-a]');if(!b)return;const{a,v}=b.dataset;
 if(a==='chat'){close();switchDockTab('chats',$('[data-tab=chats]'));selectChat(v)}
 else if(a==='group'){close();toggleNewChatModal(true)}
 else if(a==='upload')$('#nx-file').click();
 else showToast(v+' (buka lewat obrolannya)')};
$('#nx-file').onchange=e=>{window.nxAttach(e.target.files[0]);e.target.value='';close()};
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
const nav=$('.vision-glass-dock nav'),gear=nav.querySelector('[data-tab=settings]');
const add=(label,path,fn)=>{const b=document.createElement('button');b.title=b.dataset.label=label;b.setAttribute('aria-label',label);b.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;b.onclick=fn;nav.insertBefore(b,gear)};
add('Cari','M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4',search);
add('Notifikasi','M6 9a6 6 0 0112 0c0 6 2 7 2 8H4c0-1 2-2 2-8zM10 20h4',notif);
add('Buat','M12 5v14M5 12h14',plus);
const names={chats:'Chat',contacts:'Kontak',moments:'Base',files:'Berkas',settings:'Pengaturan'};
nav.querySelectorAll('[data-tab]').forEach(b=>{b.dataset.label=b.title=names[b.dataset.tab]});
nav.querySelector('[data-tab=moments]').remove();
const av=$('#dock-user-avatar').parentElement;av.classList.add('av-big');
const dot=av.nextElementSibling;dot.classList.replace('w-3','w-2.5');dot.classList.replace('h-3','h-2.5');
av.closest('button').nextElementSibling.classList.add('dock-line');
const badge=document.createElement('span');badge.id='chat-badge';nav.querySelector('[data-tab=chats]').appendChild(badge);
const update=()=>{const u=conversations.filter(c=>c.unread>0),me='@'+String(userProfile.username||'').replace('@','');
 const n=u.reduce((t,c)=>t+c.messages.slice(-c.unread).filter(m=>m.text&&m.text.includes(me)).length,0);
 badge.textContent=n||'';badge.className=n?'num':'';badge.style.display=u.length?'':'none'};
const render=renderChatList;renderChatList=function(...a){render(...a);update()};update();
const tab=switchDockTab;switchDockTab=(n,b)=>{tab(n,b);if(n==='files')showFiles()};
nav.querySelectorAll('button').forEach(b=>{let t,held;
 b.addEventListener('pointerdown',()=>{held=false;t=setTimeout(()=>{held=true;b.classList.add('tip');setTimeout(()=>b.classList.remove('tip'),1200)},500)});
 ['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>clearTimeout(t)));
 b.addEventListener('click',e=>{if(held){e.stopImmediatePropagation();e.preventDefault();held=false}},true);
 b.addEventListener('contextmenu',e=>e.preventDefault())});
const env=$('#btn-env-living-room').parentElement;env.classList.add('env-scroll');
const fade=()=>env.classList.toggle('more',env.scrollLeft+env.clientWidth<env.scrollWidth-2);
env.onscroll=fade;addEventListener('resize',fade);addEventListener('load',()=>{fade();update()});
})();
;

(()=>{
const body=document.body,cfg={preview:true,bubble:false,auto:true};
try{Object.assign(cfg,JSON.parse(localStorage.getItem('nx-blur')||'{}'))}catch(e){}
let now={preview:cfg.preview,bubble:cfg.bubble},timer;
const hide=()=>document.querySelectorAll('.nx-open').forEach(el=>el.classList.remove('nx-open'));
const eye=document.createElement('button');eye.id='nx-eye';
const apply=()=>{body.classList.toggle('nx-bp',now.preview);body.classList.toggle('nx-bb',now.bubble);const on=now.preview&&now.bubble;eye.classList.toggle('on',on);eye.title=on?'Tampilkan pesan':'Blur pesan';eye.setAttribute('aria-label',eye.title);eye.setAttribute('aria-pressed',on);
 eye.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'+(on?'<path d="M4 4l16 16"/>':'')+'</svg>'};
eye.onclick=()=>{const on=!(now.preview&&now.bubble);now=on?{preview:true,bubble:true}:{preview:false,bubble:false};hide();apply();showToast(on?'Blur aktif':'Blur nonaktif')};
const call=document.querySelector('[onclick="openVoiceCallOverlay()"]');call.parentElement.insertBefore(eye,call);
const away=()=>{if(!cfg.auto)return;hide();body.classList.add('nx-away');document.getElementById('nx').style.display='none'};
const active=()=>{body.classList.remove('nx-away');clearTimeout(timer);timer=setTimeout(away,10000)};
['pointerdown','pointermove','keydown','wheel','touchstart','touchmove','input'].forEach(e=>addEventListener(e,active,{capture:true,passive:true}));
addEventListener('blur',away);document.addEventListener('visibilitychange',()=>document.hidden?away():active());active();
document.addEventListener('click',e=>{const t=e.target.closest('#message-feed :is(.bubble-incoming,[class*=bubble-outgoing],.sticker-card),#chat-list-container p');if(!t)return;
 const list=t.tagName==='P'&&t.closest('#chat-list-container');
 if(!body.classList.contains(list?'nx-bp':'nx-bb'))return;
 if(list&&t.classList.contains('nx-open'))return;
 if(t.dataset.file&&t.classList.contains('nx-open'))return;e.stopPropagation();t.classList.toggle('nx-open')},true);
const detail=renderSettingsDetail;renderSettingsDetail=function(){detail();if(!['chat','privasi'].includes(nexusSettings.activeCategory))return;
 const box=document.getElementById('settings-detail-content');
 [['preview','Blur preview chat'],['bubble','Blur isi bubble'],['auto','Auto-blur (diam 10 detik / pindah tab)']].forEach(([k,l])=>{const b=document.createElement('button');b.className='nx-sw';b.innerHTML=`<span>${l}</span><b>${cfg[k]?'Aktif':'Nonaktif'}</b>`;
  b.onclick=()=>{cfg[k]=!cfg[k];if(k!=='auto')now[k]=cfg[k];try{localStorage.setItem('nx-blur',JSON.stringify(cfg))}catch(e){}apply();renderSettingsDetail()};box.appendChild(b)})};
apply();
})();
;

(()=>{
const out=document.getElementById('nx-out');
const lock=on=>[...document.body.children].forEach(el=>{if(el!==out&&el.tagName!=='SCRIPT')el.inert=on});
const show=(html,bg)=>{out.innerHTML='<div>'+html+'</div>';out.style.background=bg||'#1c1917';out.style.display='flex';lock(true);out.querySelector('button').focus()};
const close=()=>{out.style.display='none';lock(false)};
const done=()=>{close();window.nxSignOut()};
const ask=()=>{show('<h2 style="font-size:18px;font-weight:700;margin-bottom:20px">Keluar dari akun?</h2><button>Batal</button> <button class="red">Logout</button>','rgba(0,0,0,.75)');const[a,b]=out.querySelectorAll('button');a.onclick=close;b.onclick=done};
const menu=renderSettingsMenu;renderSettingsMenu=function(){menu();const c=document.getElementById('settings-menu-list');if(!c)return;const b=document.createElement('button');b.className='nx-logout';b.textContent='Logout';b.onclick=ask;c.appendChild(b)};
renderSettingsMenu();
})();

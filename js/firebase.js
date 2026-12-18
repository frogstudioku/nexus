// Config web Firebase (memang publik; pengamanan ada di Firestore Rules)
const config = {
  apiKey: "AIzaSyDnZH19igAnPuN5HBy2r0js1Y0jGf0Nl5k",
  authDomain: "nexus-12dca.firebaseapp.com",
  projectId: "nexus-12dca",
  storageBucket: "nexus-12dca.firebasestorage.app",
  messagingSenderId: "291502761941",
  appId: "1:291502761941:web:2745b05b0e3003a7787f5c",
  measurementId: "G-ZDWYGGE0YE"
};
const V='https://www.gstatic.com/firebasejs/13.4.0/';
const {initializeApp}=await import(V+'firebase-app.js');
const A=await import(V+'firebase-auth.js');
const F=await import(V+'firebase-firestore.js');
const app=initializeApp(config),auth=A.getAuth(app),db=F.getFirestore(app);
const $=id=>document.getElementById(id),MAX=5*1024*1024,CHUNK=900000;
const clean=v=>String(v??'').replace(/[<>"'`&]/g,'').slice(0,120);
const avatar=n=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"><rect width="96" height="96" fill="#6366f1"/><text x="48" y="48" dy=".35em" text-anchor="middle" font-family="sans-serif" font-size="36" fill="#fff">${clean(n).slice(0,2).toUpperCase()}</text></svg>`);
const hm=d=>d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});
let me,mode='in',busy=false;const subs=new Set();

// ---------- Login ----------
const msg=t=>$('lg-msg').textContent=t;
const show=(id,v)=>{const f=$(id).parentElement;f.hidden=f.previousElementSibling.hidden=!v};
function setMode(m){mode=m;msg('');const n=m==='name';
  $('lg-userwrap').hidden=m==='in';show('lg-mail',!n);show('lg-pass',!n);
  document.querySelector('#nx-login .or').hidden=document.querySelector('#nx-login .soc').hidden=n;
  $('lg-title').textContent=n?'Pilih username':m==='up'?'Buat akun':'Masuk';
  $('lg-go').textContent=n?'Simpan':$('lg-title').textContent;
  $('lg-q').textContent=n?'':m==='up'?'Sudah punya akun?':'Belum punya akun?';
  $('lg-sw').textContent=n?'Keluar':m==='up'?'Masuk':'Daftar';}
const username=()=>{const u=$('lg-user').value.trim().replace(/^@/,'').toLowerCase();
  if(!/^[a-z0-9_.]{3,20}$/.test(u))throw new Error('Username 3–20 karakter: huruf, angka, titik, garis bawah.');return u};
const claim=(uid,u)=>F.runTransaction(db,async t=>{const r=F.doc(db,'usernames',u);
  if((await t.get(r)).exists())throw new Error('Username sudah dipakai. Pilih yang lain.');
  t.set(r,{uid});t.set(F.doc(db,'users',uid),{username:u,name:u});});
const errors={'auth/invalid-credential':'Email atau kata sandi salah.','auth/email-already-in-use':'Email sudah terdaftar.','auth/weak-password':'Kata sandi terlalu lemah.','auth/invalid-email':'Email tidak valid.'};
async function go(){if(busy)return;busy=true;msg('');
  try{const mail=$('lg-mail').value.trim(),pass=$('lg-pass').value;
    if(mode==='in')await A.signInWithEmailAndPassword(auth,mail,pass);
    else{const u=username();
      if(mode==='up'){const c=await A.createUserWithEmailAndPassword(auth,mail,pass);mode='name';
        try{await claim(c.user.uid,u)}catch(e){setMode('name');throw e}}
      else await claim(auth.currentUser.uid,u);
      await enter(auth.currentUser);}
  }catch(e){msg(errors[e.code]||e.message)}finally{busy=false}}
$('lg-go').onclick=go;
['lg-user','lg-mail','lg-pass'].forEach(i=>$(i).onkeydown=e=>{if(e.key==='Enter')go()});
$('lg-sw').onclick=()=>mode==='name'?window.nxSignOut():setMode(mode==='in'?'up':'in');
$('lg-eye').onclick=e=>{const p=$('lg-pass'),s=p.type==='password';p.type=s?'text':'password';e.target.textContent=s?'Tutup':'Lihat'};
document.querySelector('#nx-login .soc button').onclick=()=>A.signInWithPopup(auth,new A.GoogleAuthProvider()).catch(e=>msg(e.message));
window.nxSignOut=async()=>{await A.signOut(auth);location.reload()};

// ---------- Masuk ke aplikasi ----------
async function enter(user){
  const p=await F.getDoc(F.doc(db,'users',user.uid));
  if(!p.exists())return setMode('name');
  if(me)return;me=user.uid;
  userProfile.name=clean(p.data().name);userProfile.username='@'+clean(p.data().username);userProfile.avatar=avatar(userProfile.name);
  syncUserProfileUI();$('nx-login').style.display='none';
  [...document.body.children].forEach(el=>el.inert=false);
  $('active-chat-name').textContent='Mulai obrolan lewat tombol +';$('active-chat-status').textContent='';$('message-feed').innerHTML='';
  F.onSnapshot(F.query(F.collection(db,'chats'),F.where('members','array-contains',me)),{includeMetadataChanges:true},
    s=>s.docs.forEach(d=>{if(!d.metadata.hasPendingWrites)watch(d.id,d.data().members)}));
}
A.onAuthStateChanged(auth,u=>{if(u){if(!busy)enter(u).catch(e=>msg(e.message))}else setMode('in')});
[...document.body.children].forEach(el=>{if(el.id!=='nx-login'&&el.tagName!=='SCRIPT')el.inert=true});

// ---------- Obrolan ----------
async function watch(id,members){
  if(subs.has(id))return;subs.add(id);
  const other=members.find(m=>m!==me)||me,p=(await F.getDoc(F.doc(db,'users',other))).data()||{};
  const c={id,name:clean(p.name),subtitle:'@'+clean(p.username),avatar:avatar(p.name),time:'',at:0,unread:0,isGroup:false,status:'@'+clean(p.username),messages:[]};
  conversations.push(c);
  F.onSnapshot(F.query(F.collection(db,'chats',id,'messages'),F.orderBy('createdAt'),F.limitToLast(50)),s=>{
    const read=+localStorage.getItem('nx-read-'+id)||0;c.unread=0;
    c.messages=s.docs.map(d=>{const m=d.data({serverTimestamps:'estimate'}),at=m.createdAt?.toMillis()||Date.now();
      c.at=at;c.time=hm(new Date(at));if(m.sender!==me&&at>read)c.unread++;
      return {id:d.id,sender:m.sender===me?'me':'them',type:m.type==='file'?'attachment':m.type==='sticker'?'sticker':'text',
        text:String(m.text||''),fileId:clean(m.fileId),fileName:clean(m.fileName),fileSize:((+m.size||0)/1048576).toFixed(2)+' MB',
        stickerId:clean(m.stickerId),label:clean(m.label),time:c.time}});
    if(activeChatId===id)markRead(c);
    conversations.sort((a,b)=>b.at-a.at);renderChatList();if(activeChatId===id)renderActiveChat();});
  renderChatList();
}
const markRead=c=>{c.unread=0;localStorage.setItem('nx-read-'+c.id,Date.now())};
const select=window.selectChat;
window.selectChat=id=>{const c=conversations.find(x=>x.id===id);if(c)markRead(c);select(id)};
async function send(data,id=activeChatId){
  if(!id)return showToast('Pilih obrolan dulu');
  await F.addDoc(F.collection(db,'chats',id,'messages'),{...data,sender:me,createdAt:F.serverTimestamp()});
  await F.updateDoc(F.doc(db,'chats',id),{lastAt:F.serverTimestamp()});}
const fail=e=>showToast('Gagal: '+(e.code||e.message));
window.handleSendMessage=()=>{const i=$('message-input'),text=i.value.trim().slice(0,4000);if(!text||!activeChatId)return;i.value='';send({type:'text',text}).catch(fail)};
window.sendSticker=(stickerId,label)=>{toggleStickerPopover(false);send({type:'sticker',stickerId,label}).catch(fail)};
window.toggleNewChatModal=async open=>{if(!open)return;
  const u=(prompt('Username yang ingin diajak chat:')||'').trim().replace(/^@/,'').toLowerCase();if(!u)return;
  try{const r=await F.getDoc(F.doc(db,'usernames',u));
    if(!r.exists()||r.data().uid===me)return showToast('Username tidak ditemukan');
    const members=[me,r.data().uid].sort(),id=members.join('_');
    await F.setDoc(F.doc(db,'chats',id),{members,lastAt:F.serverTimestamp()},{merge:true});
    await watch(id,members);window.selectChat(id)}catch(e){fail(e)}};
window.clearCurrentChatHistory=()=>showToast('Hapus riwayat belum tersedia');
window.saveProfileChanges=async()=>{const name=clean($('edit-profile-name').value.trim()).slice(0,40);if(!name)return;
  try{await F.updateDoc(F.doc(db,'users',me),{name});userProfile.name=name;userProfile.avatar=avatar(name);syncUserProfileUI();closeEditProfileModal()}catch(e){fail(e)}};

// ---------- Lampiran (maks 5 MB, disimpan per potongan) ----------
window.nxAttach=async file=>{const chat=activeChatId;
  if(!file)return;if(!chat)return showToast('Pilih obrolan dulu');
  if(file.size>MAX)return showToast('Ukuran file maksimal 5 MB');
  try{showToast('Mengunggah…');
    const bytes=new Uint8Array(await file.arrayBuffer()),n=Math.ceil(bytes.length/CHUNK),ref=F.doc(F.collection(db,'chats',chat,'files'));
    await F.setDoc(ref,{owner:me,name:file.name.slice(0,120),size:file.size,chunks:n});
    for(let i=0;i<n;i++)await F.setDoc(F.doc(ref,'chunks',String(i)),{data:F.Bytes.fromUint8Array(bytes.slice(i*CHUNK,(i+1)*CHUNK))});
    await send({type:'file',fileId:ref.id,fileName:file.name.slice(0,120),size:file.size},chat);
  }catch(e){fail(e)}};
const picker=Object.assign(document.createElement('input'),{type:'file',onchange(){window.nxAttach(this.files[0]);this.value=''}});
window.sendSimulatedAttachment=()=>picker.click();
$('message-feed').addEventListener('click',async e=>{const el=e.target.closest('[data-file]');if(!el?.dataset.file)return;
  try{const ref=F.doc(db,'chats',activeChatId,'files',el.dataset.file),meta=(await F.getDoc(ref)).data(),parts=[];
    for(let i=0;i<meta.chunks;i++)parts.push((await F.getDoc(F.doc(ref,'chunks',String(i)))).data().data.toUint8Array());
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(parts,{type:'application/octet-stream'}));a.download=meta.name;a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),10000)}catch(err){fail(err)}});

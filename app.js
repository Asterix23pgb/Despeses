const URLB='https://atpmdtafhgvdujtokumg.supabase.co',AK='sb_publishable_VnCDmgK9-Qhv2cZVuDpAMg_d8scoEUD';
const ITER=600000,te=new TextEncoder(),td=new TextDecoder();
let ses=null,K=null,V=0,B=null,KEYS=null,cua=Promise.resolve(),tmr;
try{ses=JSON.parse(localStorage.getItem('sessio'))}catch(e){}
const b64=u=>{let s='';new Uint8Array(u).forEach(c=>s+=String.fromCharCode(c));return btoa(s)};
const ub=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const rnd=n=>crypto.getRandomValues(new Uint8Array(n));
const copia=o=>JSON.parse(JSON.stringify(o));
async function seal(key,bytes){const iv=rnd(12),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,bytes));const o=new Uint8Array(12+c.length);o.set(iv);o.set(c,12);return b64(o)}
async function open_(key,s){const u=ub(s);return new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12)},key,u.slice(12)))}
const aes=raw=>crypto.subtle.importKey('raw',raw,'AES-GCM',false,['encrypt','decrypt']);
async function deriva(pw,salt){const m=await crypto.subtle.importKey('raw',te.encode(pw),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:ITER,hash:'SHA-256'},m,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function embolica(pw,raw){const s=rnd(16);return{s:b64(s),d:await seal(await deriva(pw,s),raw)}}
const desembolica=async(pw,w)=>open_(await deriva(pw,ub(w.s)),w.d);
const enc=o=>seal(K,te.encode(JSON.stringify(o)));
const dec=async s=>JSON.parse(td.decode(await open_(K,s)));

// Supabase
function guardaSes(j){ses={at:j.access_token,rt:j.refresh_token,uid:j.user.id,email:j.user.email};localStorage.setItem('sessio',JSON.stringify(ses))}
async function api(path,{method='GET',body,auth=true,prefer}={},retry=true){
 const h={apikey:AK,'Content-Type':'application/json'};if(auth)h.Authorization='Bearer '+ses.at;if(prefer)h.Prefer=prefer;
 const r=await fetch(URLB+path,{method,headers:h,body:body&&JSON.stringify(body)});
 if(r.status===401&&auth&&retry){guardaSes(await api('/auth/v1/token?grant_type=refresh_token',{method:'POST',auth:false,body:{refresh_token:ses.rt}}));return api(path,{method,body,auth,prefer},false)}
 const t=await r.text(),j=t?JSON.parse(t):null;
 if(!r.ok)throw Object.assign(new Error(j?.msg||j?.error_description||j?.message||'Error '+r.status),{status:r.status});
 return j}
const fila=async()=>(await api('/rest/v1/caixes?select=*&user_id=eq.'+ses.uid))[0];

// sincronització
const cau=()=>'caixa_'+ses.uid;
async function desaCau(){if(!K)return;localStorage.setItem(cau(),JSON.stringify({v:V,keys:KEYS,data:await enc(S),base:await enc(B)}))}
function fusiona(b,l,r){
 const map=a=>new Map(a.map(t=>[t.id,JSON.stringify(t)])),mb=map(b.t),ml=map(l.t),mr=map(r.t),t=[];
 for(const id of new Set([...ml.keys(),...mr.keys()])){const x=ml.get(id)!==mb.get(id)?ml.get(id):mr.get(id);if(x)t.push(JSON.parse(x))}
 const lim={};for(const k of new Set([...Object.keys(l.b),...Object.keys(r.b)]))lim[k]=l.b[k]!==b.b[k]?l.b[k]:r.b[k];
 return{t,b:lim,m:[...new Set([...l.m,...r.m])].sort()}}
const estat=x=>$('sy').textContent=x;
async function sync(){
 if(!K)return;
 try{for(let i=0;i<3;i++){
  const row=await fila();if(!row)return;
  KEYS=row.keys;if(row.version!==V){const R=await dec(row.data);S=fusiona(B,S,R);B=R;V=row.version;KEYS=row.keys;if(!S.m.includes(view)&&view!=='g')view=S.m.at(-1);render()}
  const snap=JSON.stringify(S);
  if(snap===JSON.stringify(B))break;
  const res=await api(`/rest/v1/caixes?user_id=eq.${ses.uid}&version=eq.${V}`,{method:'PATCH',prefer:'return=representation',body:{data:await enc(JSON.parse(snap)),version:V+1,updated_at:new Date().toISOString()}});
  if(res.length){V++;B=JSON.parse(snap);break}}
  await desaCau();estat(JSON.stringify(S)===JSON.stringify(B)?'✓ Sincronitzat':'Pendent de sincronitzar')}
 catch(e){estat('Sense sincronitzar: '+(navigator.onLine?e.message:'sense connexió'))}}
const sincronitza=()=>cua=cua.then(sync);
window.desa=()=>{if(!K)return;cua=cua.then(desaCau);estat('Pendent de sincronitzar');clearTimeout(tmr);tmr=setTimeout(sincronitza,800)};

// Face ID / empremta (passkey amb PRF), per dispositiu
let RAW=null,pendent=null;
const bk=()=>'bio_'+ses.uid,bio=()=>{try{return JSON.parse(localStorage.getItem(bk()))}catch(e){return null}};
const ubic=()=>$('bio').textContent=bio()?'Desactivar Face ID en aquest dispositiu':'Activar Face ID / empremta';
async function prf(id,salt){
 const c=await navigator.credentials.get({publicKey:{challenge:rnd(32),allowCredentials:[{type:'public-key',id:ub(id)}],userVerification:'required',extensions:{prf:{eval:{first:ub(salt)}}}}});
 const r=c.getClientExtensionResults().prf?.results?.first;
 if(!r)throw new Error('Aquest dispositiu o navegador no permet desbloquejar amb Face ID. Fes servir la contrasenya.');return r}
async function desaBio(id,salt,sortida){localStorage.setItem(bk(),JSON.stringify({id,salt,d:await seal(await aes(sortida),RAW)}));pendent=null;ubic();await ask('Face ID activat en aquest dispositiu.',{info:1})}
async function obreBio(row){const b=bio();await entra(await open_(await aes(await prf(b.id,b.salt)),b.d),row)}
$('bio').onclick=async()=>{try{
 if(bio()){localStorage.removeItem(bk());ubic();return ask('Face ID desactivat. Pots esborrar la clau d’accés des de la configuració del dispositiu.',{info:1})}
 if(pendent)return await desaBio(pendent.id,pendent.salt,await prf(pendent.id,pendent.salt));
 if(!window.PublicKeyCredential)throw new Error('Aquest navegador no admet Face ID.');
 const salt=rnd(32);
 const c=await navigator.credentials.create({publicKey:{challenge:rnd(32),rp:{name:'Dashboard despeses'},user:{id:rnd(16),name:ses.email,displayName:ses.email},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',residentKey:'preferred',userVerification:'required'},extensions:{prf:{eval:{first:salt}}}}});
 const ext=c.getClientExtensionResults().prf,id=b64(c.rawId);
 if(ext?.results?.first)return await desaBio(id,b64(salt),ext.results.first);
 if(ext?.enabled===false)throw new Error('Aquest dispositiu no permet desbloquejar amb Face ID.');
 pendent={id,salt:b64(salt)};$('bio').textContent='Confirmar Face ID';await ask('Falta un pas: prem «Confirmar Face ID».',{info:1})
 }catch(e){ask(e.name==='NotAllowedError'?'S’ha cancel·lat.':e.message,{info:1})}};

// pantalles d'accés
const lk=$('lk');
function pantalla(titol,camps,botons,text=''){
 lk.innerHTML=`<h2>${titol}</h2><p>${text}</p><form>${camps.map(([id,l,type])=>`<label>${l}<input id="${id}" type="${type}" required></label>`).join('')}<p id="err" style="color:#C62828"></p><div class="bar">${botons.map(([l],i)=>`<button type="${i?'button':'submit'}" class="${i?'s':''}">${l}</button>`).join('')}</div></form>`;
 const f=lk.querySelector('form'),bt=[...f.querySelectorAll('button')];
 const fes=async fn=>{bt.forEach(b=>b.disabled=true);$('err').textContent='';try{await fn()}catch(e){if($('err'))$('err').textContent=e.name==='NotAllowedError'?'S’ha cancel·lat.':e.name==='OperationError'?'Contrasenya o codi incorrecte.':e.message}bt.forEach(b=>b.disabled=false)};
 f.onsubmit=e=>{e.preventDefault();fes(botons[0][1])};
 bt.slice(1).forEach((b,i)=>b.onclick=()=>fes(botons[i+1][1]));
 if(!lk.open)lk.showModal()}
lk.addEventListener('cancel',e=>e.preventDefault());
lk.addEventListener('close',()=>{if(!K)lk.showModal()});
const val=id=>$(id).value;
function compte(){
 const cred=()=>({email:val('em').trim(),password:val('pw')});
 pantalla('Entra al teu compte',[['em','Correu','email'],['pw','Contrasenya del compte','password']],[
  ['Entrar',async()=>{guardaSes(await api('/auth/v1/token?grant_type=password',{method:'POST',auth:false,body:cred()}));await desbloqueig()}],
  ['Crear compte',async()=>{if(!lk.querySelector('form').reportValidity())return;const j=await api('/auth/v1/signup',{method:'POST',auth:false,body:cred()});if(j.access_token){guardaSes(j);await desbloqueig()}else $('err').textContent='Revisa el correu, confirma el compte i després prem Entrar.'}]])}
function novaContrasenya(){const a=val('k1');if(a.length<10)throw new Error('Mínim 10 caràcters.');if(a!==val('k2'))throw new Error('Les dues contrasenyes no coincideixen.');return a}
const NOVA=[['k1','Contrasenya d’encriptació','password'],['k2','Repeteix-la','password']];
async function entra(raw,row){
 RAW=raw;K=await aes(raw);let c=null;try{c=JSON.parse(localStorage.getItem(cau()))}catch(e){}
 if(c){S=await dec(c.data);B=await dec(c.base);V=c.v}else{S=await dec(row.data);B=copia(S);V=row.version}
 KEYS=row?.keys||c.keys;lk.close();ubic();view=S.m.at(-1)||'g';await sincronitza();mesNuevo();view=S.m.at(-1);render()}
async function desbloqueig(){
 let row=null,c=null;try{c=JSON.parse(localStorage.getItem(cau()))}catch(e){}
 try{row=await fila()}catch(e){if(!c)throw e}
 const keys=row?.keys||c?.keys;
 if(!keys)return crea();
 pantalla('Desbloqueja les teves dades',[['k1','Contrasenya d’encriptació','password']],[
  ['Desbloquejar',async()=>entra(await desembolica(val('k1'),keys.p),row)],
  ...(bio()?[['Entrar amb Face ID',()=>obreBio(row)]]:[]),['L’he oblidada',async()=>recupera(row)],['Tancar sessió',surt]],esc(ses.email))}
function crea(){
 pantalla('Crea la contrasenya d’encriptació',NOVA,[['Continuar',async()=>{
  const pw=novaContrasenya(),raw=rnd(32),codi=[...rnd(20)].map(x=>x.toString(16).padStart(2,'0')).join('').match(/.{8}/g).join('-');
  const keys={p:await embolica(pw,raw),r:await embolica(codi,raw)};
  pantalla('Desa el codi de recuperació',[],[['Ja l’he desat',async()=>{
   K=await aes(raw);const buit={m:[],t:[],b:{}};
   await api('/rest/v1/caixes',{method:'POST',body:{user_id:ses.uid,keys,data:await enc(buit)}});
   await entra(raw,await fila())}]],`Apunta’l en un lloc segur. No es tornarà a mostrar.<br><br><b style="user-select:all">${codi}</b>`)}]],'És diferent de la del compte i no s’envia mai al servidor. Mínim 10 caràcters.')}
function recupera(row){
 if(!row)throw new Error('Cal connexió per recuperar les dades.');
 pantalla('Recupera l’accés',[['cr','Codi de recuperació','text'],...NOVA],[['Recuperar',async()=>{
  const raw=await desembolica(val('cr').trim().toLowerCase(),row.keys.r),keys={p:await embolica(novaContrasenya(),raw),r:row.keys.r};
  await api('/rest/v1/caixes?user_id=eq.'+ses.uid,{method:'PATCH',body:{keys}});row.keys=keys;await entra(raw,row)}],['Enrere',desbloqueig]])}
function surt(){localStorage.removeItem(bk());localStorage.removeItem(cau());localStorage.removeItem('sessio');location.reload()}
$('out').onclick=async()=>{await sincronitza();if(JSON.stringify(S)!==JSON.stringify(B)&&!await ask('Hi ha canvis sense sincronitzar que es perdran. Vols sortir igualment?'))return;surt()};
$('del').onclick=async()=>{if(await ask('Vols esborrar el compte i totes les dades? No es pot desfer.'))try{await api('/rest/v1/rpc/esborrar_compte',{method:'POST',body:{}});surt()}catch(e){ask(e.message,{info:1})}};
window.addEventListener('focus',sincronitza);window.addEventListener('online',sincronitza);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)sincronitza()});
setInterval(()=>{if(!document.hidden)sincronitza()},30000);
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
(async()=>{if(!ses)return compte();try{await desbloqueig()}catch(e){compte();$('err').textContent=e.message}})();
try{indexedDB.deleteDatabase('despeses')}catch(e){}
// contrasenyes
const nouCodi=()=>[...rnd(20)].map(x=>x.toString(16).padStart(2,'0')).join('').match(/.{8}/g).join('-');
function contrasenyes(){
 const tanca=['Cancel·lar',()=>lk.close()];
 const desaKeys=async keys=>{await api('/rest/v1/caixes?user_id=eq.'+ses.uid,{method:'PATCH',body:{keys}});KEYS=keys;await desaCau()};
 const fet=async()=>{lk.close();await ask('Contrasenya canviada.',{info:1})};
 const actual=async()=>desembolica(val('k0'),(await fila()).keys.p);
 const K0=['k0','Contrasenya actual d’encriptació','password'];
 pantalla('Contrasenyes',[],[
  ['Canviar la d’encriptació',()=>pantalla('Canviar la d’encriptació',[K0,...NOVA],[['Desar',async()=>{const raw=await actual();await desaKeys({p:await embolica(novaContrasenya(),raw),r:KEYS.r});await fet()}],tanca])],
  ['Canviar la del compte',()=>pantalla('Canviar la del compte',[['np','Nova contrasenya del compte','password']],[['Desar',async()=>{if(val('np').length<10)throw new Error('Mínim 10 caràcters.');await api('/auth/v1/user',{method:'PUT',body:{password:val('np')}});await fet()}],tanca])],
  ['Nou codi de recuperació',()=>pantalla('Nou codi de recuperació',[K0],[['Continuar',async()=>{const raw=await actual(),codi=nouCodi();
    pantalla('Desa el codi de recuperació',[],[['Ja l’he desat',async()=>{await desaKeys({p:KEYS.p,r:await embolica(codi,raw)});lk.close()}],tanca],`El codi anterior deixarà de funcionar.<br><br><b style="user-select:all">${codi}</b>`)}],tanca])],
  tanca])}

// Estils: nom, fons, targeta, text, text suau, línia, accent, sobre accent, radi, radi botó, lletra, accent nit, sobre accent nit
const SA='-apple-system,BlinkMacSystemFont,system-ui,Inter,sans-serif',HE='"Helvetica Neue",Helvetica,Arial,sans-serif',SE='Lora,Georgia,serif';
const TM=[
['Apple','#f5f5f7','#ffffff','#1d1d1f','#6e6e73','#d2d2d7','#0066cc','#ffffff',18,980,SA,'#2997ff','#000000'],
['Aston Martin','#161a11','#161a21','#ffffff','#a7a9ab','#3c4049','#1b6157','#ffffff',20,30,HE],
['Audible','#ffffff','#f7f8f8','#010e19','#56626b','#d1d6d7','#ff8909','#010e19',16,24,SA],
['Claude','#faf9f5','#efe9de','#141413','#6c6a64','#e6dfd8','#cc785c','#ffffff',12,8,SE],
['Deno','#ffffff','#f7f9f9','#1f2328','#56575a','#e5eaea','#70ffaf','#000000',8,6,SA],
['IKEA','#fffefb','#ffffff','#111111','#595959','#dadada','#ffdb00','#111111',8,9999,HE],
['Mintlify','#ffffff','#fafafa','#0a0a0a','#6b6b70','#e5e5e5','#0a0a0a','#ffffff',12,9999,SA,'#ffffff','#0a0a0a'],
['Omega','#ffffff','#f7f7f7','#222222','#555555','#e2e2e2','#c40d2e','#ffffff',10,0,HE],
['Patek Philippe','#ffffff','#faf9f7','#2e2e33','#8c7a66','#e4e0da','#2e2e33','#ffffff',4,999,SE,'#b9a58e','#141413'],
['Spotify','#121212','#1f1f1f','#ffffff','#b3b3b3','#333333','#1ed760','#000000',8,500,SA],
['The North Face','#ffffff','#ffffff','#2a2a2a','#595959','#000000','#000000','#ffffff',12,9999,HE,'#ffffff','#000000'],
['Vite','#16171d','#202127','#ffffff','#a8a6b3','#3b3440','#b39aff','#16171d',12,8,SA]];
const nit=matchMedia('(prefers-color-scheme: dark)');
const pref=(k,d)=>{try{return localStorage.getItem(k)||d}catch(e){return d}},posa=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
function tema(){
 const t=TM.find(x=>x[0]===pref('estil'))||TM[0];let[,bg,card,tx,mut,line,acc,on,r,rb,font,na,no]=t;
 const fosc=bg<'#8';
 if(nit.matches&&!fosc){bg='#0e0e10';card='#1c1c1e';tx='#f5f5f7';mut='#a1a1a6';line='#3a3a3c';acc=na||acc;on=no||on}
 const s=document.documentElement.style;
 Object.entries({bg,card,tx,mut,line,acc,on,r:r+'px',rb:rb+'px',font,d:tx,a:tx,l:line}).forEach(([k,v])=>s.setProperty('--'+k,v));
 s.colorScheme=nit.matches||fosc?'dark':'light';document.body.classList.toggle('fosc',nit.matches||fosc);
 document.querySelector('meta[name=theme-color]').content=bg}

// Idiomes: català|castellà|anglès
const TX=`Les meves despeses|Mis gastos|My expenses
+ Sumar ingrés|+ Sumar ingreso|+ Add income
− Sumar despesa|− Sumar gasto|− Add expense
Dreceres|Atajos|Shortcuts
ingrés|ingreso|income
despesa|gasto|expense
Les dades s’encripten i se sincronitzen|Los datos se encriptan y se sincronizan|Data is encrypted and synced
Sincronitzat|Sincronizado|Synced
Pendent de sincronitzar|Pendiente de sincronizar|Waiting to sync
Sense sincronitzar|Sin sincronizar|Not synced
sense connexió|sin conexión|offline
Ingressos|Ingresos|Income
Ingrés|Ingreso|Income
Despeses|Gastos|Expenses
Invertit|Invertido|Invested
Disponible|Disponible|Available
Taxa d’estalvi|Tasa de ahorro|Savings rate
estalvi|ahorro|saved
Com va el mes|Cómo va el mes|This month
Les despeses i inversions superen els ingressos.|Los gastos e inversiones superan los ingresos.|Expenses and investments exceed income.
Repartiment acumulat|Reparto acumulado|Overall breakdown
Categories i pressupost del mes|Categorías y presupuesto del mes|Categories and monthly budget
Evitables|Evitables|Avoidable
Obligatòries|Obligatorios|Essential
Voluntàries|Voluntarios|Voluntary
Inversió a mitjà termini|Inversión a medio plazo|Medium-term investment
Inversió a llarg termini|Inversión a largo plazo|Long-term investment
Altres|Otros|Other
Nòmina|Nómina|Salary
Transferència|Transferencia|Transfer
del total|del total|of total
superat|superado|exceeded
a prop del límit|cerca del límite|close to limit
Límit|Límite|Limit
de|de|of
Límit mensual en euros (0 per treure’l)|Límite mensual en euros (0 para quitarlo)|Monthly limit in euros (0 to remove)
Evolució mensual|Evolución mensual|Monthly trend
Verd fosc: ingressos. Barra apilada: despeses (vermell), inversions (verd clar) i disponible (blau).|Verde oscuro: ingresos. Barra apilada: gastos (rojo), inversiones (verde claro) y disponible (azul).|Dark green: income. Stacked bar: expenses (red), investments (light green) and available (blue).
Inversions|Inversiones|Investments
Superes els ingressos en|Superas los ingresos en|Over income by
Moviments|Movimientos|Transactions
Totes les categories|Todas las categorías|All categories
Data|Fecha|Date
Concepte|Concepto|Description
Categoria|Categoría|Category
Subcategoria|Subcategoría|Subcategory
Import|Importe|Amount
Cotxe, gimnàs, regals…|Coche, gimnasio, regalos…|Car, gym, gifts…
Es repeteix cada mes|Se repite cada mes|Repeats monthly
Cancel·lar|Cancelar|Cancel
Desar|Guardar|Save
Eliminar seleccionats|Eliminar seleccionados|Delete selected
Eliminar|Eliminar|Delete
Editar|Editar|Edit
Confirmar Face ID|Confirmar Face ID|Confirm Face ID
Confirmar|Confirmar|Confirm
Ctrl + Majús + ↑/↓ amplia la selecció. Esc la desfà.|Ctrl + Mayús + ↑/↓ amplía la selección. Esc la deshace.|Ctrl + Shift + ↑/↓ extends the selection. Esc clears it.
Encara no hi ha moviments. Fes servir «Sumar ingrés» o «Sumar despesa».|Aún no hay movimientos. Usa «Sumar ingreso» o «Sumar gasto».|No transactions yet. Use “Add income” or “Add expense”.
Sumar|Sumar|Add
Indica la data, el concepte i un import més gran que zero.|Indica la fecha, el concepto y un importe mayor que cero.|Enter a date, a description and an amount above zero.
Vols eliminar aquest moviment?|¿Quieres eliminar este movimiento?|Delete this transaction?
Vols eliminar|¿Quieres eliminar|Delete
moviments?|movimientos?|transactions?
moviments|movimientos|transactions
Se substituiran les dades actuals. Vols continuar?|Se reemplazarán los datos actuales. ¿Continuar?|Current data will be replaced. Continue?
El fitxer no és una còpia vàlida.|El archivo no es una copia válida.|Not a valid backup file.
D’acord|De acuerdo|OK
Entra al teu compte|Entra en tu cuenta|Sign in
Correu|Correo|Email
Contrasenya del compte|Contraseña de la cuenta|Account password
Entrar amb Face ID|Entrar con Face ID|Sign in with Face ID
Entrar|Entrar|Sign in
Crear compte|Crear cuenta|Create account
Revisa el correu, confirma el compte i després prem Entrar.|Revisa el correo, confirma la cuenta y pulsa Entrar.|Check your email, confirm, then sign in.
Desbloqueja les teves dades|Desbloquea tus datos|Unlock your data
Contrasenya d’encriptació|Contraseña de encriptación|Encryption password
Repeteix-la|Repítela|Repeat it
Desbloquejar|Desbloquear|Unlock
L’he oblidada|La he olvidado|I forgot it
Tancar sessió|Cerrar sesión|Sign out
Crea la contrasenya d’encriptació|Crea la contraseña de encriptación|Create your encryption password
Continuar|Continuar|Continue
És diferent de la del compte i no s’envia mai al servidor. Mínim 10 caràcters.|Es distinta de la de la cuenta y nunca se envía al servidor. Mínimo 10 caracteres.|Different from your account password and never sent to the server. At least 10 characters.
Desa el codi de recuperació|Guarda el código de recuperación|Save your recovery code
Ja l’he desat|Ya lo he guardado|I saved it
Apunta’l en un lloc segur. No es tornarà a mostrar.|Apúntalo en un lugar seguro. No se volverá a mostrar.|Write it down somewhere safe. It won’t be shown again.
Recupera l’accés|Recupera el acceso|Recover access
Codi de recuperació|Código de recuperación|Recovery code
Recuperar|Recuperar|Recover
Enrere|Atrás|Back
Contrasenya o codi incorrecte.|Contraseña o código incorrecto.|Wrong password or code.
Mínim 10 caràcters.|Mínimo 10 caracteres.|At least 10 characters.
Les dues contrasenyes no coincideixen.|Las dos contraseñas no coinciden.|Passwords don’t match.
S’ha cancel·lat.|Se ha cancelado.|Cancelled.
Activar Face ID / empremta|Activar Face ID / huella|Enable Face ID / fingerprint
Desactivar Face ID en aquest dispositiu|Desactivar Face ID en este dispositivo|Disable Face ID on this device
Face ID activat en aquest dispositiu.|Face ID activado en este dispositivo.|Face ID enabled on this device.
Face ID desactivat. Pots esborrar la clau d’accés des de la configuració del dispositiu.|Face ID desactivado. Puedes borrar la llave de acceso en los ajustes del dispositivo.|Face ID disabled. You can delete the passkey in your device settings.
Falta un pas: prem «Confirmar Face ID».|Falta un paso: abre el menú y pulsa «Confirmar Face ID».|One more step: open the menu and tap “Confirm Face ID”.
Esborrar compte|Borrar cuenta|Delete account
Vols esborrar el compte i totes les dades? No es pot desfer.|¿Borrar la cuenta y todos los datos? No se puede deshacer.|Delete your account and all data? This cannot be undone.
Hi ha canvis sense sincronitzar que es perdran. Vols sortir igualment?|Hay cambios sin sincronizar que se perderán. ¿Salir igualmente?|Unsynced changes will be lost. Sign out anyway?
Exportar dades|Exportar datos|Export data
Importar dades|Importar datos|Import data
Menú|Menú|Menu
Idioma|Idioma|Language
Tancar|Cerrar|Close
Contrasenyes|Contraseñas|Passwords
Canviar la del compte|Cambiar la de la cuenta|Change account password
Canviar la d’encriptació|Cambiar la de encriptación|Change encryption password
Nou codi de recuperació|Nuevo código de recuperación|New recovery code
Contrasenya actual d’encriptació|Contraseña actual de encriptación|Current encryption password
Nova contrasenya del compte|Nueva contraseña de la cuenta|New account password
Contrasenya canviada.|Contraseña cambiada.|Password changed.
El codi anterior deixarà de funcionar.|El código anterior dejará de funcionar.|The old code will stop working.
Global|Global|Overall`.split('\n').map(l=>l.split('|'));
let IX=0,mapa,re;
const orig=new WeakMap();
function tr(s){return IX?s.replace(re,m=>mapa.get(m)):s}
function node(n){
 if(n.nodeType===3){const p=n.parentElement;if(!p||p.closest('td:nth-child(3),td:nth-child(5),script,style,#idi,#est'))return;
  let o=orig.get(n);if(!o||o[1]!==n.data)o=[n.data,n.data];const v=tr(o[0]);orig.set(n,[o[0],v]);if(n.data!==v)n.data=v}
 else if(n.nodeType===1){if(n.placeholder){n.dataset.ph??=n.placeholder;n.placeholder=tr(n.dataset.ph)}n.childNodes.forEach(node)}}
function idioma(){
 IX=Math.max(0,['ca','es','en'].indexOf(pref('idioma','ca')));
 window.LOC=['ca-ES','es-ES','en-GB'][IX];document.documentElement.lang=['ca','es','en'][IX];
 mapa=new Map(TX.map(x=>[x[0],x[IX]]));
 const k=[...mapa.keys()].sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
 re=new RegExp('(?<!\\p{L})(?:'+k.join('|')+')(?!\\p{L})','gu')}
idioma();tema();
new MutationObserver(m=>m.forEach(x=>x.type==='characterData'?node(x.target):x.addedNodes.forEach(node))).observe(document.body,{subtree:true,childList:true,characterData:true});

// menú
const menu=document.createElement('dialog');menu.id='menu';
menu.innerHTML=`<h2>Menú</h2><label class="it" id="i-idi">Idioma<select id="idi"><option value="ca">Català</option><option value="es">Castellano</option><option value="en">English</option></select></label><label class="it" id="i-est">Look&Feel<select id="est">${TM.map(t=>`<option>${t[0]}</option>`).join('')}</select></label>`;
document.body.append(menu);
const item=(el,id)=>{el.className='it';if(id)el.id=id;menu.append(el)};
const nou=(text,id)=>{const b=document.createElement('button');b.textContent=text;item(b,id);return b};
item($('bio'));nou('Contrasenyes','pwd').onclick=contrasenyes;
item(document.querySelector('[data-a=exp]'),'i-exp');item(document.querySelector('[data-a=imp]'),'i-imp');
item($('out'));item($('del'));nou('Tancar','x');
const h=document.createElement('button');h.id='ham';h.textContent='☰';h.setAttribute('aria-label','Menú');h.onclick=()=>menu.showModal();
document.querySelector('.top').append(h);
menu.addEventListener('click',e=>{if(e.target===menu||e.target.closest('button'))menu.close()});
$('idi').value=pref('idioma','ca');$('est').value=pref('estil','Apple');
$('idi').onchange=e=>{posa('idioma',e.target.value);idioma();node(document.body);render()};
$('est').onchange=e=>{posa('estil',e.target.value);tema()};
nit.addEventListener('change',tema);node(document.body);render();

const DB='carnet-voyage-v1';
let state={trips:[],expenses:[],activeTrip:null};
const $=id=>document.getElementById(id);
const today=()=>new Date().toISOString().slice(0,10);
const euro=n=>new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(n||0);
function load(){try{const s=JSON.parse(localStorage.getItem(DB));if(s)state=s}catch(e){} if(!state.trips.length){const t={id:crypto.randomUUID(),name:'Mon premier voyage',start:'',end:'',currency:'MAD',rate:0.1};state.trips=[t];state.activeTrip=t.id;save()} if(!state.activeTrip)state.activeTrip=state.trips[0].id; }
function save(){localStorage.setItem(DB,JSON.stringify(state));render()}
function trip(){return state.trips.find(t=>t.id===state.activeTrip)||state.trips[0]}
function render(){
 const t=trip();$('tripSelect').innerHTML=state.trips.map(x=>`<option value="${x.id}" ${x.id===t.id?'selected':''}>${esc(x.name)}</option>`).join('');
 $('tripMeta').textContent=`Devise locale : ${t.currency} · Taux enregistré : 1 ${t.currency} = ${t.rate} EUR`;
 $('currency').innerHTML=`<option value="EUR">EUR (€)</option><option value="${esc(t.currency)}">${esc(t.currency)} (locale)</option>`;
 const rows=state.expenses.filter(e=>e.tripId===t.id).sort((a,b)=>b.date.localeCompare(a.date));
 const toEur=e=>e.currency==='EUR'?e.amount:e.amount*e.rate;
 const total=rows.reduce((s,e)=>s+toEur(e),0), card=rows.filter(e=>e.payment==='Carte').reduce((s,e)=>s+toEur(e),0),cash=rows.filter(e=>e.payment==='Espèces').reduce((s,e)=>s+toEur(e),0);
 $('totalEur').textContent=euro(total);$('cardTotal').textContent=euro(card);$('cashTotal').textContent=euro(cash);$('count').textContent=rows.length;
 $('expenseList').innerHTML=rows.length?rows.map(e=>`<div class="expense"><div class="expense-top"><div><strong>${esc(e.category)}</strong><br><small>${e.date} · ${esc(e.author)} · ${esc(e.payment)}</small></div><strong>${Number(e.amount).toLocaleString('fr-FR',{maximumFractionDigits:2})} ${esc(e.currency)}</strong></div>${e.detail?`<p>${esc(e.detail)}</p>`:''}<small>Équivalent : ${euro(toEur(e))}</small><div class="expense-actions"><button class="secondary" onclick="editExpense('${e.id}')">Modifier</button><button class="secondary" onclick="deleteExpense('${e.id}')">Supprimer</button></div></div>`).join(''):'<p class="muted">Aucune dépense pour ce voyage.</p>';
}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
$('date').value=today();
$('tripSelect').onchange=e=>{state.activeTrip=e.target.value;resetForm();render()};
$('newTripBtn').onclick=()=>{$('tripDialog').showModal()};
$('tripForm').onsubmit=e=>{if(e.submitter?.value==='cancel')return;e.preventDefault();const t={id:crypto.randomUUID(),name:$('tripName').value.trim(),start:$('tripStart').value,end:$('tripEnd').value,currency:$('localCurrency').value.trim().toUpperCase(),rate:Number($('rate').value)};if(!t.name||!t.currency||!(t.rate>0))return;state.trips.push(t);state.activeTrip=t.id;$('tripDialog').close();$('tripForm').reset();$('localCurrency').value='MAD';$('rate').value='0.10';save();resetForm()};
$('expenseForm').onsubmit=e=>{e.preventDefault();const id=$('expenseId').value,t=trip(),currency=$('currency').value;const old=state.expenses.find(x=>x.id===id);const item={id:id||crypto.randomUUID(),tripId:t.id,date:$('date').value,author:$('author').value,currency,amount:Number($('amount').value),payment:$('payment').value,category:$('category').value,detail:$('detail').value.trim(),rate:old?.rate??t.rate};if(!item.date||!(item.amount>0))return; if(id)state.expenses=state.expenses.map(x=>x.id===id?item:x);else state.expenses.push(item);resetForm();save()};
function resetForm(){$('expenseForm').reset();$('expenseId').value='';$('date').value=today();$('formTitle').textContent='Nouvelle dépense';$('saveBtn').textContent='Enregistrer la dépense';$('cancelEdit').classList.add('hidden');}
window.editExpense=id=>{const e=state.expenses.find(x=>x.id===id);if(!e)return;$('expenseId').value=e.id;$('date').value=e.date;$('author').value=e.author;$('currency').value=e.currency;$('amount').value=e.amount;$('payment').value=e.payment;$('category').value=e.category;$('detail').value=e.detail;$('formTitle').textContent='Modifier la dépense';$('saveBtn').textContent='Enregistrer les modifications';$('cancelEdit').classList.remove('hidden');window.scrollTo({top:0,behavior:'smooth'})};
window.deleteExpense=id=>{if(confirm('Supprimer cette dépense ?')){state.expenses=state.expenses.filter(x=>x.id!==id);save()}};
$('cancelEdit').onclick=resetForm;
$('backupBtn').onclick=()=>download('carnet-voyage-sauvegarde-'+today()+'.json',JSON.stringify(state,null,2),'application/json');
$('exportCsv').onclick=()=>{const t=trip(),rows=state.expenses.filter(e=>e.tripId===t.id);const cols=['voyage','date','auteur','devise','montant','mode','objet','detail','taux_local_vers_eur','equivalent_eur'];const csv=[cols,...rows.map(e=>[t.name,e.date,e.author,e.currency,e.amount,e.payment,e.category,e.detail,e.rate,e.currency==='EUR'?e.amount:e.amount*e.rate])].map(r=>r.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(';')).join('\r\n');download('depenses-'+t.name.replace(/[^a-z0-9-]/gi,'-')+'.csv','\ufeff'+csv,'text/csv;charset=utf-8')};
function download(name,data,type){const a=document.createElement('a'),u=URL.createObjectURL(new Blob([data],{type}));a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
$('restoreFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const incoming=JSON.parse(await f.text());if(!Array.isArray(incoming.trips)||!Array.isArray(incoming.expenses))throw Error();if(confirm('Remplacer les données actuelles par cette sauvegarde ?')){state=incoming;save();resetForm();$('backupStatus').textContent='Sauvegarde restaurée.'}}catch(err){alert('Fichier de sauvegarde invalide.')}e.target.value=''};
function connectivity(){const online=navigator.onLine;$('syncBadge').textContent=online?'Connecté · données locales':'Hors ligne · données locales';$('syncBadge').style.background=online?'#dcece5':'#f3ead9'}
window.addEventListener('online',connectivity);window.addEventListener('offline',connectivity);
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
load();render();connectivity();
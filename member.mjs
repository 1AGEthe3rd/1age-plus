const $=id=>document.getElementById(id),api='https://page-identity-api-staging.up.railway.app/api/plus/';
const src=new URLSearchParams(location.search).get('src');
const source=['home','page','shared','christmas'].includes(src)?src:'direct';
const url='https://1age.plus/?src=shared';
function metric(event){
 if(navigator.globalPrivacyControl||navigator.doNotTrack==='1')return;
 fetch(api+'metric',{method:'POST',body:JSON.stringify({event,source}),credentials:'omit',headers:{'Content-Type':'application/json'},keepalive:true}).catch(()=>{});
}
metric('plus_view');
const frame=$('member');
const init=()=>frame.contentWindow.postMessage('init-plus','https://1age.page');
frame.addEventListener('load',init);
addEventListener('message',e=>{
 if(e.origin!=='https://1age.page'||e.source!==frame.contentWindow||e.data?.kind!=='plus-panel')return;
 const v=e.data;
 if(v.ready)init();
 if(Number.isFinite(v.height))frame.style.height=Math.min(4000,Math.max(48,v.height+2))+'px';
 if('active'in v){$('status').hidden=!v.active;$('status').textContent='Active membership';document.querySelector('.offer').hidden=!!v.active;}
 if(v.checkout)metric('checkout_start');
});
$('share').onclick=async()=>{
 try{
  if(navigator.share)await navigator.share({title:'1AGE Plus',url});
  else{await navigator.clipboard.writeText(url);$('share').textContent='Link copied';}
  metric('share');
 }catch(e){if(e.name!=='AbortError')$('share').textContent=url;}
};
async function update(){
 const r=await fetch(api+'offer',{credentials:'omit',cache:'no-store'});
 if(!r.ok)return;
 const {offer:o,urls,merchant}=await r.json();
 if(o.code&&Date.parse(o.ends)>Date.now()&&(o.code!=='christmas'||(o.months===1&&o.cents===111&&o.remaining===3))){
  $('label').textContent=o.code==='christmas'?'Christmas offer · New members':'New member offer';
  $('standard').hidden=o.cents>=333;
  $('price').textContent='$'+(o.cents/100).toFixed(2);
  const christmas=o.code==='christmas';
  $('period').textContent=christmas?'/month for 3 months':' for '+o.months+(o.months===1?' month':' months');
  $('saving').hidden=false;
  $('saving').textContent=christmas?'$3.33 total · Save $6.66':'Save $'+((333*o.months-o.cents)/100).toFixed(2)+' over '+o.months+(o.months===1?' month':' months');
  $('terms').textContent='Then $3.33/month. Approve each payment.';
  $('deadline').textContent='Join by '+new Date(Date.parse(o.ends)-1).toLocaleString('en-US',{timeZone:'America/Los_Angeles',month:'long',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'})+' Pacific.';
  const expire=()=>{const ms=Date.parse(o.ends)-Date.now();if(ms<=0)location.reload();else setTimeout(expire,Math.min(ms,86400000));};expire();
 }
 if(merchant)$('legal').append(document.createTextNode(merchant));
 for(const [label,href] of Object.entries(urls||{})){
  if(!href.startsWith('https://'))continue;
  const a=document.createElement('a');a.href=href;a.textContent=label;$('legal').append(a);
 }
}
update().catch(()=>{});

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
 if(Number.isFinite(v.height))frame.style.height=Math.min(4000,Math.max(170,v.height+18))+'px';
 if('active'in v)$('status').textContent=v.active?'ACTIVE':'MEMBERSHIP';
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
 if(o.code&&Date.parse(o.ends)>Date.now()){
  $('label').textContent=o.code==='christmas'?'Christmas offer · New members':'New member offer';
  $('price').textContent='$'+(o.cents/100).toFixed(2);
  $('period').textContent=o.months===12?'for the first year':'for the first month';
  $('saving').hidden=false;
  $('saving').textContent='Save $'+((333*o.months-o.cents)/100).toFixed(2)+' compared with '+(o.months===12?'12 monthly payments.':'the monthly rate.');
  $('terms').textContent=(o.months===12?'Your year starts on activation. ':'')+'After that, renew for $3.33 per month. Each payment requires your approval.';
  $('deadline').textContent='Offer ends '+new Date(Date.parse(o.ends)-1).toLocaleString('en-US',{timeZone:'America/Los_Angeles',month:'long',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'})+' Pacific.';
  const expire=()=>{const ms=Date.parse(o.ends)-Date.now();if(ms<=0)location.reload();else setTimeout(expire,Math.min(ms,86400000));};expire();
 }
 if(merchant)$('legal').append(document.createTextNode(merchant));
 for(const [label,href] of Object.entries(urls||{})){
  if(!href.startsWith('https://'))continue;
  const a=document.createElement('a');a.href=href;a.textContent=label;$('legal').append(a);
 }
}
update().catch(()=>{});

// Applies language, saved edits, order, pictures and colours; runs the countdown and phone links.
{
const $=i=>document.getElementById(i),root=document.documentElement,all=s=>document.querySelectorAll(s)
const DEF={film:[20,4,5,6,7,8,9],bands:['sovga','xususiyat','mazband','xarita','yosh','mavzular','olimlar','qollash','ehtiyot','savol','buyurtma'],hidden:[],extra:[],images:{label:'img/label.webp',mazlabel:'img/maz-label.webp',photo:'img/photo.webp',maz:'img/maz.webp',sovga:'img/sovga.webp'},colors:{pink:'#e3e9f2',red:'#ecbc4f',deep:'#0b1a4a',jelly:'#86b81c'},phone:'+998 55 588-55-15',sms:'',promo:true,promoEnd:'2027-01-10',texts:{uz:{},ru:{}}}
window.DEFAULTS=DEF
let raw={},lang=''
try{raw=JSON.parse($('content').textContent)}catch{}
try{lang=localStorage.lang||''}catch{}
if(location.hash==='#ru'||location.hash==='#uz')lang=location.hash.slice(1)
if(lang!=='uz'&&lang!=='ru')lang='uz'
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),rich=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')
window.t=k=>raw.texts?.[lang]?.[k]??TEXTS[lang][k]??''
const first=document.querySelector('footer')
// the offer runs to the end of its last day, Tashkent time
const left=()=>Date.parse(SITE.promoEnd+'T23:59:59+05:00')-Date.now(),live=()=>SITE.promo&&left()>0
let shown=null
const tick=()=>{const on=live();if(on!==shown){apply();return}if(!on)return
 const s=Math.floor(left()/1000),v=[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60]
 all('.cd').forEach(e=>[...e.querySelectorAll('b')].forEach((b,i)=>{const x=String(v[i]).padStart(2,'0');if(b.textContent!==x)b.textContent=x}))}
const apply=()=>{
 const C=window.SITE={...DEF,...raw,images:{...DEF.images,...raw.images},colors:{...DEF.colors,...raw.colors}},hid=new Set(C.hidden)
 C.film=C.film.filter(i=>!hid.has('c'+i));C.live=shown=live();root.lang=lang
 for(const[k,v]of Object.entries(C.colors))root.style.setProperty('--'+k,v)
 const box=$('text'),last=box.querySelector('[data-sec=c10]');for(const i of DEF.film)box.querySelector(`[data-sec=c${i}]`).hidden=true
 for(const i of C.film){const e=box.querySelector(`[data-sec=c${i}]`);e.hidden=false;box.insertBefore(e,last)}
 all('.extra').forEach(e=>e.remove())
 for(const x of C.extra){const e=document.createElement('section');e.className='band extra '+({white:'white',deep:'red'}[x.bg]||'pale');e.dataset.sec=x.id
  e.innerHTML=`<div class="in${x.image?' two':''}"><div><h2>${rich(x[lang+'T']||x.uzT||'')}</h2><p class="lead">${rich(x[lang+'B']||x.uzB||'')}</p></div>${x.image?`<img class="shot" src="${esc(x.image)}" alt="" loading="lazy">`:''}</div>`;first.before(e)}
 for(const id of new Set([...C.bands,...DEF.bands,...C.extra.map(x=>x.id)])){const e=document.querySelector(`main~[data-sec="${CSS.escape(id)}"]`);if(e){e.hidden=hid.has(id);first.before(e)}}
 all('[data-t]').forEach(e=>{const v=t(e.dataset.t);e.innerHTML=rich(v);e.hidden=!v})
 all('[data-img]').forEach(e=>{e.src=C.images[e.dataset.img]})
 all('[data-promo]').forEach(e=>{e.hidden=!C.live||hid.has(e.dataset.sec)})
 all('[data-num]').forEach(e=>{e.textContent=C.phone});all('[data-tel]').forEach(e=>{e.href='tel:'+C.phone.replace(/[^+\d]/g,'')})
 all('.cd').forEach(e=>{e.innerHTML=['d','h','m','s'].map(k=>`<span><b>00</b>${esc(t('cd.'+k))}</span>`).join('')})
 all('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===lang))
 all('.lf').forEach(order);tick();dispatchEvent(new Event('content'))
}
// the order button is an SMS link whose text follows the form
const val=(f,k)=>f.elements[k]?.value.trim()||''
function order(f){const L=[t('f.hello')+(SITE.live?' '+t('f.gift'):''),t('f.n')+': '+val(f,'name'),t('f.p')+': '+val(f,'phone')];if(f.elements.qty)L.push(t('f.q')+': '+(val(f,'qty')||1))
 f.querySelector('.send').href='sms:'+(SITE.sms||SITE.phone).replace(/[^+\d]/g,'')+'?&body='+encodeURIComponent(L.join('\n'))}
all('.lf').forEach(f=>{const m=f.querySelector('.msg'),b=f.querySelector('.send')
 f.addEventListener('input',()=>{order(f);m.textContent=''})
 f.addEventListener('submit',e=>{e.preventDefault();b.click()})
 f.addEventListener('focusin',e=>{if(e.target.matches('input')&&!f.closest('dialog'))document.body.classList.add('typing')})
 f.addEventListener('focusout',()=>setTimeout(()=>{if(!document.activeElement?.matches('.lf input'))document.body.classList.remove('typing')},150))
 b.addEventListener('click',e=>{order(f);const n=val(f,'phone').replace(/\D/g,''),bad=val(f,'name').length<2?['name','f.badname']:n.length<9||n.length>15?['phone','f.badphone']:0
  if(bad){e.preventDefault();m.textContent=t(bad[1]);f.elements[bad[0]].focus();return}
  // on the public site lead.js names a Google Form that stores the order; here it falls back to SMS
  if(window.LEAD){e.preventDefault();if(b.dataset.busy)return;b.dataset.busy=1;m.textContent=t('f.wait')
   const E=LEAD.entry,d=new URLSearchParams({['entry.'+E.name]:val(f,'name'),['entry.'+E.phone]:val(f,'phone'),['entry.'+E.qty]:val(f,'qty')||'1',['entry.'+E.src]:[({l1:'tepa',l2:'past',l3:'tugma'})[f.id],lang,SITE.live?'maz sovg‘a':'',new URLSearchParams(location.search).get('utm_source')||''].filter(Boolean).join(', ')})
   fetch(LEAD.url,{method:'POST',mode:'no-cors',body:d}).then(()=>{f.reset();order(f);m.textContent=t(f.id==='l3'?'f.thx3':'f.thx');window.fbq?.('track','Lead')},()=>{m.textContent=t('f.err')+' '+SITE.phone}).finally(()=>{delete b.dataset.busy});return}
  const pc=!matchMedia('(pointer:coarse)').matches;if(pc)e.preventDefault();m.textContent=t(pc?'f.pc':'f.sent')+' '+SITE.phone})})
const setLang=l=>{lang=l;try{localStorage.lang=l}catch{}apply()}
all('.lang button').forEach(b=>b.onclick=()=>setLang(b.dataset.l))
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(SITE.phone);$('msg').textContent=t('f.ok')}catch{$('msg').textContent=SITE.phone}}
if(matchMedia('(prefers-reduced-motion:reduce)').matches){document.querySelector('#ship animateMotion').remove();$('ship').remove()}
// scroll hint: there from the start, hides while scrolling, comes back after a pause until the film ends
{const h=$('hint'),smooth=matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth';let id
 const top=e=>{const r=e.getBoundingClientRect();return innerWidth>=900?r.top+r.height/2-innerHeight/2:r.top-innerHeight*.52}
 const next=()=>[...all('.ch:not([hidden])')].map(top).find(y=>y>60)
 addEventListener('scroll',()=>{if(scrollY<30){h.classList.remove('off');return}h.classList.add('off');clearTimeout(id);id=setTimeout(()=>{if(next()!==undefined&&!document.body.classList.contains('typing'))h.classList.remove('off')},2500)},{passive:true})
 h.onclick=()=>{const y=next();if(y!==undefined)scrollBy({top:y,behavior:smooth})}}
// "more information" button: opens the lead form in a dialog
{const d=$('ask');all('[data-ask]').forEach(b=>b.addEventListener('click',()=>{d.querySelector('.msg').textContent='';d.showModal()}))
 d.querySelector('.x').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})}
window.SITEAPI={get:()=>structuredClone(raw),set:c=>{raw=c;apply()},lang:()=>lang,setLang,admin(){}}
apply();setInterval(tick,1000)
}

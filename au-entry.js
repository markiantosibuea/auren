// Defer Three.js and product and room geometry until Studio 3D is requested.
(()=>{
 const parts=new Map();
 const scripts=[...(window.Auren1002?[]:['curves43','model81','model150','model300','model500','model1000','model1001','model1002']), 'precision55','shape80','material80','model80','shape81','finish81','view81','shape150','finish150','shape300','finish300','shape500','finish500','shape1000','finish1000','shape1001','finish1001','shape1002','finish1002','shape1003','finish1003','shape1004','finish1004'];
 const part=window.auPart;
 window.engine81=(viewer=false,pilot=false,current=true,latest=true,next=true,v1010=true,v1011=true,v1012=true,v1013=true,v1018=true,update20=false,update21=false,update22=false,update23=false)=>{
   const worker=viewer&&typeof Worker==='function';
   const core=pilot||!viewer?[...scripts,"finish1005","model1006","shape1006"]:scripts;
   // Stream transforms inside the background worker, load prior pilot materials only for their own SKU.
   const list=worker&&current&&!pilot?[...core.filter(id=>id!=="finish1004"&&id!=="finish1003"),"finish1007","model1007"]:current||!viewer?[...core,"shape1007","finish1007","model1007"]:core;
   const modules=latest||!viewer?[...list,"shape1008","finish1008","model1008"]:list;
   const final=next||!viewer?[...modules,"shape1009","finish1009","model1009"]:modules;const active=v1010||!viewer?[...final,"shape1010","model1010"]:final;const current11=v1011||!viewer?[...active,"shape1011","model1011"]:active;const current12=v1012||!viewer?[...current11,"shape1012","model1012"]:current11;const current13=v1013||!viewer?[...current12,"shape1013","model1013"]:current12;const current18=v1018||!viewer?[...current13,"shape1018","model1018","shape1019","model1019",...(update20||update21||update22||update23||!viewer?["shape1020","model1020"]:[]),...(update21||update22||update23||!viewer?["shape1021","model1021"]:[]),...(update22||update23||!viewer?["shape1022","model1022"]:[]),...(update23||!viewer?["shape1023","model1023"]:[])]:current13;return Promise.all(current18.filter(id=>!worker||!id.startsWith("shape")).map(part))
 };
 const direct=document.documentElement.hasAttribute('data-direct-studio')
 let pending=null,current=null
 function load(){
  if(window.auren30)return Promise.resolve()
  if(window.loadEditor1003)return window.loadEditor1003.catch(()=>{window.loadEditor1003=null;return load()})
  if(!pending)pending=new Promise((resolve,reject)=>{
    const s=document.createElement("script")
    s.src=auFile('au-render.js')
    s.onload=()=>window.auren30?resolve():reject(Error("studio"))
    s.onerror=()=>reject(Error("studio"))
    document.head.append(s)
  }).catch(e=>{pending=null;throw e})
  return pending
 }
 function launch(trigger,options={}){
  if(!direct&&window.aurenInline)return window.aurenInline(trigger,options);
  if(current)return
  const dialog=document.createElement("dialog")
  dialog.id="build30";dialog.setAttribute('aria-label','Studio 3D')
  if(trigger?.classList.contains("saved33")||window.auHost?.opts?.tint)dialog.dataset.hasTint="yes"
  dialog.innerHTML='<div class="d-loading"><h2>Menyiapkan Studio 3D…</h2><progress aria-label="Memuat mesin 3D"></progress><br><button type="button" id="exitLoading30">Kembali</button></div>'
  document.body.append(dialog)
  current=dialog
  let dest='',sku=''
  function finish(action,item){
   if(current!==dialog)return
   dest=action;sku=item;dialog.close()
  }
  dialog.addEventListener('close',()=>{
   window.orbit500?.stop();releaseCover();current=null;dialog.remove();store?.style.removeProperty('--d-height')
   const url=new URL(location.href)
   if(window.auHost){window.auHost.exit(dest,sku);return}
   if(direct){
     const target=new URL('index.html',url)
     if(dest)target.searchParams.set('dariStudio',dest)
     if(dest==='product'&&sku)target.searchParams.set('pilih',sku)
     location.replace(target.href)
     return
   }
   if(url.searchParams.get('studio')==='3d'){
     for(const key of ['studio','produk','ruang','urai','foto'])url.searchParams.delete(key)
     history.replaceState(history.state,'',url)
   }
   const back=trigger?.getClientRects().length?trigger:document.querySelector('#siteHeader .wordmark')
   if(!dest)back?.focus({preventScroll:true})
   if(dest==='cart')openCart()
   if(dest==='product')window.aurenOpenProduct(sku)
   if(dest==='2d')window.aurenAccountStudio(back)
  },{once:true})
  dialog.querySelector('#exitLoading30').onclick=()=>finish()
  const store=document.querySelector('#productPage:not([hidden]),#accountPage:not([hidden])')||document.getElementById('storefront')
  store?.style.setProperty('--d-height',store.offsetHeight+'px')
  if(!direct&&!options.sku&&!options.items&&!options.theme&&!options.reduced)window.pratinjau500?.();
  window.orbit500?.mount(dialog)
  dialog.showModal()
  const enter=()=>load().then(async()=>{
    if(window.orbit500)await Promise.race([window.orbit500.ready,new Promise(r=>setTimeout(r,1350))]);
    if(!dialog.open)return;
    if(window.aurenBeforeHandoff)await window.aurenBeforeHandoff();
    if(!dialog.open)return;
    performance.mark('auren-editor-launch1000');

    if(dialog.open){releaseCover();return new Promise(r=>{
        requestAnimationFrame(r);
        if(direct&&window.orbit500?.metrics?.().ready&&!document.hidden)setTimeout(r,24)
      }).then(()=>{if(dialog.open)window.auren30.open(dialog,options,finish)})}
  }).catch(err=>{
    window.orbit500?.stop();console.error('Studio 3D',err)
    if(!dialog.open)return
    dialog.innerHTML='<div class="d-loading"><h2>Studio 3D belum dapat dimuat</h2><p>Coba muat ulang atau gunakan Studio 2D.</p><button id="studioAlternative">Buka Studio 2D</button> <button id="studioDismiss">Kembali</button></div>'
    dialog.querySelector('#studioAlternative').onclick=()=>finish('2d')
    dialog.querySelector('#studioDismiss').onclick=()=>finish()
  })
  if(direct&&options.photo&&options.sku){
   const start=document.createElement('script')
   start.src=auFile('au-photo.js')
   start.onload=()=>{if(dialog.open)window.aurenStartPhoto(dialog,options,enter)}
   start.onerror=()=>{if(dialog.open)enter()}
   document.head.append(start)
  }else enter()
 }
 window.aurenBuild=launch
 document.addEventListener("click",e=>{
  const b=e.target.closest('[data-desk30]')
  if(!b)return
  e.preventDefault()
  const sku=b.dataset.desk30
  launch(b,sku?{sku}:b.dataset.theme?{theme:b.dataset.theme}:undefined)
 })
 const params=new URLSearchParams(location.search)
 const releaseCover=()=>document.documentElement.removeAttribute('data-studio-entry')
 if(!direct&&params.has('dariStudio')){
  document.addEventListener('DOMContentLoaded',()=>{
   const url=new URL(location.href),dest=params.get('dariStudio'),sku=params.get('pilih')
   url.searchParams.delete('dariStudio');url.searchParams.delete('pilih')
   history.replaceState(history.state,'',url)
   requestAnimationFrame(()=>{
    if(dest==='cart')openCart()
    if(dest==='product'&&sku&&get(sku)?.active!==false&&get(sku))window.aurenOpenProduct(sku)
    if(dest==='2d')window.aurenAccountStudio(document.querySelector('#siteHeader .wordmark'))
   })
  },{once:true})
 }
 if(!direct&&params.get('studio')!=='3d')return
 // Direct links do not need the storefront painted while the studio is open.
 document.documentElement.setAttribute('data-studio-entry','')
 const start300=()=>{
  if(document.querySelector('dialog[open]')||typeof get!=='function'){
   releaseCover()
   if(direct)document.body.insertAdjacentHTML('beforeend','<p>Studio belum termuat. <a href="index.html">Buka AUREN</a></p>')
   return
  }
  const sku=params.get('produk')
  launch(null,{ids:window.auHost?.opts?.ids,reduced:params.get('ringan')==='1',sku:sku&&get(sku)?.active!==false&&get(sku)?sku:'',theme:params.get('ruang'),photo:Math.max(0,parseInt(params.get('foto'),10)||0),exploded:params.get('urai')==='1'})
 };
 const enter1008=()=>{if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start300,{once:true});else start300()};
 if(direct&&window.resources1008)window.resources1008.then(enter1008,()=>{});else enter1008()
})()
;
// Offer the last simulation explicitly. Never bind tint preferences to sellable inventory.
(()=>{
 function badge(){
  const page=document.querySelector("#productPage")
  if(!page)return
  const entry=page.querySelector(".model30[data-desk30]")
  if(!entry)return
  const sku=entry.dataset.desk30
  let value
  try{value=JSON.parse(localStorage.getItem("auren.33."+encodeURIComponent(aurenProfileId())+".color."+sku))}catch{}
  const old=page.querySelector(".saved33")
  if(old?.dataset.desk30===sku&&old?.dataset.tint===value?.color)return
  old?.remove()
  if(!/^#[0-9a-f]{6}$/i.test(value?.color))return
  const extra=document.createElement("button")
  extra.className="model30 saved33";extra.type="button";extra.dataset.desk30=sku;extra.dataset.tint=value.color
  extra.textContent="Buka warna pratinjau tersimpan";extra.style.setProperty("--saved",value.color);entry.after(extra)
 }
 document.addEventListener("DOMContentLoaded",()=>{
 const page=document.querySelector("#productPage")
 if(page){new MutationObserver(badge).observe(page,{childList:true,subtree:true});badge()}
 })
 document.addEventListener("close",badge,true)
})()

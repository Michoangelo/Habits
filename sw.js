const CACHE="habits-v1.8-draft";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.add(new Request(self.registration.scope,{cache:"reload"}))).catch(()=>{}))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("habits-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 const r=e.request;
 if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 e.respondWith((async()=>{
  const c=await caches.open(CACHE);
  try{
   const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),3000);
   const res=await fetch(r,{signal:ctl.signal});clearTimeout(t);
   if(res&&res.ok)c.put(r,res.clone());
   return res;
  }catch(err){
   return (await c.match(r,{ignoreSearch:true}))||(r.mode==="navigate"?await c.match(self.registration.scope):undefined)||Response.error();
  }
 })());
});
//（注：内容由AI生成）

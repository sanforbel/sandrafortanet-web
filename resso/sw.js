/* Ressò: funcionament sense connexió. L'app es guarda en la primera visita; la veu gravada de cada text
   es guarda la primera vegada que s'obri eixe text (no es descarreguen totes de colp). */
const C='resso-v12',A='resso-audio-v1';
const SHELL=['./','index.html','icon.svg','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!==A).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
/* Veu gravada: es guarda el fitxer sencer i es respon també a les peticions per trossos (Range) que fan els reproductors. */
async function voice(req){
  const url=req.url.split('#')[0].split('?')[0];
  try{
    const c=await caches.open(A);let full=await c.match(url);
    if(!full){
      const net=await fetch(url);
      if(net.status!==200)return fetch(req);
      await c.put(url,net.clone());full=net;
    }
    const range=req.headers.get('range');if(!range)return full;
    const buf=await full.arrayBuffer(),size=buf.byteLength,m=/bytes=(\d*)-(\d*)/.exec(range);
    if(!m||(m[1]===''&&m[2]===''))return new Response(buf,{status:200,headers:{'Content-Type':'audio/mpeg','Content-Length':String(size),'Accept-Ranges':'bytes'}});
    let a,b;
    if(m[1]===''){a=Math.max(0,size-Number(m[2]));b=size-1;}else{a=Number(m[1]);b=m[2]===''?size-1:Math.min(Number(m[2]),size-1);}
    if(a>=size||a>b)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
    return new Response(buf.slice(a,b+1),{status:206,headers:{'Content-Type':'audio/mpeg','Content-Range':'bytes '+a+'-'+b+'/'+size,'Content-Length':String(b-a+1),'Accept-Ranges':'bytes'}});
  }catch(err){return fetch(req);}
}
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);const same=u.origin===location.origin;
  if(same&&/\/audio\/[^/]+\.mp3$/.test(u.pathname)){e.respondWith(voice(r));return;}
  if(r.headers.get('range')||r.destination==='audio')return;
  const font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(!same&&!font)return;
  if(same&&(r.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('/'))){
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res;}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return;
  }
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));}return res;})));
});

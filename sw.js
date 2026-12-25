self.addEventListener("fetch",e=>{
  e.respondWith(caches.open("drop").then(async c=>{
    const old=await c.match(e.request,{ignoreVary:true});
    if(old&&e.request.destination=="image")return old;
    try{
      const res=await fetch(e.request);
      c.put(e.request,res.clone());
      return res;
    }catch(err){
      return old;
    }
  }));
});

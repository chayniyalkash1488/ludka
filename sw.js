self.addEventListener("fetch",e=>{
  e.respondWith(caches.open("drop").then(async c=>{
    try{
      const res=await fetch(e.request);
      c.put(e.request,res.clone());
      return res;
    }catch(err){
      return c.match(e.request);
    }
  }));
});

(()=> {
  const resources={"jdm-load-jacques-watch-1":{"url":"assets/images/jacques-watch-1.jpg","outgoing":"jdm-jacques-watch-1-source","mime":"image/jpeg"},"jdm-load-jacques-watch-2":{"url":"assets/images/jacques-watch-2.jpg","outgoing":"jdm-jacques-watch-2-source","mime":"image/jpeg"},"jdm-load-jacques-watch-3":{"url":"assets/images/jacques-watch-3.jpg","outgoing":"jdm-jacques-watch-3-source","mime":"image/jpeg"},"jdm-load-jacques-watch-4":{"url":"assets/images/jacques-watch-4.jpg","outgoing":"jdm-jacques-watch-4-source","mime":"image/jpeg"},"jdm-load-aigner-watch-lifestyle":{"url":"assets/images/aigner-watch-lifestyle.jpg","outgoing":"jdm-aigner-watch-lifestyle-source","mime":"image/jpeg"},"jdm-load-aigner-watch-product":{"url":"assets/images/aigner-watch-product.jpg","outgoing":"jdm-aigner-watch-product-source","mime":"image/jpeg"},"jdm-load-aigner-jewellery":{"url":"assets/images/aigner-jewellery.jpg","outgoing":"jdm-aigner-jewellery-source","mime":"image/jpeg"},"jdm-load-aigner-accessories":{"url":"assets/images/aigner-accessories.jpg","outgoing":"jdm-aigner-accessories-source","mime":"image/jpeg"},"jdm-load-aigner-accessories-2":{"url":"assets/images/aigner-accessories-2.jpg","outgoing":"jdm-aigner-accessories-2-source","mime":"image/jpeg"},"jdm-load-aigner-jewellery-2":{"url":"assets/images/aigner-jewellery-2.jpg","outgoing":"jdm-aigner-jewellery-2-source","mime":"image/jpeg"},"jdm-load-aigner-jewellery-3":{"url":"assets/images/aigner-jewellery-3.jpg","outgoing":"jdm-aigner-jewellery-3-source","mime":"image/jpeg"},"jdm-load-aigner-jewellery-4":{"url":"assets/images/aigner-jewellery-4.jpg","outgoing":"jdm-aigner-jewellery-4-source","mime":"image/jpeg"},"jdm-load-aigner-watch-isernia":{"url":"assets/images/aigner-watch-isernia.jpg","outgoing":"jdm-aigner-watch-isernia-source","mime":"image/jpeg"},"jdm-load-aigner-eyewear-2":{"url":"assets/images/aigner-eyewear-2.jpg","outgoing":"jdm-aigner-eyewear-2-source","mime":"image/jpeg"},"jdm-load-aigner-eyewear-3":{"url":"assets/images/aigner-eyewear-3.jpg","outgoing":"jdm-aigner-eyewear-3-source","mime":"image/jpeg"},"jdm-load-aigner-eyewear-4":{"url":"assets/images/aigner-eyewear-4.jpg","outgoing":"jdm-aigner-eyewear-4-source","mime":"image/jpeg"},"jdm-load-aigner-eyewear":{"url":"assets/images/aigner-eyewear.jpg","outgoing":"jdm-aigner-eyewear-source","mime":"image/jpeg"},"jdm-load-watch-1":{"url":"assets/images/jdm-watch-1.jpg","outgoing":"jdm-watch-1-source","mime":"image/jpeg"},"jdm-load-watch-2":{"url":"assets/images/jdm-watch-2.jpg","outgoing":"jdm-watch-2-source","mime":"image/jpeg"},"jdm-load-watch-3":{"url":"assets/images/jdm-watch-3.jpg","outgoing":"jdm-watch-3-source","mime":"image/jpeg"},"jdm-load-swiss-production":{"url":"assets/images/swiss-production-photo.jpg","outgoing":"jdm-swiss-production-source","mime":"image/jpeg"},"jdm-load-far-east":{"url":"assets/images/far-east-photo.jpg","outgoing":"jdm-far-east-source","mime":"image/jpeg"},"jdm-load-movement":{"url":"assets/images/movement-photo.jpg","outgoing":"jdm-movement-source","mime":"image/jpeg"},"jdm-load-watchmaker":{"url":"assets/videos/watchmaker.mp4","outgoing":"jdm-watchmaker-source","mime":"video/mp4"},"jdm-load-roamer":{"url":"assets/videos/roamer.mp4","outgoing":"jdm-roamer-source","mime":"video/mp4"},"jdm-load-expertise":{"url":"assets/images/roamer-components.jpg","outgoing":"jdm-expertise-source","mime":"image/jpeg"},"jdm-load-building":{"url":"assets/images/building-photo.jpg","outgoing":"jdm-building-source","mime":"image/jpeg"},"jdm-load-jacques-hero":{"url":"assets/images/jacques-header-photo.jpg","outgoing":"jdm-jacques-hero-source","mime":"image/jpeg"},"jdm-load-craft":{"url":"assets/videos/craft.mp4","outgoing":"jdm-craft-source","mime":"video/mp4"},"jdm-load-aigner-hero":{"url":"assets/videos/aigner-header.mp4","outgoing":"jdm-aigner-hero-source","mime":"video/mp4"}};
  const targets={"jdm-building-source":{"key":"buildingPhoto","selectors":["[data-building]"]},"jdm-movement-source":{"key":"movementPhoto","selectors":["#movement-banner-image"]},"jdm-swiss-production-source":{"key":"swissProductionPhoto","selectors":["#swiss-production-photo"]},"jdm-far-east-source":{"key":"farEastPhoto","selectors":["#far-east-photo"]}};
  const pending=new Map();
  function applySet(selector,key){
    const choices=window.JDM_RESPONSIVE_IMAGES?.[key];
    if(!choices||choices.length<2)return;
    document.querySelectorAll(selector).forEach(img=>{
      img.srcset=choices.map(item=>item.url+' '+item.width+'w').join(', ');
      img.sizes=img.closest('.hero')?'100vw':'(max-width: 720px) 100vw, (max-width: 1200px) 50vw, 50vw';
    });
  }
  addEventListener('message',async event=>{
    if(event.source!==window)return;
    const resource=resources[event.data?.type];
    if(!resource)return;
    if(pending.has(event.data.type))return;
    const task=(async()=>{
      const response=await fetch(resource.url);
      if(!response.ok)throw new Error('Could not load '+resource.url+': '+response.status);
      const blob=await response.blob();
      window.dispatchEvent(new MessageEvent('message',{data:{type:resource.outgoing,blob},source:window}));
      const target=targets[resource.outgoing];
      if(target)target.selectors.forEach(selector=>applySet(selector,target.key));
    })().catch(error=>console.error('[JDM assets]',error)).finally(()=>pending.delete(event.data.type));
    pending.set(event.data.type,task);
  });
})();

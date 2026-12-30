const assets={"walthamCraft":"assets/images/waltham-craft.jpg", "aignerProduct":"assets/images/aigner-product.jpg", "aignerPortrait":"assets/images/aigner-portrait.png", "jacques":"assets/images/jacques.jpg", "jacquesPortrait":"assets/images/jacques-portrait.webp", "waltham":"assets/images/waltham.webp", "gstar":"assets/images/gstar.jpg", "gstarPortrait":"assets/images/gstar-portrait.png", "heroMacro":"assets/images/hero-macro.avif", "roamerProduct":"assets/images/roamer-product.avif", "roamerLifestyle":"assets/images/roamer-lifestyle.avif", "roamerGold":"assets/images/roamer-gold.avif", "roamerHands":"assets/images/roamer-hands.jpg", "roamerComponents":"assets/images/roamer-components.jpg", "roamerEleganzaDetail":"assets/images/roamer-eleganza-detail.avif", "roamerEleganzaPortrait":"assets/images/roamer-eleganza-portrait.avif", "roamerSearockGold":"assets/images/roamer-searock-gold.avif", "gstarJewellery":"assets/images/gstar-jewellery.png", "gstarHero":"assets/images/gstar-hero.jpg", "craftPoster":"assets/images/craft-poster.jpg", "aignerHeroPoster":"assets/images/aigner-hero-poster.jpg"};const logoData="assets/images/jdm-swiss-group-logo.png";
(()=>{
  const $=s=>document.querySelector(s);
  const $$=s=>Array.from(document.querySelectorAll(s));
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const brands=[
    {name:'AIGNER',kicker:"German tradition. Italian sophistication.",tag:"Brand values",description:"Since 1965, AIGNER has blended German tradition with Italian sophistication, celebrating inclusivity and approachable elegance. The iconic horseshoe, symbolizing luck and quality, has become AIGNER’s globally recognized mark of luxury and timeless elegance.",story:"Swiss Made. Recognizable and unique design, defined by the iconic horseshoe. Affordable luxury.",images:['aignerWatchLifestyle','aignerWatchProduct','aignerJewellery','aignerAccessories','aignerEyewear','aignerAccessories2','aignerJewellery2','aignerWatchIsernia','aignerEyewear2','aignerEyewear3','aignerEyewear4','aignerJewellery3','aignerJewellery4'],alts:['AIGNER watch worn with white drapery against a deep green backdrop','AIGNER Liguria two-tone watch on a sculptural golden display','AIGNER gold medallion necklace and bracelet on ivory stone and fabric','AIGNER Alto burgundy leather and silver pen','AIGNER tortoiseshell sunglasses on warm natural stone','AIGNER Epido dark metal pen on a brushed steel surface','AIGNER leather bracelets in green, pink and black with horseshoe clasps','AIGNER Isernia two-tone watch on a sculptural burgundy backdrop','AIGNER tortoiseshell sunglasses worn against a warm wood backdrop','AIGNER blue patterned shield sunglasses on marble','AIGNER aviator sunglasses worn against warm stone architecture','AIGNER gold oval-logo necklace, earrings and bracelet on brushed gold','AIGNER cream, orange and black leather bracelets with double-logo clasps'],positions:['50% 52%','48% 50%','50% 57%','50% 50%','50% 50%','50% 56%','50% 58%','50% 58%','50% 42%','50% 50%','50% 42%','50% 50%','50% 50%'],caption:'AIGNER · WATCHES & ACCESSORIES',categories:['WATCHES', 'JEWELLERY', 'ACCESSORIES', 'EYEWEAR']},
    {name:'G-STAR',kicker:"Industrial edge. Premium quality. Bold design.",tag:"Brand values",description:"Industrial edge. Premium quality. Bold design. Watches & jewelry for those who don’t follow trends, they set them. Designed & managed in Switzerland.",story:"Strong denim heritage. Innovative, bold, urban. Strong international brand awareness.",images:['gstar','gstarPortrait','gstarJewellery'],alts:['Close-up of a G-STAR CUBE watch with blue hands and indices','G-STAR campaign showing a man in denim wearing a CUBE watch','G-STAR steel bracelet and pendant necklace on sculptural concrete'],viewLabels:['THE WATCH','THE WORLD','JEWELLERY'],positions:['50% 50%','57% 45%','50% 50%'],caption:'G-STAR · WATCHES & JEWELLERY',categories:['WATCHES', 'JEWELLERY']},
    {name:'ROAMER',kicker:"Swiss watchmaking heritage since 1888",tag:"Brand values",description:"Founded in 1888, ROAMER of Switzerland stands as a symbol of precision, elegance and durability. Its timepieces unite tradition and visionary spirit, showcasing Swiss innovation & craftsmanship, timeless design, and reliable quality at exceptional value.",story:"Swiss watchmaking heritage since 1888. Exquisite automatic collections. Affordable Swiss luxury.",images:['roamerProduct','roamerEleganzaPortrait'],alts:['ROAMER Searock Automatic with a blue dial and steel bracelet','ROAMER Eleganza lifestyle campaign with a two-tone watch'],caption:'ROAMER · OF SWITZERLAND',categories:['WATCHES']},
    {name:'JACQUES DU MANOIR',kicker:"Swiss precision. Modern design.",tag:"Brand values",description:"JACQUES DU MANOIR blends Swiss precision with modern design. Offering trendy, elegant, and timeless watches, it’s crafted for today's fashionable woman.",story:"Swiss Made. Heritage with a young fashion attitude. Timeless elegance, quality and accessibility.",images:['jacquesWatch1','jacquesWatch2','jacquesWatch3','jacquesWatch4'],alts:['JACQUES DU MANOIR blue-dial watch worn with a black jacket against a teal backdrop','JACQUES DU MANOIR blue-dial steel watch on ivory satin','JACQUES DU MANOIR gold rectangular watch in a three-part campaign portrait','JACQUES DU MANOIR Noblesse gold watch with a woven bracelet on golden fabric'],positions:['50% 50%','50% 50%','50% 50%','50% 50%'],caption:'JACQUES DU MANOIR',categories:['WATCHES', 'JEWELLERY']},
    {name:'JDM SWISS MADE',kicker:"Sporty, masculine and accessible",tag:"Brand values",description:"JDM SWISS MADE focuses on sporty, masculine watches that combine Swiss quality, sapphire crystal, and unique design. It’s made for active people with a highly competitive core collection for the modern man.",story:"Swiss Made. Sporty, masculine and accessible. Accessible Swiss performance.",images:['jdmWatch1','jdmWatch2','jdmWatch3'],alts:['JDM Swiss Made black and silver chronograph worn on the wrist','JDM Swiss Made black-dial steel bracelet watch against an architectural backdrop','JDM Swiss Made Navigator watch with a silver dial and black leather strap'],positions:['50% 50%','50% 56%','50% 50%'],caption:'JDM · SWISS MADE',categories:['WATCHES']},
    {name:'WALTHAM',kicker:"American heritage since 1850",tag:"Brand values",description:"Founded in 1850 in the USA, the Waltham Watch Company reshaped the entire global watch industry with its innovations. It offers precise, durable tool watches, modernizing designs that birthed the genres of pilot watches and field watches. 30 ATM water-resistance, fine finishing, 42h power reserve, Swiss-made automatic calibres.",story:"Long American heritage. High-end and historical design features, including the bayonet crown.",images:['walthamCraft'],alts:['Hands carefully fitting a WALTHAM Field & Marine dial to its movement'],viewLabels:['THE CRAFT'],positions:['58% 45%'],caption:'WALTHAM',categories:['WATCHES']}
  ];
  const brandWebsites=['https://www.aignermunich.com','https://www.g-star.com','https://www.roamer.ch','https://www.jacquesdumanoir.ch','https://www.jdm-military.ch','https://www.waltham.ch'];
  const heroes=[
    {image:'heroMacro',alt:'Polished crown and blue dial of a ROAMER watch',kicker:'JDM Swiss Group',title:['SWISS ROOTS.','INDEPENDENT SPIRIT.'],link:'#group',cta:'Discover our group'},
    {image:'roamerHands',alt:'ROAMER watchmaker inspecting a mechanical movement',kicker:'The expertise behind every identity',title:['THE ART OF','EVERY DETAIL'],link:'#expertise',cta:'Explore our expertise'},
    {image:'roamerLifestyle',alt:'ROAMER Diana lifestyle campaign in warm natural tones',kicker:'Distinctive identities. Shared ambition.',title:['A WORLD OF','INDIVIDUALITY'],link:'#brands',cta:'Explore our brands'},
    {image:'gstarHero',alt:'G-STAR jewellery campaign featuring a man in denim wearing a silver bracelet and ring',kicker:'G-STAR · Watches & jewellery',title:['Bold by','design.'],link:'#brands',cta:'Discover G-STAR',brand:1,credit:'From the world of G-STAR',position:'47% 50%'},
    {image:'jacquesHero',alt:'JACQUES DU MANOIR summer campaign featuring a woman wearing a blue-dial watch against a deep teal background',kicker:'Jacques du Manoir · Swiss Made',title:['Your own','expression.'],link:'#brands',cta:'Discover Jacques du Manoir',brand:3,credit:'From the world of JACQUES DU MANOIR',position:'63% 40%'},
    {image:'aignerHeroPoster',alt:'AIGNER watch campaign film featuring a two-tone watch worn on the wrist',kicker:'AIGNER · A distinctive expression of elegance',title:['Elegance in','every gesture.'],link:'https://www.aignermunich.com',cta:'Discover AIGNER',brand:0,credit:'From the world of AIGNER',position:'50% 55%'}
  ];
  let heroIndex=0,brandIndex=0,categoryIndex=0,viewIndex=7,pendingHeroIndex=null;
  const categoryViews=[[[7,0,1],[2,6,11,12],[3,5],[4,8,9,10]],[[0,1],[2]],[[0,1]],[[0,1,2,3],[]],[[0,1,2]],[[0]]];
  const currentCategoryViews=()=>categoryViews[brandIndex][categoryIndex];
  const brandVideo=$('#brand-video');
  let brandVideoPaused=reduced.matches,brandVideoVisible=false,brandVideoRequested=false,brandVideoFailed=false,brandVideoUrl=null;
  brandVideo.muted=true;
  function requestBrandVideo(){if(brandVideoRequested)return;brandVideoRequested=true;parent.postMessage({type:'jdm-load-roamer'},'*');}
  function syncBrandVideo(){
    const active=brands[brandIndex].name==='ROAMER'&&viewIndex===0,ready=brandVideo.readyState>=2&&!brandVideoFailed;
    brandVideo.hidden=!active||!ready;
    $('#brand-image').setAttribute('aria-hidden',String(active&&ready));
    const button=$('#brand-video-playback');button.hidden=!active||!ready;button.dataset.paused=String(brandVideoPaused);
    const label=brandVideoPaused?'Play ROAMER film':'Pause ROAMER film';button.setAttribute('aria-label',label);button.title=label;
    if(active&&brandVideoVisible&&!brandVideoRequested)requestBrandVideo();
    if(active&&ready&&brandVideoVisible&&!brandVideoPaused&&!document.hidden){
      if(brandVideo.paused)brandVideo.play().catch(()=>{if(brands[brandIndex].name==='ROAMER'&&viewIndex===0&&brandVideoVisible&&!document.hidden){brandVideoPaused=true;syncBrandVideo();}});
    }else brandVideo.pause();
  }
  addEventListener('message',event=>{
    if(event.source!==parent||event.data?.type!=='jdm-roamer-source'||brandVideoUrl)return;
    const blob=event.data.blob;if(!(blob instanceof Blob)||blob.type!=='video/mp4'||blob.size>32*1024*1024)return;
    brandVideoUrl=URL.createObjectURL(blob);brandVideo.src=brandVideoUrl;brandVideo.load();
  });
  brandVideo.addEventListener('loadeddata',syncBrandVideo);brandVideo.addEventListener('canplay',syncBrandVideo);
  brandVideo.addEventListener('error',()=>{brandVideoFailed=true;syncBrandVideo();});
  $('#brand-video-playback').addEventListener('click',()=>{brandVideoPaused=!brandVideoPaused;syncBrandVideo();});
  document.addEventListener('visibilitychange',syncBrandVideo);
  reduced.addEventListener('change',()=>{brandVideoPaused=reduced.matches;syncBrandVideo();});
  const slideDuration=4000,hero=$('.hero'),heroVideo=$('#hero-video');
  let heroPaused=reduced.matches,heroVisible=true,slideElapsed=0,lastHeroTick=null,videoRequested=false,videoFailed=false,videoUrl=null;
  const aignerHeroVideo=$('#hero-aigner-video');
  let aignerHeroRequested=false,aignerHeroUrl=null,aignerHeroFailed=false;
  aignerHeroVideo.muted=true;
  function requestAignerHero(){if(aignerHeroRequested)return;aignerHeroRequested=true;parent.postMessage({type:'jdm-load-aigner-hero'},'*');}
  heroVideo.muted=true;
  function requestVideo(){if(videoRequested)return;videoRequested=true;parent.postMessage({type:'jdm-load-watchmaker'},'*');}
  function updatePlaybackControl(){
    const button=$('#hero-playback');
    button.dataset.paused=String(heroPaused);
    const label=heroPaused?'Play slideshow and video':'Pause slideshow and video';
    button.setAttribute('aria-label',label);button.title=label;
  }
  function syncHeroPlayback(){
    const videoSlide=heroIndex===1;
    heroVideo.hidden=!videoSlide||videoFailed||heroVideo.readyState<2;
    if(videoSlide&&!videoRequested&&!heroPaused)requestVideo();
    if(videoSlide&&!heroPaused&&heroVisible&&!document.hidden&&!videoFailed&&heroVideo.readyState>=2){
      if(heroVideo.paused)heroVideo.play().catch(()=>{if(heroIndex===1&&heroVisible&&!document.hidden){heroPaused=true;updatePlaybackControl();}});
    }else heroVideo.pause();
    const aignerActive=heroIndex===5;
    aignerHeroVideo.hidden=!aignerActive||aignerHeroFailed||aignerHeroVideo.readyState<2;
    if(aignerActive&&!aignerHeroRequested&&!heroPaused)requestAignerHero();
    if(aignerActive&&!heroPaused&&heroVisible&&!document.hidden&&!aignerHeroFailed&&aignerHeroVideo.readyState>=2){
      if(aignerHeroVideo.paused)aignerHeroVideo.play().catch(()=>{if(heroIndex===5&&heroVisible&&!document.hidden){heroPaused=true;updatePlaybackControl();}});
    }else aignerHeroVideo.pause();
  }
  addEventListener('message',event=>{
    if(event.source!==parent||event.data?.type!=='jdm-aigner-hero-source'||aignerHeroUrl)return;
    const blob=event.data.blob;if(!(blob instanceof Blob)||blob.type!=='video/mp4'||blob.size>32*1024*1024)return;
    aignerHeroUrl=URL.createObjectURL(blob);aignerHeroVideo.src=aignerHeroUrl;aignerHeroVideo.load();
  });
  aignerHeroVideo.addEventListener('loadedmetadata',()=>{aignerHeroVideo.currentTime=.5;});
  aignerHeroVideo.addEventListener('loadeddata',syncHeroPlayback);aignerHeroVideo.addEventListener('canplay',syncHeroPlayback);
  aignerHeroVideo.addEventListener('timeupdate',()=>{if(aignerHeroVideo.currentTime<.5)aignerHeroVideo.currentTime=.5;});
  aignerHeroVideo.addEventListener('error',()=>{aignerHeroFailed=true;syncHeroPlayback();});
  addEventListener('message',event=>{
    if(event.source!==parent||event.data?.type!=='jdm-watchmaker-source'||videoUrl)return;
    const blob=event.data.blob;if(!(blob instanceof Blob)||blob.type!=='video/mp4'||blob.size>32*1024*1024)return;
    videoUrl=URL.createObjectURL(blob);heroVideo.src=videoUrl;heroVideo.load();
  });
  heroVideo.addEventListener('loadeddata',syncHeroPlayback);
  heroVideo.addEventListener('canplay',syncHeroPlayback);
  heroVideo.addEventListener('error',()=>{videoFailed=true;heroVideo.hidden=true;});
  $('#hero-playback').addEventListener('click',()=>{heroPaused=!heroPaused;lastHeroTick=null;updatePlaybackControl();syncHeroPlayback();});
  document.addEventListener('visibilitychange',()=>{lastHeroTick=null;syncHeroPlayback();});
  reduced.addEventListener('change',()=>{heroPaused=reduced.matches;lastHeroTick=null;updatePlaybackControl();syncHeroPlayback();});
  function animate(el){if(!reduced.matches)el.animate([{opacity:.4},{opacity:1}],{duration:450,easing:'ease-out'});}
  function setImage(el,key,alt){
    const choices=window.JDM_RESPONSIVE_IMAGES?.[key];
    if(choices?.length>1){el.srcset=choices.map(item=>item.url+' '+item.width+'w').join(', ');el.sizes=el.closest('.hero')?'100vw':'(max-width: 720px) 100vw, (max-width: 1200px) 50vw, 50vw';}
    else el.removeAttribute('srcset');
    const source=assets[key]||(choices?.length?choices[choices.length-1].url:'');
    if(source)el.src=source;
    if(alt)el.alt=alt;
  }
  $$('[data-asset]').forEach(el=>setImage(el,el.dataset.asset));
  $$('[data-logo]').forEach(el=>el.src=logoData);
  function prepareHeroNeighbours(){
    for(const [id,offset] of [['hero-peek-prev',-1],['hero-peek-next',1]]){
      const item=heroes[(heroIndex+offset+heroes.length)%heroes.length],image=$('#'+id);
      image.src=assets[item.image]||assets[heroes[heroIndex].image];image.style.objectPosition=item.position||'';
    }
  }
  function showHero(index,manual=true){
    const next=(index+heroes.length)%heroes.length;
    if(!assets[heroes[next].image]){pendingHeroIndex=next;return;}
    heroIndex=next;pendingHeroIndex=null;
    slideElapsed=0;hero.style.setProperty('--hero-progress','0');hero.style.setProperty('--hero-zoom','1');
    const item=heroes[heroIndex];
    setImage($('#hero-image'),item.image,item.alt);
    $('#hero-image').style.objectPosition=item.position||'';
    $('#hero-kicker').textContent=item.kicker;
    const line=document.createElement('span');line.textContent=item.title[1];
    $('#hero-title').replaceChildren(document.createTextNode(item.title[0]),line);
    $('#hero-link').href=item.link;$('#hero-link').textContent=item.cta;const externalLink=/^https?:\/\//i.test(item.link);$('#hero-link').target=externalLink?'_blank':'';$('#hero-link').rel=externalLink?'noopener noreferrer':'';
    $('#hero-count').textContent=`${String(heroIndex+1).padStart(2,'0')} / ${String(heroes.length).padStart(2,'0')}`;
    $('#hero-credit').textContent=item.credit||'From the world of ROAMER';
    if(heroIndex>=3&&!reduced.matches)requestAignerHero();
    $$('[data-slide]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.slide===heroIndex)));
    if(manual)$('#hero-live').textContent=item.title.join(' ');
    prepareHeroNeighbours();animate($('#hero-image'));syncHeroPlayback();
  }
  $$('[data-slide]').forEach(el=>el.addEventListener('click',()=>showHero(+el.dataset.slide)));
  $('#hero-prev').addEventListener('click',()=>showHero(heroIndex-1));
  $('#hero-next').addEventListener('click',()=>showHero(heroIndex+1));
  $('#hero-link').addEventListener('click',()=>{const item=heroes[heroIndex];if(Number.isInteger(item.brand))showBrand(item.brand);});
  const heroTrack=$('#hero-media-track');
  let heroDrag=null,heroSettling=false,suppressHeroClickUntil=0;
  function finishHeroDrag(cancelled=false){
    if(!heroDrag)return;
    const drag=heroDrag;heroDrag=null;
    if(hero.hasPointerCapture(drag.id))hero.releasePointerCapture(drag.id);
    hero.classList.remove('is-dragging');
    const distance=drag.dx,threshold=Math.min(120,Math.max(45,hero.clientWidth*.12));
    const flick=Math.abs(distance)>28&&Math.abs(distance)/Math.max(1,performance.now()-drag.started)>.55;
    const advance=!cancelled&&drag.horizontal&&(Math.abs(distance)>=threshold||flick);
    if(!drag.horizontal){lastHeroTick=null;return;}
    suppressHeroClickUntil=performance.now()+350;heroSettling=true;
    const next=heroIndex+(distance<0?1:-1);
    heroTrack.style.transition=reduced.matches?'none':'transform 260ms cubic-bezier(.2,.7,.2,1)';
    hero.style.setProperty('--hero-drag',advance?(distance<0?-hero.clientWidth:hero.clientWidth)+'px':'0px');
    setTimeout(()=>{
      heroTrack.style.transition='none';
      if(advance)showHero(next);
      hero.style.setProperty('--hero-drag','0px');heroSettling=false;lastHeroTick=null;
    },reduced.matches?0:270);
  }
  hero.addEventListener('pointerdown',event=>{
    if(heroSettling||heroDrag||!event.isPrimary||(event.pointerType==='mouse'&&event.button!==0)||event.target.closest('button,a'))return;
    heroDrag={id:event.pointerId,x:event.clientX,y:event.clientY,dx:0,horizontal:false,started:performance.now()};
    lastHeroTick=null;heroTrack.style.transition='none';hero.setPointerCapture(event.pointerId);
  });
  hero.addEventListener('pointermove',event=>{
    if(!heroDrag||event.pointerId!==heroDrag.id)return;
    const dx=event.clientX-heroDrag.x,dy=event.clientY-heroDrag.y;
    if(!heroDrag.horizontal){
      if(Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)){finishHeroDrag(true);return;}
      if(Math.abs(dx)<8)return;
      heroDrag.horizontal=true;hero.classList.add('is-dragging');
    }
    heroDrag.dx=dx;
    hero.style.setProperty('--hero-drag',Math.max(-hero.clientWidth*.95,Math.min(hero.clientWidth*.95,dx))+'px');
  });
  hero.addEventListener('pointerup',()=>finishHeroDrag());
  hero.addEventListener('pointercancel',()=>finishHeroDrag(true));
  hero.addEventListener('lostpointercapture',()=>finishHeroDrag(true));
  hero.addEventListener('dragstart',event=>event.preventDefault());
  hero.addEventListener('click',event=>{if(performance.now()<suppressHeroClickUntil){event.preventDefault();event.stopPropagation();}},true);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)finishHeroDrag(true);});
  prepareHeroNeighbours();
  addEventListener('message',event=>{
    if(event.source!==parent||event.data?.type!=='jdm-jacques-hero-source'||assets.jacquesHero)return;
    const blob=event.data.blob;if(!(blob instanceof Blob)||blob.type!=='image/jpeg'||blob.size>16*1024*1024)return;
    assets.jacquesHero=URL.createObjectURL(blob);prepareHeroNeighbours();if(pendingHeroIndex===4)showHero(4);
  });
  parent.postMessage({type:'jdm-load-jacques-hero'},'*');
  const pageLoading=()=>document.documentElement.classList.contains('is-loading');
  function advanceHero(time){
    if(lastHeroTick!==null&&!pageLoading()&&!heroPaused&&!heroDrag&&!heroSettling&&heroVisible&&!document.hidden){
      slideElapsed+=time-lastHeroTick;
      if(slideElapsed>=slideDuration)showHero(heroIndex+1,false);
      hero.style.setProperty('--hero-progress',String(Math.min(slideElapsed/slideDuration,1)));
      hero.style.setProperty('--hero-zoom',String(1+.035*Math.min(slideElapsed/slideDuration,1)));
    }
    lastHeroTick=time;requestAnimationFrame(advanceHero);
  }
  updatePlaybackControl();requestAnimationFrame(advanceHero);
  if(!reduced.matches)requestVideo();
    let jdmPhotosRequested=false,aignerPhotosRequested=false,jacquesPhotosRequested=false;
  const galleryDuration=3000,galleryFadeDuration=850;
  let galleryPaused=reduced.matches,galleryNextSlideAt=performance.now()+galleryDuration;
  function requestJdmPhotos(){if(jdmPhotosRequested)return;jdmPhotosRequested=true;for(let i=1;i<=3;i++)parent.postMessage({type:`jdm-load-watch-${i}`},'*');}
  const aignerResources=[['watch-lifestyle','aignerWatchLifestyle'],['watch-product','aignerWatchProduct'],['jewellery','aignerJewellery'],['accessories','aignerAccessories'],['eyewear','aignerEyewear'],['eyewear-2','aignerEyewear2'],['eyewear-3','aignerEyewear3'],['eyewear-4','aignerEyewear4'],['accessories-2','aignerAccessories2'],['jewellery-2','aignerJewellery2'],['jewellery-3','aignerJewellery3'],['jewellery-4','aignerJewellery4'],['watch-isernia','aignerWatchIsernia']];
  function requestAignerPhotos(){if(aignerPhotosRequested)return;aignerPhotosRequested=true;aignerResources.forEach(([name])=>parent.postMessage({type:`jdm-load-aigner-${name}`},'*'));}
  function requestJacquesPhotos(){if(jacquesPhotosRequested)return;jacquesPhotosRequested=true;for(let i=1;i<=4;i++)parent.postMessage({type:`jdm-load-jacques-watch-${i}`},'*');}
  function receiveGalleryPhoto(type,key,mime='image/jpeg'){
    addEventListener('message',event=>{
      if(event.source!==parent||event.data?.type!==type||assets[key])return;
      const blob=event.data.blob;if(!(blob instanceof Blob)||blob.type!==mime||blob.size>16*1024*1024)return;
      assets[key]=URL.createObjectURL(blob);
      const preload=new Image();preload.src=assets[key];
      if(brands[brandIndex].images[viewIndex]===key)renderBrand(false,false);
    });
  }
  for(let i=1;i<=3;i++)receiveGalleryPhoto(`jdm-watch-${i}-source`,`jdmWatch${i}`);
  aignerResources.forEach(([name,key,mime])=>receiveGalleryPhoto(`jdm-aigner-${name}-source`,key,mime));
  for(let i=1;i<=4;i++)receiveGalleryPhoto(`jdm-jacques-watch-${i}-source`,`jacquesWatch${i}`);
  function syncGalleryControls(){
    const views=currentCategoryViews(),item=brands[brandIndex];
    $('#brand-photo-controls').hidden=views.length<2;
    const button=$('#brand-photo-playback'),label=`${galleryPaused?'Play':'Pause'} ${item.name} slideshow`;
    button.hidden=views.length<2;button.dataset.paused=String(galleryPaused);button.setAttribute('aria-label',label);button.title=label;
    $('#brand-photo-count').textContent=`${String(views.indexOf(viewIndex)+1).padStart(2,'0')} / ${String(views.length).padStart(2,'0')}`;
    $('#brand-photo-prev').setAttribute('aria-label',`Previous ${item.name} photograph`);
    $('#brand-photo-next').setAttribute('aria-label',`Next ${item.name} photograph`);
  }
  function stepBrandPhoto(direction,manual=true){
    const views=currentCategoryViews();
    if(views.length<2)return;
    viewIndex=views[(views.indexOf(viewIndex)+direction+views.length)%views.length];renderBrand(true,manual);
  }
  function renderCategoryNavigation(){
    const nav=$('#brand-category-nav');
    if(nav.dataset.brand===String(brandIndex))return;
    nav.dataset.brand=String(brandIndex);
    nav.replaceChildren(...brands[brandIndex].categories.map((category,index)=>{
      const button=document.createElement('button');button.type='button';button.textContent=category;button.dataset.category=String(index);
      button.setAttribute('aria-controls','brand-photo-frame');
      if(!categoryViews[brandIndex][index].length){button.disabled=true;button.title='Jewellery imagery to be added';}
      button.addEventListener('click',()=>{categoryIndex=index;viewIndex=currentCategoryViews()[0];renderBrand();});
      return button;
    }));
  }
  $('#brand-photo-prev').addEventListener('click',()=>stepBrandPhoto(-1));
  $('#brand-photo-next').addEventListener('click',()=>stepBrandPhoto(1));
  $('#brand-photo-playback').addEventListener('click',()=>{galleryPaused=!galleryPaused;galleryNextSlideAt=performance.now()+galleryDuration;syncGalleryControls();});
  reduced.addEventListener('change',()=>{galleryPaused=reduced.matches;galleryNextSlideAt=performance.now()+galleryDuration;syncGalleryControls();});
  setInterval(()=>{
    const now=performance.now(),frame=$('#brand-photo-frame'),views=currentCategoryViews();
    const focused=document.activeElement;
    const focusPauses=focused&&focused.matches(':focus-visible')&&$('#brand-panel').contains(focused)&&focused.id!=='brand-photo-playback';
    if(views.length<2||galleryPaused||!brandVideoVisible||document.hidden||frame.classList.contains('is-dragging')||focusPauses||frame.getAttribute('aria-busy')==='true'||!views.every(index=>assets[brands[brandIndex].images[index]])){galleryNextSlideAt=now+galleryDuration;return;}
    if(now>=galleryNextSlideAt)stepBrandPhoto(1,false);
  },100);
  let galleryRenderRevision=0,galleryOutgoing=null,galleryFade=null;
  function clearGalleryFade(){
    if(galleryFade)galleryFade.cancel();
    if(galleryOutgoing)galleryOutgoing.remove();
    galleryFade=null;galleryOutgoing=null;
  }
  function renderGalleryImage(item,withMotion){
    const revision=++galleryRenderRevision,photo=$('#brand-image'),frame=$('#brand-photo-frame');
    const source=assets[item.images[viewIndex]],alt=item.alts[viewIndex];
    const position=item.positions?.[viewIndex]||(viewIndex===1?'50% 34%':'50% 53%');
    frame.setAttribute('aria-busy','true');
    if(!source){clearGalleryFade();photo.hidden=true;return;}
    const commit=()=>{
      // A slower image must never replace a newer manual selection.
      if(revision!==galleryRenderRevision)return;
      const canFade=withMotion&&!reduced.matches&&!photo.hidden&&photo.complete&&photo.naturalWidth>0&&photo.src!==source;
      clearGalleryFade();
      if(canFade){
        galleryOutgoing=photo.cloneNode(false);
        galleryOutgoing.removeAttribute('id');galleryOutgoing.removeAttribute('data-asset');
        galleryOutgoing.alt='';galleryOutgoing.setAttribute('aria-hidden','true');
        galleryOutgoing.classList.add('gallery-outgoing');frame.appendChild(galleryOutgoing);
      }
      photo.src=source;photo.alt=alt;photo.style.objectPosition=position;photo.hidden=false;
      frame.setAttribute('aria-busy','false');galleryNextSlideAt=performance.now()+galleryDuration;
      if(galleryOutgoing){
        const outgoing=galleryOutgoing;
        galleryFade=outgoing.animate([{opacity:1},{opacity:0}],{duration:galleryFadeDuration,easing:'ease-in-out',fill:'forwards'});
        galleryFade.onfinish=()=>{outgoing.remove();if(galleryOutgoing===outgoing){galleryOutgoing=null;galleryFade=null;}};
      }
    };
    if(photo.src===source&&photo.complete&&photo.naturalWidth){commit();return;}
    const incoming=new Image();incoming.src=source;
    incoming.decode().then(commit).catch(()=>{
      if(revision===galleryRenderRevision){frame.setAttribute('aria-busy','false');galleryNextSlideAt=performance.now()+galleryDuration;}
    });
  }
  function renderBrand(withMotion=true,announce=true){
    const item=brands[brandIndex],frame=$('#brand-photo-frame');
    if(brandIndex===4)requestJdmPhotos();
    if(brandIndex===0)requestAignerPhotos();
    if(brandIndex===3)requestJacquesPhotos();
    renderGalleryImage(item,withMotion);
    frame.dataset.jdm=String(brandIndex===4);frame.dataset.brand=String(brandIndex);
    frame.dataset.singleImage=String(currentCategoryViews().length<2);
    frame.setAttribute('aria-label',`${item.name} ${item.categories[categoryIndex].toLowerCase()}. ${currentCategoryViews().length>1?'Drag left or right to change the image.':''}`);
    galleryNextSlideAt=performance.now()+galleryDuration;renderCategoryNavigation();syncGalleryControls();
    $$('[data-category]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.category===categoryIndex)));
    frame.classList.toggle('jewellery-photo',item.images[viewIndex]==='gstarJewellery');
    $('#brand-name').textContent=item.name;$('#brand-kicker').textContent=item.kicker;
    $('#brand-description').textContent=item.description;
    $('#brand-discover').href=brandWebsites[brandIndex];$('#brand-discover').textContent=`Discover ${item.name}`;
    $('#brand-panel').setAttribute('aria-labelledby',`brand-tab-${brandIndex}`);
    $$('[data-brand]').forEach(el=>{const active=+el.dataset.brand===brandIndex;el.setAttribute('aria-selected',String(active));el.tabIndex=active?0:-1;});
    syncBrandVideo();
    if(announce)$('#brand-live').textContent=`${item.name}. ${item.categories[categoryIndex]}. ${brands[brandIndex].name==='ROAMER'&&viewIndex===0?'ROAMER Odeon watch film':item.alts[viewIndex]}`;
  }
  function showBrand(index,world=false){brandIndex=(index+brands.length)%brands.length;categoryIndex=0;viewIndex=world&&currentCategoryViews().length>1?currentCategoryViews()[1]:currentCategoryViews()[0];renderBrand();}
  $$('[data-brand]').forEach(el=>{
    el.addEventListener('click',()=>showBrand(+el.dataset.brand));
    el.addEventListener('keydown',event=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
      event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?brands.length-1:brandIndex+(event.key==='ArrowRight'?1:-1);
      showBrand(next);$(`#brand-tab-${brandIndex}`).focus({preventScroll:true});
    });
  });
  $$('[data-brand-link]').forEach(el=>el.addEventListener('click',()=>showBrand(+el.dataset.brandLink,el.dataset.brandWorld==='true')));
  renderBrand(false);
  let expertiseIndex=0,expertisePhotoRequested=false;
  function requestExpertisePhoto(){if(expertisePhotoRequested)return;expertisePhotoRequested=true;parent.postMessage({type:'jdm-load-expertise'},'*');}
  function showExpertisePhoto(index){
    expertiseIndex=(index+2)%2;
    if(expertiseIndex===1&&!assets.expertiseComponents){requestExpertisePhoto();$('#expertise-photo-status').textContent='Loading the components photograph.';return;}
    const alt=expertiseIndex===0?'A ROAMER watchmaker inspecting a mechanical watch':'A ROAMER skeleton watch, bracelet and individual movement components arranged on a light surface';
    setImage($('#expertise-photo'),expertiseIndex===0?'roamerHands':'expertiseComponents',alt);
    $('#expertise-photo-frame').dataset.slide=String(expertiseIndex);
    $('#expertise-photo-count').textContent=`0${expertiseIndex+1} / 02`;
    $('#expertise-photo-status').textContent=alt;animate($('#expertise-photo'));schedule();
  }
  $('#expertise-photo-prev').addEventListener('click',()=>showExpertisePhoto(expertiseIndex-1));
  $('#expertise-photo-next').addEventListener('click',()=>showExpertisePhoto(expertiseIndex+1));
  requestExpertisePhoto();
  // The slideshow only runs while its section is on screen, and restarts its 3s wait on entry.
  let expertiseTimer=null;
  new IntersectionObserver(([entry])=>{
    clearInterval(expertiseTimer);expertiseTimer=null;
    if(entry.isIntersecting)expertiseTimer=setInterval(()=>{if(!document.hidden&&!reduced.matches&&!$('#expertise-photo-frame').classList.contains('is-dragging'))showExpertisePhoto(expertiseIndex+1);},3000);
  },{threshold:.25}).observe($('#expertise-photo-frame'));
  addEventListener('message',event=>{
    if(event.source!==parent||event.data?.type!=='jdm-expertise-source'||assets.expertiseComponents)return;
    const blob=event.data.blob;if(!(blob instanceof Blob)||blob.type!=='image/jpeg'||blob.size>16*1024*1024)return;
    assets.expertiseComponents=URL.createObjectURL(blob);if(expertiseIndex===1)showExpertisePhoto(1);
  });

  // Pointer gestures share the existing image selectors, retaining scroll and button access.
  function attachImageGallery(frame,step,canSlide=()=>true){
    let drag=null,suppressUntil=0;
    frame.classList.add('image-gallery');frame.tabIndex=0;
    frame.setAttribute('role','group');frame.setAttribute('aria-roledescription','carousel');
    frame.setAttribute('aria-label',frame.id==='brand-photo-frame'?'Brand photographs. Drag left or right to change the image.':'Expertise photographs. Drag left or right to change the image.');
    frame.querySelectorAll('img').forEach(image=>image.draggable=false);
    function finish(cancelled=false){
      if(!drag)return;
      const current=drag;drag=null;
      if(frame.hasPointerCapture(current.id))frame.releasePointerCapture(current.id);
      frame.classList.remove('is-dragging');frame.style.setProperty('--gallery-drag','0px');
      if(!current.horizontal)return;
      suppressUntil=performance.now()+350;
      const threshold=Math.min(100,Math.max(40,frame.clientWidth*.12));
      const flick=Math.abs(current.dx)>28&&Math.abs(current.dx)/Math.max(1,performance.now()-current.started)>.55;
      if(!cancelled&&canSlide()&&(Math.abs(current.dx)>=threshold||flick))step(current.dx<0?1:-1);
    }
    frame.addEventListener('pointerdown',event=>{
      if(drag||!canSlide()||!event.isPrimary||(event.pointerType==='mouse'&&event.button!==0)||event.target.closest('button,a'))return;
      drag={id:event.pointerId,x:event.clientX,y:event.clientY,dx:0,horizontal:false,started:performance.now()};
      frame.setPointerCapture(event.pointerId);
    });
    frame.addEventListener('pointermove',event=>{
      if(!drag||drag.id!==event.pointerId)return;
      const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
      if(!drag.horizontal){
        if(Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)){finish(true);return;}
        if(Math.abs(dx)<8)return;
        drag.horizontal=true;frame.classList.add('is-dragging');
      }
      drag.dx=dx;frame.style.setProperty('--gallery-drag',Math.max(-90,Math.min(90,dx*.3))+'px');
    });
    frame.addEventListener('pointerup',()=>finish());
    frame.addEventListener('pointercancel',()=>finish(true));
    frame.addEventListener('lostpointercapture',()=>finish(true));
    frame.addEventListener('dragstart',event=>event.preventDefault());
    frame.addEventListener('click',event=>{if(performance.now()<suppressUntil){event.preventDefault();event.stopPropagation();}},true);
    frame.addEventListener('keydown',event=>{if(event.target===frame&&canSlide()&&['ArrowLeft','ArrowRight'].includes(event.key)){event.preventDefault();step(event.key==='ArrowLeft'?-1:1);}});
    document.addEventListener('visibilitychange',()=>{if(document.hidden)finish(true);});
  }
  attachImageGallery($('#brand-photo-frame'),direction=>stepBrandPhoto(direction),()=>currentCategoryViews().length>1);
  attachImageGallery($('#expertise-photo-frame'),direction=>showExpertisePhoto(expertiseIndex+direction));

  const craftVideo=$('#craft-video');
  let craftPaused=reduced.matches,craftVisible=false,craftRequested=false,craftUrl=null,craftFailed=false;
  craftVideo.muted=true;
  function requestCraft(){if(craftRequested)return;craftRequested=true;parent.postMessage({type:'jdm-load-craft'},'*');}
  function syncCraft(){
    const ready=craftVideo.readyState>=2&&!craftFailed;
    craftVideo.hidden=!ready;$('#craft-poster').setAttribute('aria-hidden',String(ready));
    const button=$('#craft-video-playback');button.hidden=!ready;button.dataset.paused=String(craftPaused);
    button.setAttribute('aria-label',craftPaused?'Play production film':'Pause production film');button.title=button.getAttribute('aria-label');
    if(ready&&craftVisible&&!craftPaused&&!document.hidden){if(craftVideo.paused)craftVideo.play().catch(()=>{craftPaused=true;syncCraft();});}else craftVideo.pause();
  }
  addEventListener('message',event=>{
    if(event.source!==parent||event.data?.type!=='jdm-craft-source'||craftUrl)return;
    const blob=event.data.blob;if(!(blob instanceof Blob)||blob.type!=='video/mp4'||blob.size>32*1024*1024)return;
    craftUrl=URL.createObjectURL(blob);craftVideo.src=craftUrl;craftVideo.load();
  });
  craftVideo.addEventListener('loadeddata',syncCraft);craftVideo.addEventListener('canplay',syncCraft);
  craftVideo.addEventListener('error',()=>{craftFailed=true;syncCraft();});
  $('#craft-video-playback').addEventListener('click',()=>{craftPaused=!craftPaused;syncCraft();});
  reduced.addEventListener('change',()=>{craftPaused=reduced.matches;syncCraft();});
  document.addEventListener('visibilitychange',syncCraft);
  const movementBanner=$('#movement-banner'),movementImage=$('#movement-banner-image'),figuresSection=$('#figures');
  let movementRequested=false,movementUrl=null;
  function requestMovement(){if(movementRequested)return;movementRequested=true;parent.postMessage({type:'jdm-load-movement'},'*');}
  addEventListener('message',event=>{
    if(event.source!==parent||event.data?.type!=='jdm-movement-source'||movementUrl)return;
    const blob=event.data.blob;if(!(blob instanceof Blob)||blob.type!=='image/jpeg'||blob.size>16*1024*1024)return;
    movementUrl=URL.createObjectURL(blob);movementImage.src=movementUrl;movementImage.hidden=false;
  });
  function matchMovementHeight(){
    const height=Math.ceil(figuresSection.getBoundingClientRect().height)+'px';
    if(movementBanner.style.height!==height)movementBanner.style.height=height;
  }
  new ResizeObserver(matchMovementHeight).observe(figuresSection);
  matchMovementHeight();
  let buildingRequested=false,buildingUrl=null;
  function requestBuilding(){if(buildingRequested)return;buildingRequested=true;parent.postMessage({type:'jdm-load-building'},'*');}
  addEventListener('message',event=>{
    if(event.source!==parent||event.data?.type!=='jdm-building-source'||buildingUrl)return;
    const blob=event.data.blob;if(!(blob instanceof Blob)||blob.type!=='image/jpeg'||blob.size>16*1024*1024)return;
    buildingUrl=URL.createObjectURL(blob);$$('[data-building]').forEach(photo=>{photo.src=buildingUrl;photo.hidden=false;});
  });
  requestBuilding();
  const farEastPhoto=$('#far-east-photo');
  const swissProductionPhoto=$('#swiss-production-photo');
  let swissProductionRequested=false,swissProductionUrl=null;
  function requestSwissProduction(){if(swissProductionRequested)return;swissProductionRequested=true;parent.postMessage({type:'jdm-load-swiss-production'},'*');}
  addEventListener('message',event=>{
    if(event.source!==parent||event.data?.type!=='jdm-swiss-production-source'||swissProductionUrl)return;
    const blob=event.data.blob;if(!(blob instanceof Blob)||blob.type!=='image/jpeg'||blob.size>16*1024*1024)return;
    swissProductionUrl=URL.createObjectURL(blob);swissProductionPhoto.src=swissProductionUrl;swissProductionPhoto.hidden=false;
  });
  let farEastRequested=false,farEastUrl=null;
  function requestFarEast(){if(farEastRequested)return;farEastRequested=true;parent.postMessage({type:'jdm-load-far-east'},'*');}
  addEventListener('message',event=>{
    if(event.source!==parent||event.data?.type!=='jdm-far-east-source'||farEastUrl)return;
    const blob=event.data.blob;if(!(blob instanceof Blob)||blob.type!=='image/jpeg'||blob.size>16*1024*1024)return;
    farEastUrl=URL.createObjectURL(blob);farEastPhoto.src=farEastUrl;farEastPhoto.hidden=false;
  });
  $$('[data-open]').forEach(el=>el.addEventListener('click',()=>{$(`#expertise-${el.dataset.open}`).open=true;}));
  $$('[data-contact]').forEach(el=>el.addEventListener('click',()=>{$('#contact-subject').value=el.dataset.contact==='service'?'BRANDS':'COMPANY';}));
  const contactForm=$('#contact-form');
  function composeContactEmail(){
    if(!contactForm.reportValidity())return;
    const name=$('#contact-name').value.trim(),email=$('#contact-email').value.trim(),phone=$('#contact-phone').value.trim(),subject=$('#contact-subject').value,message=$('#contact-message').value.trim();
    if(!name||!message){$('#contact-form-status').textContent='Please enter your name and message.';return;}
    const body=`Name: ${name}\nEmail: ${email}${phone?'\nPhone: '+phone:''}\nSubject: ${subject}\n\n${message}`;
    window.openai.openExternal({href:'mailto:info@jdm-swiss-group.com?subject='+encodeURIComponent('JDM Swiss Group — '+subject)+'&body='+encodeURIComponent(body)});
    $('#contact-form-status').textContent='Send the prepared message from your email app. You can also email info@jdm-swiss-group.com directly.';
  }
  $('#contact-compose').addEventListener('click',composeContactEmail);
  contactForm.addEventListener('submit',event=>event.preventDefault());
  contactForm.addEventListener('keydown',event=>{if(event.key==='Enter'&&event.target.tagName==='INPUT'&&!event.isComposing){event.preventDefault();composeContactEmail();}});
  let openMenu=null,openTrigger=null;
  const header=$('.site-header');
  function closeMenu(focus=false){
    if(openMenu)openMenu.hidden=true;
    if(openTrigger){openTrigger.setAttribute('aria-expanded','false');if(focus)openTrigger.focus({preventScroll:true});}
    openMenu=null;openTrigger=null;document.body.classList.remove('menu-open');$('#menu-shade').hidden=true;
  }
  function toggleMenu(trigger){
    const wasOpen=trigger===openTrigger;closeMenu();if(wasOpen)return;
    openTrigger=trigger;openMenu=$(`#${trigger.dataset.menu}`);openMenu.hidden=false;
    trigger.setAttribute('aria-expanded','true');document.body.classList.add('menu-open');$('#menu-shade').hidden=false;
    schedule();
  }
  $$('[data-menu]').forEach(el=>el.addEventListener('click',()=>toggleMenu(el)));
  $$('.menu-close').forEach(el=>el.addEventListener('click',()=>closeMenu(true)));
  $('#menu-shade').addEventListener('click',()=>closeMenu(true));
  $('#mobile-toggle').addEventListener('click',()=>{
    const open=!header.classList.contains('mobile-nav-open');header.classList.toggle('mobile-nav-open',open);
    $('#mobile-toggle').setAttribute('aria-expanded',String(open));if(!open)closeMenu();schedule();
  });
  $$('.site-header a[href^="#"]').forEach(el=>el.addEventListener('click',()=>{closeMenu();header.classList.remove('mobile-nav-open');$('#mobile-toggle').setAttribute('aria-expanded','false');}));
  document.addEventListener('keydown',event=>{if(event.key==='Escape'){if(openMenu){closeMenu(true);}else if(header.classList.contains('mobile-nav-open')){header.classList.remove('mobile-nav-open');$('#mobile-toggle').setAttribute('aria-expanded','false');$('#mobile-toggle').focus({preventScroll:true});}}});
  document.addEventListener('focusin',event=>{if(openMenu&&!header.contains(event.target))closeMenu();});
  matchMedia('(max-width:760px)').addEventListener('change',()=>{closeMenu();header.classList.remove('mobile-nav-open');$('#mobile-toggle').setAttribute('aria-expanded','false');});
  let viewport={top:0,height:innerHeight},scheduled=false;
  const standalone=parent===window;
  const scenes=$$('.scene');
  const companyReveals=$$('[data-company-reveal]'),companyCounts=$$('[data-count]');
  const countJobs=new Map();
  document.body.classList.add('company-motion');
  function countLabel(el,value,complete=false){
    const suffix=el.dataset.suffix||'';
    const number=el.dataset.decimal&&(!complete||!Number.isInteger(value))?value.toFixed(1):Math.round(value).toLocaleString('en-US');
    return number+suffix;
  }
  function startCount(el){
    if(el.dataset.countStarted)return;
    el.dataset.countStarted='true';
    const target=Number(el.dataset.count);
    if(reduced.matches){el.textContent=countLabel(el,target,true);return;}
    let start;
    const step=now=>{
      if(!start)start=now;
      const progress=Math.min(1,(now-start)/1700),eased=1-Math.pow(1-progress,3);
      el.textContent=countLabel(el,target*eased,progress===1);
      if(progress<1&&!reduced.matches)countJobs.set(el,requestAnimationFrame(step));
      else{el.textContent=countLabel(el,target,true);countJobs.delete(el);}
    };
    el.textContent=countLabel(el,0);countJobs.set(el,requestAnimationFrame(step));
  }
  function updateCompanyMotion(){
    if(pageLoading())return;
    for(const el of companyReveals){
      if(el.classList.contains('is-revealed'))continue;
      const rect=el.getBoundingClientRect(),top=viewport.top+rect.top;
      if(reduced.matches||(top<viewport.height*.85&&top+rect.height>0))el.classList.add('is-revealed');
    }
    for(const el of companyCounts){
      if(el.dataset.countStarted)continue;
      const rect=el.getBoundingClientRect(),top=viewport.top+rect.top;
      if(reduced.matches||(top<viewport.height*.85&&top+rect.height>0))startCount(el);
    }
  }
  const networkRegions={
    world:{name:'Worldwide',x:0,y:0,scale:1,title:'An international service network',copy:'Our after-sales network spans more than 67 countries. For help with your watch, start with the relevant brand or the retailer where it was purchased.'},
    americas:{name:'Americas',x:165,y:310,scale:1.25},
    europe:{name:'Europe',x:420,y:126,scale:2.5},
    africa:{name:'Africa & Middle East',x:505,y:310,scale:1.7},
    asia:{name:'Asia Pacific',x:760,y:318,scale:1.2}
  };
  function selectNetworkRegion(key){
    const region=networkRegions[key];if(!region)return;
    const plane=$('#network-map-plane');
    plane.style.transform=key==='world'?'translate(0px,0px) scale(1)':`translate(${500-region.x*region.scale}px,${275-region.y*region.scale}px) scale(${region.scale})`;
    $$('[data-network-region]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.networkRegion===key)));
    $('#network-map-label').textContent=region.name;
    $('#network-detail-title').textContent=region.title||'After-sales · '+region.name;
    $('#network-detail-copy').textContent=region.copy||`For service in ${region.name}, contact the relevant brand or the retailer where your watch was purchased. They can guide you to the right local point of contact.`;
  }
  $$('[data-network-region]').forEach(button=>button.addEventListener('click',()=>selectNetworkRegion(button.dataset.networkRegion)));
  const networkReset=$('#network-reset');if(networkReset)networkReset.addEventListener('click',()=>selectNetworkRegion('world'));
  reduced.addEventListener('change',()=>{if(reduced.matches){for(const [el,job] of countJobs){cancelAnimationFrame(job);el.textContent=countLabel(el,Number(el.dataset.count),true);}countJobs.clear();}updateCompanyMotion();});
  function paint(){
    scheduled=false;
    const headerOffset=innerWidth<=760?0:108;
    const pageTop=viewport.top-(standalone?scrollY:0);
    const pinned=-pageTop>headerOffset;
    const headerShift=pinned?Math.max(0,-pageTop):0;
    header.style.position=standalone&&pinned?'fixed':'';
    header.style.setProperty('--header-shift',(standalone?0:headerShift)+'px');
    header.style.setProperty('--visible-height',viewport.height+'px');
    header.classList.toggle('is-pinned',pinned);
    updateCompanyMotion();
    const heroRect=hero.getBoundingClientRect(),heroTop=viewport.top+heroRect.top;
    const visible=heroTop<viewport.height&&heroTop+heroRect.height>0;
    if(visible!==heroVisible){heroVisible=visible;lastHeroTick=null;syncHeroPlayback();}
    const brandRect=$('#brand-photo-frame').getBoundingClientRect(),brandTop=viewport.top+brandRect.top;
    const brandVisible=brandTop<viewport.height&&brandTop+brandRect.height>0;
    if(brandVisible!==brandVideoVisible){brandVideoVisible=brandVisible;syncBrandVideo();}
    if(brands[brandIndex].name==='ROAMER'&&brandTop<viewport.height+600)requestBrandVideo();
    if(brandTop<viewport.height+900)requestJdmPhotos();
    const expertiseTop=viewport.top+$('#expertise-photo-frame').getBoundingClientRect().top;
    if(expertiseTop<viewport.height+600)requestExpertisePhoto();
    const craftRect=$('#craft-film-frame').getBoundingClientRect(),craftTop=viewport.top+craftRect.top;
    const craftNowVisible=craftTop<viewport.height&&craftTop+craftRect.height>0;
    if(craftNowVisible!==craftVisible){craftVisible=craftNowVisible;syncCraft();}
    if(craftTop<viewport.height+700)requestCraft();
    if(viewport.top+movementBanner.getBoundingClientRect().top<viewport.height+900)requestMovement();
    if(viewport.top+farEastPhoto.parentElement.getBoundingClientRect().top<viewport.height+900)requestFarEast();
    if(viewport.top+swissProductionPhoto.parentElement.getBoundingClientRect().top<viewport.height+900)requestSwissProduction();
    if(viewport.top+$('#contact').getBoundingClientRect().top<viewport.height+900)requestBuilding();
    if($('#organisation')&&viewport.top+$('#organisation').getBoundingClientRect().top<viewport.height+1200)requestOrgLogos();
    const mobile=innerWidth<=600,compact=innerWidth<=1000;
    for(const scene of scenes){const layers=scene.querySelectorAll('.parallax-layer');if(!layers.length)continue;
      // Move contained media as a complete frame so every component stays visible.
      const fullFrame=scene.classList.contains('craft-image')||(scene.classList.contains('cap-photo')&&scene.dataset.slide==='1');
      const previousFrameShift=parseFloat(scene.style.getPropertyValue('--frame-shift'))||0;
      const rect=scene.getBoundingClientRect(),top=viewport.top+rect.top-previousFrameShift;
      scene.dataset.parallaxMode=fullFrame?'frame':'image';
      if(reduced.matches){scene.style.setProperty('--frame-shift','0px');layers.forEach(layer=>layer.style.setProperty('--shift','0px'));continue;}
      const pad=parseFloat(getComputedStyle(scene).getPropertyValue('--parallax-pad'))||144;
      const limit=fullFrame?(mobile?18:scene.classList.contains('craft-image')?34:48):Math.max(0,Math.min(pad-4,rect.height*.26));
      const speed=mobile?.24:compact?.28:.32;
      const y=Math.max(-limit,Math.min(limit,(viewport.height/2-top-rect.height/2)*speed));
      scene.style.setProperty('--frame-shift',fullFrame?y.toFixed(2)+'px':'0px');
      layers.forEach(layer=>layer.style.setProperty('--shift',fullFrame?'0px':y.toFixed(2)+'px'));
    }
  }
  // Smooth scrolling for every in-page link. #home is the header itself, which is pinned
  // while scrolling, so "Back to top" has to scroll to the start of the page instead.
  let scrollJob=null;
  function stopScroll(){if(scrollJob)cancelAnimationFrame(scrollJob);scrollJob=null;}
  function smoothScrollTo(target){
    stopScroll();
    const from=scrollY,margin=target?parseFloat(getComputedStyle(target).scrollMarginTop)||0:0;
    // Measured on every frame, so photos loading on the way cannot shift the destination.
    const destination=()=>target?Math.max(0,Math.min(document.documentElement.scrollHeight-innerHeight,scrollY+target.getBoundingClientRect().top-margin)):0;
    const jump=y=>scrollTo({top:y,behavior:'instant'});
    if(reduced.matches){jump(destination());return;}
    const duration=Math.min(1400,Math.max(500,350+Math.abs(destination()-from)*.18));
    let start=null;
    const step=now=>{
      if(start===null)start=now;
      const t=Math.min(1,(now-start)/duration),eased=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
      jump(from+(destination()-from)*eased);
      scrollJob=t<1?requestAnimationFrame(step):null;
    };
    scrollJob=requestAnimationFrame(step);
  }
  // Let visitors take over at any moment.
  for(const type of ['wheel','touchstart','pointerdown','keydown'])addEventListener(type,stopScroll,{passive:true});
  document.addEventListener('click',event=>{
    if(!standalone||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    const link=event.target.closest('a[href^="#"]');if(!link)return;
    const id=decodeURIComponent(link.hash.slice(1)),toTop=!id||id==='home',target=toTop?null:document.getElementById(id);
    if(!toTop&&!target)return;
    event.preventDefault();
    history.pushState(null,'',toTop?location.pathname+location.search:'#'+id);
    const focusTarget=target||$('#main');
    if(!focusTarget.hasAttribute('tabindex')){focusTarget.tabIndex=-1;focusTarget.style.outline='none';}
    focusTarget.focus({preventScroll:true});
    smoothScrollTo(target);
  });
  function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(paint);}}
  addEventListener('message',event=>{const data=event.data;if(event.source!==parent||data?.type!=='jdm-viewport'||!Number.isFinite(data.top)||!Number.isFinite(data.height)||data.height<=0||data.height>20000)return;viewport={top:data.top,height:data.height};schedule();});
  reduced.addEventListener('change',schedule);addEventListener('resize',()=>{if(standalone)viewport.height=innerHeight;schedule();},{passive:true});
  if(standalone)addEventListener('scroll',schedule,{passive:true});new ResizeObserver(schedule).observe(document.body);
  schedule();parent.postMessage({type:'jdm-viewport-ready'},'*');
})();
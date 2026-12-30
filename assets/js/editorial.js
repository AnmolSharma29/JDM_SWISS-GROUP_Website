
(function(){
 const root=document.getElementById('jdm-motion');
 const assets={"walthamCraft":"assets/images/editorial-waltham-craft.webp","aignerProduct":"assets/images/editorial-aigner-product.webp","aignerPortrait":"assets/images/editorial-aigner-portrait.webp","jacques":"assets/images/editorial-jacques.webp","jacquesPortrait":"assets/images/jacques-portrait.webp","jdmWatch":"assets/images/editorial-jdm-watch.webp","waltham":"assets/images/waltham.webp","gstar":"assets/images/editorial-gstar.webp","gstarPortrait":"assets/images/editorial-gstar-portrait.webp","heroMacro":"assets/images/hero-macro.avif","roamerProduct":"assets/images/roamer-product.avif","roamerLifestyle":"assets/images/roamer-lifestyle.avif","roamerGold":"assets/images/roamer-gold.avif","roamerHands":"assets/images/editorial-roamer-hands.avif","roamerComponents":"assets/images/editorial-roamer-components.avif","jdmAdventure":"assets/images/editorial-jdm-adventure.webp","roamerEleganzaDetail":"assets/images/roamer-eleganza-detail.avif","roamerEleganzaPortrait":"assets/images/roamer-eleganza-portrait.avif","roamerSearockGold":"assets/images/roamer-searock-gold.avif"};
 const $=s=>root.querySelector(s);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const state={hero:0,brand:1,view:0,step:0,photo:0};
 const edState={brand:1,view:0,step:0,photo:0,open:false};
 const motionSettings={motion:true,accent:'#9fc9df'};
 const heroes=[
  {image:'heroMacro',mobile:'heroMacro',title:['A shared','sense of time.'],alt:'Close-up of a blue ROAMER watch and its crown'},
  {image:'roamerGold',mobile:'roamerLifestyle',title:['Individual stories.','Shared ambition.'],alt:'Gold-tone ROAMER watch on softly folded fabric'},
  {image:'roamerHands',mobile:'roamerHands',title:['Precision brings','us together.'],alt:'ROAMER watchmaker carefully inspecting a movement'}
 ];
 const brands=[
  {name:'AIGNER',kicker:'A distinctive expression of elegance',tag:'Character in every curve.',description:'A recognisable design identity expressed through watches, jewellery and accessories.',story:'German heritage and Italian-inspired sophistication meet in an unmistakable visual language, defined by the iconic horseshoe.',images:['aignerProduct','aignerPortrait'],alts:['AIGNER watch on burgundy leather','AIGNER campaign portrait'],caption:'AIGNER · WATCHES & ACCESSORIES'},
  {name:'ROAMER',kicker:'Swiss watchmaking heritage',tag:'Made for your own journey.',description:'Swiss watchmaking heritage, enduring design and a spirit of discovery. ROAMER brings its individual perspective to every detail.',story:'Founded in 1888, ROAMER of Switzerland brings a long watchmaking tradition to contemporary collections. Its world is shaped by precision, material and individual expression.',images:['roamerProduct','roamerLifestyle'],alts:['ROAMER blue-dial watch on a dark surface','ROAMER lifestyle campaign with a gold-tone watch'],caption:'ROAMER · OF SWITZERLAND'},
  {name:'JACQUES DU MANOIR',kicker:'Contemporary Swiss elegance',tag:'Your own expression of time.',description:'Swiss Made watches that bring together modern style, considered detail and everyday elegance.',story:'A collection of distinct styles, created to accompany individual lives. JACQUES DU MANOIR combines a fashion-forward attitude with Swiss watchmaking quality.',images:['jacques','jacquesPortrait'],alts:['JACQUES DU MANOIR gold-tone watch','JACQUES DU MANOIR campaign portrait'],caption:'JACQUES DU MANOIR'},
  {name:'JDM SWISS MADE',kicker:'A spirit of adventure',tag:'Ready for your next chapter.',description:'Sporting character and Swiss Made watchmaking in watches with a confident, contemporary identity.',story:'Strong design, accessible Swiss watchmaking and a sporting attitude shape a collection made for active, individual lives.',images:['jdmWatch','jdmAdventure'],alts:['JDM sports watch with a green dial','JDM outdoor campaign'],caption:'JDM · SWISS MADE'},
  {name:'WALTHAM',kicker:'American heritage. Contemporary spirit.',tag:'History, moving forward.',description:'An enduring watchmaking story, reinterpreted through contemporary tool watches.',story:'With American roots dating to 1850, WALTHAM draws on a heritage of precision and innovation. Its contemporary watches bring historical design references together with Swiss Made automatic movements.',images:['waltham','walthamCraft'],alts:['WALTHAM watch being inspected','WALTHAM watch assembly'],caption:'WALTHAM'},
  {name:'G-STAR',kicker:'An industrial point of view',tag:'Unconventional by nature.',description:'Watches and jewellery that translate G-STAR’s bold identity into contemporary accessories.',story:'Industrial influences, denim heritage and an independent attitude inform the brand’s approach to design. A distinctive perspective, expressed in the details.',images:['gstar','gstarPortrait'],alts:['G-STAR blue-dial watch','G-STAR campaign portrait'],caption:'G-STAR · WATCHES & JEWELLERY'}
 ];
 const steps=[
  {category:'Development & design',title:'An identity, in every detail.',description:'We translate each brand’s character into considered watches and accessories, connecting creative vision with product expertise.',image:'roamerComponents',alt:'Watch components arranged in an exploded view'},
  {category:'Manufacturing & quality',title:'The care behind the craft.',description:'Watchmaking expertise, careful assembly and attention to quality bring each product to life.',image:'roamerHands',alt:'Gloved hands inspecting a ROAMER mechanical watch'},
  {category:'Brand management & distribution',title:'Individual stories. Wider horizons.',description:'We support each brand’s voice and international presence through communication, commercial expertise and distribution.',image:'roamerLifestyle',alt:'ROAMER lifestyle campaign photography'},
  {category:'Logistics & after-sales',title:'A relationship that continues.',description:'Delivery and after-sales support connect our products, partners and customers throughout the ownership journey.',image:'roamerHands',alt:'ROAMER watchmaker examining a movement'}
 ];
 function animate(el,direction=1){if(!reduced.matches&&motionSettings.motion&&el.animate)el.animate([{transform:`translateX(${18*direction}px) scale(1.035)`,opacity:.5},{transform:'translateX(0) scale(1)',opacity:1}],{duration:500,easing:'cubic-bezier(.2,.7,.2,1)'});}
 function image(el,key,alt){el.src=assets[key];el.alt=alt;el.dataset.photo=key;}
 function save(){if(window.openai?.setWidgetState)window.openai.setWidgetState({modelContent:{design:'JDM homepage concepts',selectedBrand:brands[state.brand].name,visualStory:state.hero,expertise:steps[state.step].category,editorialBrand:edState.open?brands[edState.brand].name:null},privateContent:{jdmMotion:{...state},jdmEditorial:{...edState}}}).catch(()=>{});}
 function renderHero(withMotion=false,direction=1){const h=heroes[state.hero];$('#hero-mobile').srcset=assets[h.mobile];image($('#hero-image'),h.image,h.alt);$('#hero-title').replaceChildren(document.createTextNode(h.title[0]),document.createElement('br'),document.createTextNode(h.title[1]));root.querySelectorAll('[data-hero]').forEach(b=>b.setAttribute('aria-selected',String(+b.dataset.hero===state.hero)));if(withMotion){animate($('.hero-image'),direction);animate($('#hero-title'),direction);$('#hero-announcement').textContent=h.title.join(' ');}}
 const roamerPhotos=[
  [{key:'roamerProduct',label:'Searock · Blue dial',alt:'ROAMER Searock Automatic with a blue dial and steel bracelet'},{key:'roamerSearockGold',label:'Searock · Two-tone',alt:'ROAMER Searock Automatic with a white dial and two-tone bracelet'},{key:'roamerGold',label:'Diana',alt:'ROAMER Diana rectangular watch on softly folded fabric'}],
  [{key:'roamerEleganzaPortrait',label:'Eleganza',alt:'ROAMER Eleganza campaign portrait with a two-tone watch'},{key:'roamerEleganzaDetail',label:'Eleganza · Wrist detail',alt:'Close-up of a two-tone ROAMER Eleganza worn on a wrist'},{key:'roamerLifestyle',label:'Diana',alt:'ROAMER Diana campaign with a rectangular two-tone watch'}]
 ];
 function addGallery(after,id,onChange){const box=document.createElement('div');box.id=id;box.className='photo-gallery';box.hidden=true;const label=document.createElement('span');label.setAttribute('aria-live','polite');box.append(label);for(const [symbol,dir,name] of [['←',-1,'Previous ROAMER image'],['→',1,'Next ROAMER image']]){const button=document.createElement('button');button.type='button';button.textContent=symbol;button.className='cursor-interaction';button.setAttribute('aria-label',name);button.addEventListener('click',()=>onChange(dir));box.append(button);}after.after(box);return box;}
 const motionGallery=addGallery($('.brand-views'),'motion-photo-gallery',dir=>{state.photo=(state.photo+dir+3)%3;renderBrand(true,dir);save();});
 function brandPhoto(local,gallery){const b=brands[local.brand];gallery.hidden=local.brand!==1;if(local.brand!==1)return{key:b.images[local.view],alt:b.alts[local.view]};const i=local.photo||0;const photo=roamerPhotos[local.view][i];gallery.querySelector('span').textContent=`${photo.label} · ${i+1} / 3`;return photo;}
 function renderBrand(withMotion=false,direction=1){const b=brands[state.brand],photo=brandPhoto(state,motionGallery);image($('#brand-image'),photo.key,photo.alt);$('#brand-name').textContent=b.name;$('#brand-kicker').textContent=b.kicker;$('#brand-tagline').textContent=b.tag;$('#brand-description').textContent=b.description;$('#brand-more').textContent=b.story;$('#brand-caption').textContent=b.caption;$('#brand-index').textContent=`${String(state.brand+1).padStart(2,'0')} / 06`;root.style.setProperty('--brand-progress',`${state.brand*100/6}%`);root.querySelectorAll('[data-brand]').forEach(button=>button.setAttribute('aria-selected',String(+button.dataset.brand===state.brand)));$('#brand-panel').setAttribute('aria-labelledby',`brand-tab-${state.brand}`);$('#view-product').setAttribute('aria-pressed',String(state.view===0));$('#view-world').setAttribute('aria-pressed',String(state.view===1));if(withMotion){animate($('#brand-image'),direction);animate($('.brand-story'),direction);$('#brand-announcement').textContent=`${b.name}. ${photo.alt}`;}}
 function renderStep(withMotion=false){const s=steps[state.step];image($('#expertise-image'),s.image,s.alt);$('#expertise-category').textContent=s.category;$('#expertise-title').textContent=s.title;$('#expertise-description').textContent=s.description;root.querySelectorAll('[data-step]').forEach(b=>b.setAttribute('aria-selected',String(+b.dataset.step===state.step)));$('#expertise-panel').setAttribute('aria-labelledby',`expertise-tab-${state.step}`);if(withMotion){animate($('#expertise-image'));animate($('.expertise-text'));$('#expertise-announcement').textContent=s.category;}}
 function setHero(i){const previous=state.hero;state.hero=(i+heroes.length)%heroes.length;renderHero(true,i>=previous?1:-1);save();}
 function setBrand(i){const previous=state.brand;state.brand=(i+brands.length)%brands.length;state.view=0;state.photo=0;$('#brand-more').hidden=true;$('#brand-more-button').setAttribute('aria-expanded','false');renderBrand(true,i>=previous?1:-1);save();}
 function setStep(i){state.step=(i+steps.length)%steps.length;renderStep(true);save();}
 function restore(saved){for(const [p,target,fields] of [[saved?.privateContent?.jdmMotion,state,[['hero',3],['brand',6],['view',2],['step',4],['photo',3]]],[saved?.privateContent?.jdmEditorial,edState,[['brand',6],['view',2],['step',4],['photo',3]]]]){if(!p)continue;for(const[k,max]of fields)if(Number.isInteger(p[k])&&p[k]>=0&&p[k]<max)target[k]=p[k];if(target===edState&&typeof p.open==='boolean')target.open=p.open;}}
 restore(window.openai?.widgetState);renderHero();renderBrand();renderStep();
 root.querySelectorAll('[data-hero]').forEach(b=>b.addEventListener('click',()=>setHero(+b.dataset.hero)));
 root.querySelectorAll('[data-brand]').forEach(b=>b.addEventListener('click',()=>setBrand(+b.dataset.brand)));
 root.querySelectorAll('[data-step]').forEach(b=>b.addEventListener('click',()=>setStep(+b.dataset.step)));
 $('#hero-prev').addEventListener('click',()=>setHero(state.hero-1));$('#hero-next').addEventListener('click',()=>setHero(state.hero+1));
 $('#brand-prev').addEventListener('click',()=>setBrand(state.brand-1));$('#brand-next').addEventListener('click',()=>setBrand(state.brand+1));
 $('#view-product').addEventListener('click',()=>{state.view=0;state.photo=0;renderBrand(true);save();});$('#view-world').addEventListener('click',()=>{state.view=1;state.photo=0;renderBrand(true);save();});
 $('#brand-more-button').addEventListener('click',()=>{const p=$('#brand-more');p.hidden=!p.hidden;$('#brand-more-button').setAttribute('aria-expanded',String(!p.hidden));});
 for(const[selector,key,set,length]of [['.hero-tabs','hero',setHero,3],['.brand-tabs','brand',setBrand,6],['.expertise-tabs','step',setStep,4]])$(selector).addEventListener('keydown',event=>{let i=state[key];if(event.key==='ArrowRight')i++;else if(event.key==='ArrowLeft')i--;else if(event.key==='Home')i=0;else if(event.key==='End')i=length-1;else return;event.preventDefault();set(i);$(selector).querySelector('[aria-selected=true]').focus();});
 function swipe(el,callback){let start=null;el.addEventListener('pointerdown',event=>{if(event.pointerType==='touch'&&!event.target.closest('button,a'))start={x:event.clientX,y:event.clientY};});el.addEventListener('pointerup',event=>{if(start){const dx=event.clientX-start.x,dy=event.clientY-start.y;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4)callback(dx<0?1:-1);start=null;}});el.addEventListener('pointercancel',()=>start=null);}
 swipe($('.hero'),dir=>setHero(state.hero+dir));swipe($('.brand-stage'),dir=>setBrand(state.brand+dir));
 $('.hero').addEventListener('pointermove',event=>{if(event.pointerType==='mouse'&&!reduced.matches&&motionSettings.motion){const r=$('.hero').getBoundingClientRect();root.style.setProperty('--mx',`${((event.clientX-r.left)/r.width-.5)*12}px`);root.style.setProperty('--my',`${((event.clientY-r.top)/r.height-.5)*8}px`);}});
 $('.hero').addEventListener('pointerleave',()=>{root.style.setProperty('--mx','0px');root.style.setProperty('--my','0px');});
 $('.mobile-menu').addEventListener('click',()=>{const open=!$('.top-nav').classList.contains('open');$('.top-nav').classList.toggle('open',open);$('.mobile-menu').setAttribute('aria-expanded',String(open));});
 root.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',event=>{const target=$(a.getAttribute('href'));if(!target)return;event.preventDefault();$('.top-nav').classList.remove('open');$('.mobile-menu').setAttribute('aria-expanded','false');target.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});}));
 window.addEventListener('openai:set_globals',event=>{if(event.detail?.globals?.widgetState){restore(event.detail.globals.widgetState);renderHero();renderBrand();renderStep();restoreEditorial();}});
 if(globalThis.Tweak){const tweak=new Tweak({container:root,onChange:()=>{root.style.setProperty('--accent',motionSettings.accent);if(!motionSettings.motion){root.style.setProperty('--mx','0px');root.style.setProperty('--my','0px');}}});tweak.addToggle(motionSettings,'motion',{label:'Subtle motion'});tweak.addColorPicker(motionSettings,'accent',{label:'Accent colour',reference:'--jdm-motion-accent'});}
 const ed=document.getElementById('jdm-editorial'), E=s=>ed.querySelector(s);
 ed.querySelectorAll('[data-ed-asset]').forEach(el=>el.src=assets[el.dataset.edAsset]);
 E('#ed-mobile-hero').srcset=assets.heroMacro;
 const editorialGallery=addGallery(E('.ed-detail-views'),'editorial-photo-gallery',dir=>{edState.photo=(edState.photo+dir+3)%3;renderEdBrand();save();});
 function renderEdBrand(){const b=brands[edState.brand],photo=brandPhoto(edState,editorialGallery);image(E('#ed-detail-image'),photo.key,photo.alt);E('#ed-detail-title').textContent=b.name;E('#ed-detail-kicker').textContent=b.kicker;E('#ed-detail-copy').textContent=b.story;E('#ed-product').setAttribute('aria-pressed',String(edState.view===0));E('#ed-world').setAttribute('aria-pressed',String(edState.view===1));animate(E('#ed-detail-image'));}
 ed.querySelectorAll('[data-ed-brand]').forEach(button=>button.addEventListener('click',()=>{edState.brand=+button.dataset.edBrand;edState.view=0;edState.photo=0;edState.open=true;ed.querySelectorAll('[data-ed-brand]').forEach(b=>b.setAttribute('aria-expanded',String(b===button)));E('#ed-brand-detail').hidden=false;renderEdBrand();equalise();save();E('#ed-brand-detail').scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'center'});}));
 E('#ed-close').addEventListener('click',()=>{edState.open=false;E('#ed-brand-detail').hidden=true;ed.querySelectorAll('[data-ed-brand]').forEach(b=>b.setAttribute('aria-expanded','false'));equalise();save();});
 E('#ed-product').addEventListener('click',()=>{edState.view=0;edState.photo=0;renderEdBrand();save();});E('#ed-world').addEventListener('click',()=>{edState.view=1;edState.photo=0;renderEdBrand();save();});
 function restoreEditorial(){E('#ed-brand-detail').hidden=!edState.open;ed.querySelectorAll('[data-ed-brand]').forEach(b=>b.setAttribute('aria-expanded',String(edState.open&&+b.dataset.edBrand===edState.brand)));if(edState.open)renderEdBrand();requestAnimationFrame(equalise);}
 ed.querySelectorAll('[data-ed-step]').forEach(button=>button.addEventListener('click',()=>{edState.step=+button.dataset.edStep;const s=steps[edState.step];ed.querySelectorAll('[data-ed-step]').forEach(b=>{const selected=b===button;b.setAttribute('aria-expanded',String(selected));b.querySelector('b').textContent=selected?'−':'+';});E('#ed-expertise-description').textContent=s.description;button.insertAdjacentElement('afterend',E('#ed-expertise-description'));image(E('#ed-expertise-image'),s.image,s.alt);animate(E('#ed-expertise-image'));equalise();}));
 ed.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',event=>{const target=E(a.getAttribute('href'));if(!target)return;event.preventDefault();target.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});}));
 if(globalThis.Tweak){const settings={accent:'#b9a474'};const tweak=new Tweak({container:ed,onChange:()=>ed.style.setProperty('--ed-accent',settings.accent)});tweak.addColorPicker(settings,'accent',{label:'Accent colour',reference:'--jdm-editorial-accent'});}
 const options=document.getElementById('jdm-momentum-options');
 restoreEditorial();
 function equalise(){const carousel=options.querySelector('.viz-carousel');if(!carousel.clientWidth)return;let height=0;for(const section of carousel.querySelectorAll(':scope > [data-variant]')){const original=section.getAttribute('style');if(section.hidden){section.style.setProperty('display','block','important');section.style.position='absolute';section.style.visibility='hidden';section.style.width=carousel.clientWidth+'px';section.style.left='0';section.style.top='0';}const page=section.firstElementChild;const footer=page.querySelector('footer');height=Math.max(height,footer.getBoundingClientRect().bottom-page.getBoundingClientRect().top);if(original===null)section.removeAttribute('style');else section.setAttribute('style',original);}options.style.setProperty('--jdm-stage-height',Math.ceil(height)+'px');}
 requestAnimationFrame(equalise);document.fonts?.ready.then(equalise);window.addEventListener('resize',equalise);
 options.querySelectorAll('img').forEach(img=>img.addEventListener('load',equalise));options.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',equalise));$('#brand-more-button').addEventListener('click',()=>requestAnimationFrame(equalise));
})();



(() => {
  if (window.FloatingUIDOM == null) {
    return;
  }
  const { autoUpdate, computePosition, flip, offset, shift, size } =
    window.FloatingUIDOM;
  const tooltipPlacements = new Set(["top", "right", "bottom", "left"]);
  const tooltipId = `codex-visualization-tooltip-${
    window.crypto?.randomUUID?.() ?? Date.now().toString(36)
  }`;
  const tooltipGap = 5;
  const hoverDelay = 700;
  const skipDelay = 300;
  let activeTrigger = null;
  let pendingTrigger = null;
  let tooltip = null;
  let openTimeout = null;
  let autoUpdateCleanup = null;
  let positionRequest = 0;
  let skipDelayUntil = 0;
  let lastPointerWasTouch = false;
  let pinnedByTouch = false;

  const getTrigger = (event) => {
    for (const target of event.composedPath()) {
      if (target?.nodeType === Node.ELEMENT_NODE) {
        const trigger = target.closest("[data-tooltip]");
        if (trigger) return trigger;
      }
    }
    return null;
  };
  const containsTarget = (trigger, target) =>
    target?.nodeType != null && trigger.contains(target);
  const getContent = (trigger) =>
    trigger.getAttribute("data-tooltip")?.trim() ?? "";
  const getPlacement = (trigger) => {
    const placement = trigger.getAttribute("data-tooltip-placement");
    return tooltipPlacements.has(placement) ? placement : "top";
  };
  const getTooltip = () => {
    if (tooltip == null) {
      tooltip = document.createElement("div");
      tooltip.id = tooltipId;
      tooltip.className = "tooltip";
      tooltip.setAttribute("role", "tooltip");
    }
    return tooltip;
  };
  const setDescribedBy = (trigger, described) => {
    const ids = new Set(
      (trigger.getAttribute("aria-describedby") ?? "")
        .split(/\s+/)
        .filter(Boolean),
    );
    if (described) {
      ids.add(tooltipId);
    } else {
      ids.delete(tooltipId);
    }
    if (ids.size === 0) {
      trigger.removeAttribute("aria-describedby");
    } else {
      trigger.setAttribute("aria-describedby", [...ids].join(" "));
    }
  };
  const clearOpenTimeout = () => {
    if (openTimeout != null) {
      window.clearTimeout(openTimeout);
      openTimeout = null;
    }
    pendingTrigger = null;
  };
  const closeTooltip = (activateSkipDelay = true) => {
    clearOpenTimeout();
    pinnedByTouch = false;
    positionRequest += 1;
    autoUpdateCleanup?.();
    autoUpdateCleanup = null;
    if (activeTrigger == null) {
      return;
    }
    setDescribedBy(activeTrigger, false);
    activeTrigger = null;
    tooltip?.remove();
    if (activateSkipDelay) {
      skipDelayUntil = Date.now() + skipDelay;
    }
  };
  const updatePosition = (trigger, floating) => {
    const request = ++positionRequest;
    void computePosition(trigger, floating, {
      middleware: [
        offset(tooltipGap),
        flip({ padding: tooltipGap }),
        shift({ padding: tooltipGap }),
        size({
          padding: tooltipGap,
          apply({ availableHeight, availableWidth, elements }) {
            elements.floating.style.setProperty(
              "--tooltip-available-width",
              `${Math.max(0, availableWidth)}px`,
            );
            elements.floating.style.setProperty(
              "--tooltip-available-height",
              `${Math.max(0, availableHeight)}px`,
            );
          },
        }),
      ],
      placement: getPlacement(trigger),
      strategy: "fixed",
    })
      .then(({ x, y }) => {
        if (activeTrigger !== trigger || request !== positionRequest) {
          return;
        }
        const scale = window.devicePixelRatio || 1;
        floating.style.transform = `translate(${Math.round(x * scale) / scale}px, ${Math.round(y * scale) / scale}px)`;
        floating.style.visibility = "visible";
      })
      .catch(() => {
        if (activeTrigger === trigger && request === positionRequest) {
          closeTooltip(false);
        }
      });
  };
  const openTooltip = (trigger) => {
    const content = getContent(trigger);
    if (!trigger.isConnected || content.length === 0) {
      return;
    }
    clearOpenTimeout();
    if (activeTrigger === trigger) {
      return;
    }
    closeTooltip();
    const floating = getTooltip();
    floating.textContent = content;
    floating.style.visibility = "hidden";
    floating.style.transform = "translate(0, 0)";
    document.body.appendChild(floating);
    activeTrigger = trigger;
    setDescribedBy(trigger, true);
    autoUpdateCleanup = autoUpdate(trigger, floating, () => {
      updatePosition(trigger, floating);
    });
  };
  const requestOpen = (trigger, immediate = false) => {
    if (
      getContent(trigger).length === 0 ||
      activeTrigger === trigger ||
      pendingTrigger === trigger
    ) {
      return;
    }
    clearOpenTimeout();
    pendingTrigger = trigger;
    const delay =
      immediate || activeTrigger != null || Date.now() < skipDelayUntil
        ? 0
        : hoverDelay;
    if (delay === 0) {
      openTooltip(trigger);
      return;
    }
    openTimeout = window.setTimeout(() => {
      openTimeout = null;
      pendingTrigger = null;
      openTooltip(trigger);
    }, delay);
  };
  const handlePointerOpen = (event) => {
    if (event.pointerType === "touch") {
      return;
    }
    const trigger = getTrigger(event);
    if (trigger == null || containsTarget(trigger, event.relatedTarget)) {
      return;
    }
    requestOpen(trigger);
  };
  const handlePointer = (event) => {
    lastPointerWasTouch =
      event.type === "pointerdown" && event.pointerType === "touch";
  };
  const handleTouchClick = (event) => {
    const isTouch = event.pointerType === "touch" || lastPointerWasTouch;
    lastPointerWasTouch = false;
    if (!isTouch || event.detail === 0) {
      return;
    }
    const trigger = getTrigger(event);
    if (
      trigger == null ||
      !trigger.isConnected ||
      getContent(trigger).length === 0 ||
      (pinnedByTouch && activeTrigger === trigger)
    ) {
      if (pinnedByTouch) {
        closeTooltip();
      }
      return;
    }
    openTooltip(trigger);
    pinnedByTouch = activeTrigger === trigger;
    window.setTimeout(() => {
      if (activeTrigger === trigger && !trigger.isConnected) {
        closeTooltip(false);
      }
    }, 0);
  };
  const handleLeave = (event) => {
    if (pinnedByTouch) {
      return;
    }
    const trigger = getTrigger(event);
    if (trigger == null || containsTarget(trigger, event.relatedTarget)) {
      return;
    }
    if (activeTrigger === trigger || pendingTrigger === trigger) {
      closeTooltip();
    }
  };
  const handleFocusIn = (event) => {
    const trigger = getTrigger(event);
    if (trigger?.matches(":focus-visible")) {
      requestOpen(trigger, true);
    }
  };
  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      closeTooltip();
    }
  };
  const handleContextMenu = (event) => {
    lastPointerWasTouch = false;
    const trigger = getTrigger(event);
    if (activeTrigger === trigger || pendingTrigger === trigger) {
      closeTooltip();
    }
  };
  const handlers = {
    pointerover: handlePointerOpen,
    pointerdown: handlePointer,
    pointercancel: handlePointer,
    click: handleTouchClick,
    pointerout: handleLeave,
    focusin: handleFocusIn,
    focusout: handleLeave,
    keydown: handleKeyDown,
    contextmenu: handleContextMenu,
  };
  const roots = new Map();
  const handledEvents = new WeakSet();
  const handleEvent = (event) => {
    if (handledEvents.has(event)) return;
    handledEvents.add(event);
    handlers[event.type](event);
  };
  const discoverRoots = (node) => {
    if (node.shadowRoot) listen(node.shadowRoot);
    for (const element of node.querySelectorAll("*")) {
      if (element.shadowRoot) listen(element.shadowRoot);
    }
  };
  const listen = (root) => {
    if (roots.has(root)) return;
    for (const type of Object.keys(handlers)) root.addEventListener(type, handleEvent);
    const observer = new window.MutationObserver((records) => {
      for (const { addedNodes } of records) {
        for (const node of addedNodes) {
          if (node.nodeType === Node.ELEMENT_NODE) discoverRoots(node);
        }
      }
      for (const [root, cleanup] of roots) {
        if (root.host && !root.host.isConnected) {
          cleanup();
          roots.delete(root);
        }
      }
      if (activeTrigger && !activeTrigger.isConnected) closeTooltip(false);
    });
    observer.observe(root, { childList: true, subtree: true });
    roots.set(root, () => {
      observer.disconnect();
      for (const type of Object.keys(handlers)) root.removeEventListener(type, handleEvent);
    });
    discoverRoots(root);
  };
  const destroy = () => {
    closeTooltip(false);
    lastPointerWasTouch = false;
    for (const cleanup of roots.values()) cleanup();
    roots.clear();
    tooltip = null;
  };

  // Events between children of one shadow root never reach the document.
  listen(document);
  window.addEventListener("pagehide", destroy, { once: true });
})();



(() => {
  const selector = '.nav[role="tablist"] [role="tab"]';
  const disabled = ':disabled,[aria-disabled="true"]';
  const selectTab = (selected) => {
    const panelId = selected.getAttribute("aria-controls");
    for (const tab of selected.closest('[role="tablist"]').querySelectorAll('[role="tab"]')) {
      const active = tab === selected;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
      const id = tab.getAttribute("aria-controls");
      const panel = id && document.getElementById(id);
      if (panel != null) {
        panel.hidden = id !== panelId;
        if (!panel.hidden && selected.id) {
          panel.setAttribute("aria-labelledby", selected.id);
        }
      }
    }
  };
  const interact = (event) => {
    const tab = event.target?.closest?.(selector);
    if (event.defaultPrevented || tab == null || tab.matches(disabled)) {
      return;
    }
    if (event.type === "click") {
      selectTab(tab);
      return;
    }
    const tabs = Array.from(
      tab.closest('[role="tablist"]').querySelectorAll('[role="tab"]'),
    ).filter((candidate) => !candidate.matches(disabled));
    const current = tabs.indexOf(tab);
    let next;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (current + 1) % tabs.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = (current + tabs.length - 1) % tabs.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = tabs.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    tabs[next].focus();
    selectTab(tabs[next]);
  };

  for (const list of document.querySelectorAll('.nav[role="tablist"]')) {
    const selected =
      list.querySelector('[role="tab"][aria-selected="true"]') ??
      list.querySelector('[role="tab"].active') ??
      list.querySelector('[role="tab"]');
    if (selected != null) {
      selectTab(selected);
    }
  }
  document.addEventListener("click", interact);
  document.addEventListener("keydown", interact);
  window.addEventListener("pagehide", () => {
    document.removeEventListener("click", interact);
    document.removeEventListener("keydown", interact);
  }, { once: true });
})();



  (() => {
    for (const root of document.querySelectorAll(".viz-carousel")) {
      const panels = Array.from(
        root.querySelectorAll(":scope > [data-variant]"),
      );
      if (panels.length === 0) {
        continue;
      }
      root.setAttribute("role", "group");
      panels.forEach((panel, index) => {
        panel.hidden = index !== 0;
        panel.setAttribute("role", "group");
        if (!panel.hasAttribute("aria-label")) {
          panel.setAttribute("aria-label", panel.dataset.variant);
        }
      });
      root.dataset.activeVariant = panels[0].dataset.variant;
      if (panels.length === 1) {
        continue;
      }

      const controls = document.createElement("div");
      controls.className = "viz-carousel-controls";
      // Portable copy of the settings dropdown's legacy glyph; no 14px icon-package preset matches it.
      // https://github.com/openai/openai/blob/master/codex/codex-apps/webview/src/icons/chevron.svg
      controls.innerHTML = `
      <button type="button" class="viz-carousel-previous cursor-interaction"><i data-lucide="chevron-left" aria-hidden="true"></i></button>
      <details class="viz-carousel-picker">
        <summary class="cursor-interaction">
          <span class="viz-carousel-count tabular-nums"></span>
          <span class="viz-carousel-name"></span>
          <svg class="viz-carousel-caret" width="14" height="14" viewBox="0 0 20 21" fill="none" aria-hidden="true" focusable="false"><use href="assets/icons/site-icons.svg#icon-20"></use></svg>
        </summary>
        <div class="viz-carousel-options"></div>
      </details>
      <button type="button" class="viz-carousel-next cursor-interaction"><i data-lucide="chevron-right" aria-hidden="true"></i></button>`;
      const previous = controls.querySelector(".viz-carousel-previous");
      const next = controls.querySelector(".viz-carousel-next");
      const picker = controls.querySelector(".viz-carousel-picker");
      const summary = picker.querySelector("summary");
      const count = controls.querySelector(".viz-carousel-count");
      const name = controls.querySelector(".viz-carousel-name");
      const options = controls.querySelector(".viz-carousel-options");
      const status = document.createElement("span");
      status.className = "sr-only";
      status.setAttribute("role", "status");
      status.setAttribute("aria-live", "polite");
      status.setAttribute("aria-atomic", "true");
      previous.setAttribute(
        "aria-label",
        root.dataset.previousLabel ?? "Previous variant",
      );
      next.setAttribute("aria-label", root.dataset.nextLabel ?? "Next variant");

      let active = 0;
      let mousePointerId = null;
      let summaryPointerHandled = false;
      summary.addEventListener("pointerdown", (event) => {
        summaryPointerHandled =
          event.pointerType === "mouse" && event.button === 0 && !event.ctrlKey;
        if (!summaryPointerHandled) {
          return;
        }
        event.preventDefault();
        summary.focus({ preventScroll: true });
        picker.open = !picker.open;
        mousePointerId = picker.open ? event.pointerId : null;
      });
      summary.addEventListener("click", (event) => {
        if (summaryPointerHandled && event.detail > 0) {
          event.preventDefault();
        }
      });
      const choices = panels.map((panel, index) => {
        const choice = document.createElement("button");
        choice.type = "button";
        choice.className = "cursor-interaction";
        choice.textContent = panel.dataset.variant;
        choice.addEventListener("click", () => {
          select(index);
          summary.focus();
        });
        choice.addEventListener("pointerup", (event) => {
          if (
            picker.open &&
            event.pointerType === "mouse" &&
            event.button === 0 &&
            event.pointerId === mousePointerId
          ) {
            choice.click();
          }
        });
        options.appendChild(choice);
        return choice;
      });
      const select = (index) => {
        const changed = active !== index;
        active = index;
        panels.forEach((panel, position) => {
          panel.hidden = position !== active;
          choices[position].setAttribute(
            "aria-current",
            String(position === active),
          );
        });
        root.dataset.activeVariant = panels[active].dataset.variant;
        count.textContent = `${active + 1} / ${panels.length}`;
        name.textContent = panels[active].dataset.variant;
        picker.open = false;
        mousePointerId = null;
        if (changed) {
          status.textContent = `${count.textContent}: ${name.textContent}`;
        }
      };
      previous.addEventListener("click", () =>
        select((active + panels.length - 1) % panels.length),
      );
      next.addEventListener("click", () =>
        select((active + 1) % panels.length),
      );
      picker.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && picker.open) {
          event.preventDefault();
          picker.open = false;
          mousePointerId = null;
          summary.focus();
          return;
        }
        if (event.altKey || event.ctrlKey || event.metaKey) {
          return;
        }
        const index = choices.indexOf(document.activeElement);
        let nextIndex;
        if (event.key === "ArrowDown") {
          nextIndex = index < 0 ? active : (index + 1) % choices.length;
        } else if (event.key === "ArrowUp") {
          nextIndex = index < 0 ? active : (index + choices.length - 1) % choices.length;
        } else if (picker.open && event.key === "Home") {
          nextIndex = 0;
        } else if (picker.open && event.key === "End") {
          nextIndex = choices.length - 1;
        } else {
          return;
        }
        event.preventDefault();
        picker.open = true;
        choices[nextIndex].focus();
      });
      picker.addEventListener("focusout", (event) => {
        if (!picker.contains(event.relatedTarget)) {
          picker.open = false;
          mousePointerId = null;
        }
      });
      const dismiss = (event) => {
        if (!summary.contains(event.target)) {
          mousePointerId = null;
        }
        if (!picker.contains(event.target)) {
          picker.open = false;
        }
      };
      const endPointerSelection = () => {
        mousePointerId = null;
      };
      const sizePicker = () => {
        root.style.setProperty(
          "--viz-carousel-picker-height",
          `${picker.open ? options.offsetHeight : 0}px`,
        );
      };
      picker.addEventListener("toggle", sizePicker);
      window.addEventListener("resize", sizePicker);
      document.addEventListener("pointerdown", dismiss);
      document.addEventListener("pointerup", endPointerSelection);
      document.addEventListener("pointercancel", endPointerSelection);
      window.addEventListener("blur", endPointerSelection);
      window.addEventListener(
        "pagehide",
        () => {
          document.removeEventListener("pointerdown", dismiss);
          document.removeEventListener("pointerup", endPointerSelection);
          document.removeEventListener("pointercancel", endPointerSelection);
          window.removeEventListener("blur", endPointerSelection);
          window.removeEventListener("resize", sizePicker);
        },
        { once: true },
      );
      root.append(controls, status);
      select(0);
    }
  })();



(() => {
  const initialize = () => {
    globalThis.lucide?.createIcons({ attrs: { width: 16, height: 16 } });
  };
  if (globalThis.lucide != null) {
    initialize();
    return;
  }
  document
    .getElementById("codex-visualization-lucide")
    ?.addEventListener("load", initialize, { once: true });
})();


document.querySelectorAll("[data-jdm-header-logo]").forEach(image=>{image.src="assets/images/editorial-header-logo.jpg";});


(()=>{
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const targets=[
    {frame:document.querySelector('#jdm-editorial .ed-hero'),image:document.querySelector('#jdm-editorial .ed-hero-picture'),speed:.18,limit:90},
    {frame:document.querySelector('#jdm-motion .hero'),image:document.querySelector('#jdm-motion .hero-image'),speed:.18,limit:90},
    {frame:document.querySelector('#jdm-editorial .ed-expertise-photo'),image:document.querySelector('#jdm-editorial .ed-expertise-photo>img'),speed:.12,limit:55}
  ].filter(item=>item.frame&&item.image);
  let viewport={top:0,height:innerHeight},scheduled=false;
  function render(){
    scheduled=false;
    for(const item of targets){
      if(reduced.matches){item.image.style.setProperty('--jdm-parallax-y','0px');continue;}
      if(!item.frame.getClientRects().length)continue;
      const rect=item.frame.getBoundingClientRect();
      const top=viewport.top+rect.top;
      const offset=Math.max(-item.limit,Math.min(item.limit,(viewport.height/2-top-rect.height/2)*item.speed));
      item.image.style.setProperty('--jdm-parallax-y',offset.toFixed(2)+'px');
    }
  }
  function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(render);}}
  addEventListener('message',event=>{
    const data=event.data;
    if(event.source!==parent||!data||data.type!=='jdm-viewport')return;
    if(!Number.isFinite(data.top)||!Number.isFinite(data.height)||data.height<=0||data.height>20000)return;
    viewport={top:data.top,height:data.height};schedule();
  });
  reduced.addEventListener('change',schedule);
  addEventListener('resize',schedule,{passive:true});
  new ResizeObserver(schedule).observe(document.body);
  schedule();
  parent.postMessage({type:'jdm-viewport-ready'},'*');
})();

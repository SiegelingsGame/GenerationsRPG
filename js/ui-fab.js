// PCG-style floating controls and Signature Tray. Existing actions keep their handlers.
'use strict';
(() => {
 const oldBuild=UI.buildMobile,oldChip=UI.updateChip,oldLayout=UI.placeLayout,oldBattle=UI.battleChanged;
 const oldOpenDrawer=UI.openDrawer,oldCloseDrawer=UI.closeDrawer;
 UI.openSignatureHouse=function(){this.houseTab='court';this.openDrawer();};
 UI.signatureLeader=function(){this.fromHouse(()=>this.showChar(ch(G.mcId)))();};
 UI.openDrawer=function(){oldOpenDrawer.call(this);this.updateChip();};
 UI.closeDrawer=function(){oldCloseDrawer.call(this);this.updateChip();};
 // Real interactions reveal their tray; toggling the seal remains an explicit hide/show action.
 UI.revealSceneTray=function(scene){if(!scene?.el)return;scene.menuCollapsed=false;scene.el.classList.remove('scene-menu-collapsed','camp-menu-collapsed');};
 for(const [scene,names] of [[TownView,['select','use']],[ChurchView,['use']],[Campfire,['talk','shareStories','rest']]]){
  for(const name of names){const original=scene[name];scene[name]=function(...args){UI.revealSceneTray(this);const result=original.apply(this,args);UI.updateChip();return result;};}
 }
 // A shared vector frame keeps every edge and circular cutout aligned at any viewport width.
 // battleInset records the tray footprint for dock/tests; the arena stays full-bleed and the tray overlays it.
 UI.measureBattleTray=function(){
  if(!this.mob||!Battle.active){Render.battleInset=0;return;}
  const tray=this.mob.sheet.getBoundingClientRect(),canvas=$('#view').getBoundingClientRect();
  Render.battleInset=Math.max(0,canvas.bottom-tray.top);
 };
 UI.mountDockFrame=function(dock){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.classList.add('signature-frame');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');dock.prepend(svg);
  if(!this.dockResize)this.dockResize=new ResizeObserver(entries=>{for(const {target} of entries)this.drawDockFrame(target);});
  this.dockResize.observe(dock);this.drawDockFrame(dock);
 };
 UI.drawDockFrame=function(dock){
  const w=dock.clientWidth;if(!w)return;const svg=dock.querySelector('.signature-frame');if(!svg)return;
  const seal=dock.querySelector('.signature-medallion'),size=seal?.offsetWidth||Math.min(84,Math.max(72,innerWidth*.22));
  const left=dock.querySelector(':scope > .signature-left'),right=dock.querySelector(':scope > .signature-right');
  const shoulder=parseFloat(getComputedStyle(dock).getPropertyValue('--dock-shoulder'))||20;
  const key=[w,size,shoulder,left?.disabled,right?.disabled].join(':');if(svg.dataset.key===key)return;svg.dataset.key=key;
  const cx=w/2,r=size/2+6,d=Math.sqrt(r*r-30*30),a=cx-d,b=cx+d,id=dock.classList.contains('world-signature')?'world':'battle';
  svg.setAttribute('viewBox',`0 0 ${w} 96`);
  svg.innerHTML=`<defs><linearGradient id="dock-steel-${id}" x2="0" y2="1"><stop stop-color="#38323f"/><stop offset="1" stop-color="#191821"/></linearGradient><linearGradient id="dock-blood-${id}" x2="0" y2="1"><stop stop-color="#683445"/><stop offset="1" stop-color="#351d2a"/></linearGradient></defs>
   <path class="frame-left" d="M${shoulder} 18 H${a} A${r} ${r} 0 0 0 ${a} 78 H${shoulder} L6 48 Z" fill="url(#dock-steel-${id})" stroke="#a38a60" stroke-width="1.25" stroke-linejoin="round" opacity="${left?.disabled?'.5':'1'}"/>
   <path class="frame-right" d="M${b} 18 H${w-shoulder} L${w-6} 48 L${w-shoulder} 78 H${b} A${r} ${r} 0 0 0 ${b} 18 Z" fill="url(#dock-blood-${id})" stroke="#b69a68" stroke-width="1.25" stroke-linejoin="round" opacity="${right?.disabled?'.5':'1'}"/>
   <path d="M${shoulder+2} 21 H${a-4} M${b+4} 21 H${w-shoulder-2}" fill="none" stroke="#e1c78f" stroke-opacity=".2"/>`;
 };
 // One context contract drives the face, both wings and the attached tray.
 UI.trayActionLabel=function(button){const text=(button.firstChild?.textContent||button.textContent).trim();return /^Make camp$/i.test(text)?'Make Camp':text;};
 UI.toggleTray=function(entry){entry.collapsed=!entry.collapsed;entry.el.classList.toggle('tray-collapsed',entry.collapsed);this.updateChip();};
 UI.trayRoot=function(){
  if(document.body.classList.contains('drawer-open'))return this.closeDrawer();
  const top=this.modalStack[this.modalStack.length-1];
  if(top?.locked||top?.tray?.kind==='cave'||top?.tray?.kind==='event')return this.toggleTray(top);
  if(top?.onback)return this.backModal();
  if(top){this.closeModal();return;}
  if(Campfire.open)return this.toggleSceneTray(Campfire);
  if(TownView.open)return this.toggleSceneTray(TownView);
  if(ChurchView.open)return this.toggleSceneTray(ChurchView);
  if(typeof EstateView!=='undefined'&&EstateView.open)return this.toggleSceneTray(EstateView);
  this.openSignatureHouse();
 };
 UI.toggleSceneTray=function(scene){scene.menuCollapsed=!scene.menuCollapsed;scene.el.classList.toggle('scene-menu-collapsed',scene.menuCollapsed);this.updateChip();};
 UI.signatureContext=function(){
  if(document.body.classList.contains('drawer-open'))return {kind:'house',title:'House',icon:'♛',left:'Close',closeLabel:'Close house menu',close:()=>this.closeDrawer(),right:'Leader',rightLabel:'View Leader',sub:'HEAD OF HOUSE',primary:()=>this.signatureLeader()};
  const top=this.modalStack[this.modalStack.length-1];
  if(top){
   const meta=top.tray||{},buttons=[...top.el.querySelectorAll('button.act,.fd-btn.go,.w-go,.es-buy')].filter(b=>b.getClientRects().length&&!b.closest('[hidden]'));
   const first=(meta.primary?.tagName==='BUTTON'?meta.primary:null)||buttons.find(b=>/^Make camp$/i.test(b.firstChild?.textContent||''))||buttons.find(b=>b.matches('.fd-btn.go,.w-go'))||(top.locked?buttons[0]:null);
   const action=first?.isConnected?first:null;
   const kind=meta.kind||'menu',persistent=kind==='cave'||kind==='event'||!!top.locked;
   const nested=!!top.onback||this.modalStack.length>1||TownView.open||ChurchView.open||Campfire.open||(typeof EstateView!=='undefined'&&EstateView.open);
   const inventory=top.scrKey==='inventory';
   const worldInventory=inventory&&!nested;
   const title=meta.title||top.el.querySelector('.scr-title b,h2,.cs-id b')?.textContent||'Menu';
   const left=meta.back?'Back':persistent?(top.collapsed?'Show Menu':'Hide Menu'):nested?'Back':inventory?'Close':'Close Menu';
   const right=meta.action?meta.action.label:action?this.trayActionLabel(action):persistent?'Choose Action':worldInventory?(title||'Gear'):'Close';
   return {kind,title,icon:meta.icon||(kind==='cave'?'◈':kind==='event'?'⚑':'☷'),entry:top,collapsed:!!top.collapsed,
    left,closeLabel:meta.back?'Back to start options':persistent?(top.collapsed?'Show '+(kind==='cave'?'cave':'event')+' menu':'Hide '+(kind==='cave'?'cave':'event')+' menu'):nested?'Back':inventory?'Close':'Close menu',locked:!!top.locked&&!persistent&&!meta.back,
    close:()=>meta.back?meta.back():persistent?this.toggleTray(top):this.backModal(),right,rightLabel:meta.action?meta.action.label:action?this.trayActionLabel(action):persistent?'Choose an action':worldInventory?(title||'Gear'):'Close menu',sub:title.toUpperCase(),disabled:meta.action?!!meta.action.disabled:action? action.disabled:worldInventory?true:!!top.locked,
    primary:()=>{if(meta.action){if(!meta.action.disabled)meta.action.run();}else if(action){if(!action.disabled)action.click();}else if(!top.locked)this.closeModal();}};
  }
  if(Battle.active)return null;
  const scene=Campfire.open?Campfire:TownView.open?TownView:ChurchView.open?ChurchView:(typeof EstateView!=='undefined'&&EstateView.open?EstateView:null);
  if(scene?.el){
   const camp=scene===Campfire,town=scene===TownView,estate=scene===EstateView,name=camp?'Camp':town?'City':estate?'Estate':'Church';
   return {kind:camp?'camp':town?'city':estate?'estate':'church',title:town?scene.town.name:name,icon:camp?'♨':town?'⌂':estate?'♛':'✝',scene,collapsed:!!scene.menuCollapsed,
    left:scene.menuCollapsed?name+' Menu':'Hide Menu',closeLabel:scene.menuCollapsed?'Show '+name.toLowerCase()+' menu':'Hide '+name.toLowerCase()+' menu',close:()=>this.toggleSceneTray(scene),
    right:camp?'Break Camp':town?'Leave City':estate?'Leave Estate':'Leave Church',rightLabel:camp?'Break camp':town?'Leave city':estate?'Leave estate':'Leave church',sub:'RETURN TO THE ROAD',primary:()=>scene.close()};
  }
  if(Crawl.active)return {kind:'cave',title:Crawl.tile.dungeon?'Dungeon':'Cave',icon:'◈',left:'Cave Menu',closeLabel:'Show cave menu',close:()=>Crawl.room(),right:'Turn Back',rightLabel:'Leave cave',sub:'RETURN TO THE ROAD',primary:()=>Crawl.leave()};
  return null;
 };
 const originalModal=UI.modal;
 UI.modal=function(content,opts={}){if(document.body.classList.contains('drawer-open')){const tab=this.houseTab;opts={...opts,onback:opts.onback||this.nextMenuBack||(()=>{this.houseTab=tab;this.openDrawer();})};this.closeDrawer();}const wrap=originalModal.call(this,content,opts);const entry=this.modalStack[this.modalStack.length-1];entry.tray=opts.tray||entry.tray||{};if(G?.mcId&&!opts.cls?.includes('founding'))wrap.classList.add('signature-context');this.updateChip();return wrap;};
 for(const name of ['closeAll','closeModalQuiet']){const original=UI[name];UI[name]=function(...args){const result=original.apply(this,args);this.updateChip();return result;};}
 for(const scene of [Campfire,TownView,ChurchView,EstateView]){
  const start=scene.start,render=scene.renderButtons;
  scene.start=function(...args){const wasOpen=this.open;const result=start.apply(this,args);if(!wasOpen&&this.open&&this.el){this.menuCollapsed=scene===Campfire||scene===TownView;this.el.classList.toggle('scene-menu-collapsed',this.menuCollapsed);}UI.updateChip();return result;};
  scene.renderButtons=function(...args){const result=render.apply(this,args);if(this.btns&&!this.btns.querySelector('.scene-house-action'))this.btns.append(h('button',{class:'camp-btn scene-house-action',onclick:()=>UI.openSignatureHouse()},'House'));UI.updateChip();return result;};
 }
 const restCamp=Campfire.rest;
 Campfire.rest=function(...args){const result=restCamp.apply(this,args);if(this.open&&this.btns&&!this.btns.querySelector('.scene-house-action'))this.btns.append(h('button',{class:'camp-btn scene-house-action',onclick:()=>UI.openSignatureHouse()},'House'));UI.updateChip();return result;};
 const label=(eyebrow,title)=>[h('small',{class:'sig-eyebrow'},eyebrow),h('strong',{},title)];
 UI.contextGlyph=function(context){
  const paths={camp:'M12 3c2 4-2 4 1 7 2-1 2-3 2-3 5 5 5 10 1 12-3 2-8 1-10-2-3-5 1-7 1-10 1 3 2 3 2 3 2-2 1-4 3-7Z',city:'M4 21V9h5v12M15 21V9h5v12M3 9V5h2v2h2V5h2v4M15 9V5h2v2h2V5h2v4M9 11h6M10 21v-5a2 2 0 0 1 4 0v5M2 21h20',church:'M5 21V11l7-5 7 5v10M3 21h18M12 2v5M9 4h6M10 21v-5a2 2 0 0 1 4 0v5',cave:'M2 21 6 8l6-5 6 5 4 13H2Zm6 0v-6a4 4 0 0 1 8 0v6',event:'M6 22V3M6 3c4-4 8 4 12 0v10c-4 4-8-4-12 0',place:'M12 22s8-8 8-13A8 8 0 0 0 4 9c0 5 8 13 8 13Zm0-17a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z',menu:'M5 5h14M5 12h14M5 19h14'};
  const holder=h('span',{class:'signature-context-icon','aria-hidden':'true'}),svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.innerHTML=`<path d="${paths[context.kind]||paths.menu}"/>`;holder.append(svg);return holder;
 };
 UI.signatureMedallion=function(c,action){return h('button',{class:'signature-medallion','aria-label':c?`View ${c.name}`:'View House',onclick:action},c?portrait(c,70):Heraldry.canvas(G.house.heraldry,70),h('span',{class:'medallion-rim','aria-hidden':'true'}));};
 UI.buildMobile=function(){
  oldBuild.call(this);document.body.classList.add('fab-ui');
  const dock=this.mob.bar.querySelector('.hud-dock');dock.classList.add('fab-rail');
  this.mob.camera.querySelector('summary').setAttribute('aria-label','Map controls');
  this.mob.logPanel.querySelector('summary').setAttribute('aria-label','Open journal');
  this.mob.logPanel.querySelector('summary').replaceChildren(h('span',{class:'fab-glyph','aria-hidden':'true'},'≡'),h('small',{},'Journal'));
  const house=$('#menuBtn');house.replaceChildren(h('span',{class:'fab-glyph','aria-hidden':'true'},'♛'),h('small',{},'House'));
  const guard=h('button',{class:'guard-fab','aria-label':'Open party',onclick:()=>{this.houseTab='guard';this.openDrawer();}},h('span',{class:'fab-glyph','aria-hidden':'true'},'⚔'),h('small',{},'Party'));
  dock.insertBefore(guard,house);
  const here=h('button',{id:'hereBtn',class:'signature-wing signature-left',onclick:()=>{const ctx=this.signatureContext();if(ctx){if(!ctx.locked)ctx.close();}else this.openHere();}});$('#hereBtn').replaceWith(here);
  this.mob.sigRight=h('button',{class:'signature-wing signature-right','aria-label':'Travel action',onclick:()=>{
   const ctx=this.signatureContext();if(ctx)return ctx.primary();
   if(typeof Idle!=='undefined')return Idle.toggle();
   if(Living.moving)return Living.cancel('You halt on the road.');
   if(Escort.active().length)return Escort.navigate(Escort.active()[0]);
   if(typeof Notices!=='undefined'&&Notices.active().length)return Notices.navigate(Notices.active()[0]);
   if(G.pendingHeirStash&&(G.house.stash||[]).length)return this.showInventory(ch(G.mcId),null,'stash');
   if(G.world.doom.quest?.x!=null)return Game.goQuest();
   this.showWorld('prophecy');
  }});
  this.mob.sigCenter=h('div',{class:'signature-center'});
  this.mob.signature=h('nav',{class:'signature-tray world-signature','aria-label':'Signature travel tray'},here,this.mob.sigCenter,this.mob.sigRight);
  this.mob.sigCaption=h('div',{class:'signature-caption','aria-live':'polite'});
  document.body.append(this.mob.signature,this.mob.sigCaption);this.mountDockFrame(this.mob.signature);
  this.battleTrayResize=new ResizeObserver(()=>this.measureBattleTray());this.battleTrayResize.observe(this.mob.sheet);
  this.battleBanner=h('div',{class:'signature-battle-banner'});document.body.append(this.battleBanner);
 };
 UI.updateChip=function(){
  oldChip.call(this);if(!this.mob?.signature||!G?.mcId)return;
  const mc=ch(G.mcId);const here=$('#hereBtn');here.replaceChildren(...label('LOCATION',this.locationWingName()));
  const context=this.signatureContext();
  const key=`${mc.id}:${context?.kind||'world'}:${context?.title||''}`;
  if(this.mob.sigCenter.dataset.key!==key){this.mob.sigCenter.dataset.key=key;const face=this.signatureMedallion(null,()=>this.trayRoot());if(context&&!['house','launch'].includes(context.kind))face.replaceChildren(this.contextGlyph(context),h('span',{class:'medallion-rim','aria-hidden':'true'}));face.setAttribute('aria-label',context?'Open '+context.title+' menu':'View House');this.mob.sigCenter.replaceChildren(face);}
  let target=Living.dest;
  const q=G.world.doom.quest,escort=Escort.active()[0],notice=typeof Notices!=='undefined'?Notices.active()[0]:null;
  const stashWait=!context&&G.pendingHeirStash&&(G.house.stash||[]).length;
  const holding=typeof Idle!=='undefined'&&Idle.holding();
  const title=typeof Idle!=='undefined'?(holding?'Wander':'Hold'):Living.moving?'Stop':escort?'Escort':notice?'Contract':stashWait?'House stash':q?'Quest':'Chronicle';
  let sub=typeof Idle!=='undefined'?(holding?'Set them walking':Living.moving?'Walking the roads':'Pause the party'):Living.moving?'Travelling':escort?escort.townName:notice?(notice.tag||'Notice'):stashWait?'Inherited gear':q?'Follow the beacon':'Your legacy';
  if(target&&typeof Idle==='undefined'){const t=tileAt(Math.round(target.x),Math.round(target.y));sub=t.feature?LocationPrompt.name(t):'Following your marker';}
  this.mob.sigRight.replaceChildren(...label(sub,title));
  this.mob.sigRight.setAttribute('aria-label',typeof Idle!=='undefined'?(holding?'Let the party wander':'Hold the party'):Living.moving?'Stop travelling':escort?`Continue escort to ${escort.townName}`:notice?`Continue contract: ${notice.title}`:stashWait?'Open House stash':'Travel to quest');
  this.mob.signature.classList.toggle('has-context',!!context);
  here.disabled=!!context?.locked;
  if(context?.scene||context?.entry){here.setAttribute('aria-expanded',String(!context.collapsed));}else here.removeAttribute('aria-expanded');
  this.mob.sigRight.disabled=!!context?.disabled;
  here.setAttribute('aria-label',context?context.closeLabel:'Actions here');
  if(context){here.replaceChildren(...label('RETURN',context.left));this.mob.sigRight.replaceChildren(...label(context.sub,context.right));this.mob.sigRight.setAttribute('aria-label',context.rightLabel);}
  const seal=this.mob.sigCenter.querySelector('button');if(seal)seal.setAttribute('aria-expanded',String(!context?.collapsed));
  const combat=document.querySelector('.battle-signature');
  if(combat){
   const center=combat.querySelector('.signature-center');const faceKey=`${context?.kind||'battle'}:${context?.title||''}`;
   if(center.dataset.context!==faceKey){center.dataset.context=faceKey;const face=this.signatureMedallion(null,()=>this.trayRoot());face.setAttribute('aria-label',context?'Open '+context.title+' menu':'View House');if(context&&!['house','launch'].includes(context.kind))face.replaceChildren(this.contextGlyph(context),h('span',{class:'medallion-rim'}));center.replaceChildren(face);}
   if(context){
    if(!combat.houseWings)combat.houseWings=[combat.querySelector(':scope > .signature-left'),combat.querySelector(':scope > .signature-right')];
    combat.querySelector(':scope > .signature-left').replaceWith(h('button',{class:'signature-wing signature-left','aria-label':context.closeLabel,disabled:!!context.locked,onclick:()=>{const ctx=this.signatureContext();if(ctx&&!ctx.locked)ctx.close();}},...label('RETURN',context.left)));
    combat.querySelector(':scope > .signature-right').replaceWith(h('button',{class:'signature-wing signature-right','aria-label':context.rightLabel,disabled:!!context.disabled,onclick:()=>this.signatureContext()?.primary()},...label(context.sub,context.right)));
   }else if(combat.houseWings){combat.querySelector(':scope > .signature-left').replaceWith(combat.houseWings[0]);combat.querySelector(':scope > .signature-right').replaceWith(combat.houseWings[1]);delete combat.houseWings;}
  }
  this.drawDockFrame(this.mob.signature);if(combat)this.drawDockFrame(combat);
  this.mob.sigCaption.textContent=context?`${context.title.toUpperCase()} · ${context.collapsed?'TAP THE SEAL FOR ACTIONS':'CHOOSE AN ACTION'}`:Living.moving?'ON THE ROAD · THE WORLD MOVES WITH YOU':`GENERATION ${G.house.generation} · ${mc.name.toUpperCase()}`;
 };
 UI.placeLayout=function(){
  const drawerOpen=document.body.classList.contains('drawer-open');
  oldLayout.call(this);document.body.classList.toggle('in-battle',!!Battle.active);
  if(this.mob){
   if(Render.ctl&&Render.ctl.parentNode!==this.mob.camera)this.mob.camera.append(Render.ctl);
   const goal=$('#guide-goal');if(goal)this.mob.goal.append(goal);
   if(drawerOpen){document.body.classList.add('drawer-open');this.mob.drawer.setAttribute('aria-hidden','false');this.renderDrawer();}
  }
  if(Battle.active&&this.mob&&$('#panel').parentNode!==this.mob.sheet)this.mob.sheet.append($('#panel'));
  this.updateChip();this.measureBattleTray();
 };
 UI.battleChanged=function(){
  const previous=document.querySelector('.battle-signature');if(previous){this.dockResize?.unobserve(previous);previous.remove();}
  oldBattle.call(this);if(!Battle.active||!this.mob)return;
  document.body.classList.add('in-battle');if($('#panel').parentNode!==this.mob.sheet)this.mob.sheet.append($('#panel'));
  const panel=$('#panel'),u=Battle.cur;
  // Render once from the existing buttons, rather than recreating combat logic.
  const grid=panel.querySelector('.bt-acts'),head=panel.querySelector('.bt-head'),tags=panel.querySelector('.lore-tags');
  const logButton=h('button',{'aria-label':'Battle journal',onclick:()=>this.modal(Battle.log.map(l=>h('p',{},l)),{title:'Battle journal'})},'≡');
  this.battleBanner.replaceChildren(h('div',{},h('small',{},'GENERATIONS · BATTLE'),h('b',{},Battle.title)),h('span',{class:'battle-round'},`R${Math.max(1,Battle.round)}`),logButton);
  if(tags){tags.classList.add('signature-enemies');this.battleBanner.append(tags);}
  panel.querySelector('.blog')?.remove();panel.querySelector('h3')?.remove();
  if(head)head.classList.add('signature-turn');
  const dock=h('div',{class:'signature-tray battle-signature','aria-label':'Signature combat tray'});
  const center=h('div',{class:'signature-center'},this.signatureMedallion(null,()=>this.trayRoot()));
  let attack,defend;
  if(grid){
   const buttons=Array.from(grid.children),extra=[];
   for(const btn of buttons){
    const text=btn.firstChild?.textContent||btn.textContent;
    if(this.targeting&&text==='Back'){attack=btn;btn.remove();continue;}
    if(!this.targeting&&/^(Attack|Arcane Bolt|Pact Bolt|Strategize)$/.test(text)){attack=btn;btn.remove();continue;}
    if(!this.targeting&&text==='Defend'){defend=btn;btn.remove();continue;}
    if(!this.targeting&&text==='Flee'){extra.push(btn);btn.remove();continue;}
    const skill=Object.values(GD.ABILITIES).find(a=>text===a.name);
    const role=skill?.role;const category=this.targeting?'TARGET':text.startsWith('Potion')?'SUPPLIES':['guard','shield'].includes(role)?'PROTECTION':['buff','rally','heal'].includes(role)?'ENHANCEMENT':'SIGNATURE';
    btn.classList.add('signature-card',`sig-${category.toLowerCase()}`);
    const badge=h('span',{class:'signature-card-type'},category);
    if(skill){badge.append(h('span',{class:'signature-cost'},`${skill.cost} FOCUS`));const description=btn.querySelector('small');if(description)description.textContent=skill.desc;}
    btn.prepend(badge);
   }
   const cards=Array.from(grid.children).filter(b=>!extra.includes(b));
   const pageKey=`${u?.uid}:${this.targeting||'abilities'}`;
   if(this.sigPageKey!==pageKey){this.sigPageKey=pageKey;this.sigPage=0;}
   const pages=Math.ceil(cards.length/4)||1;this.sigPage=Math.min(this.sigPage||0,pages-1);
   cards.forEach((btn,i)=>btn.hidden=Math.floor(i/4)!==this.sigPage);
   grid.classList.add('signature-actions');
   if(pages>1)panel.append(h('div',{class:'signature-pages'},h('button',{'aria-label':'Previous abilities',disabled:this.sigPage===0,onclick:()=>{this.sigPage--;this.battleChanged();}},'‹'),h('span',{},`${this.sigPage+1} / ${pages}`),h('button',{'aria-label':'Next abilities',disabled:this.sigPage===pages-1,onclick:()=>{this.sigPage++;this.battleChanged();}},'›')));
   if(extra.length){const tools=h('div',{class:'battle-fab-tools'});for(const btn of extra){btn.classList.add('battle-flee-fab');btn.setAttribute('aria-label','Flee battle');tools.append(btn);}this.battleBanner.append(tools);}
  }
  if(!attack)attack=h('button',{disabled:!this.targeting,onclick:()=>{this.targeting=null;this.battleChanged();}},...label('ACTION',this.targeting?'← Back':'Resolving'));
  if(!defend)defend=h('button',{disabled:true},...label('NEXT',this.targeting?'Choose target':'Stand ready'));
  attack.classList.add('signature-wing','signature-left');defend.classList.add('signature-wing','signature-right');
  dock.append(attack,center,defend);document.body.append(dock);this.mountDockFrame(dock);
  this.measureBattleTray();this.updateChip();
 };
})();

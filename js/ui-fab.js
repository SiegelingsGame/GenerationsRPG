// PCG-style floating controls and Signature Tray. Existing actions keep their handlers.
'use strict';
(() => {
 const oldBuild=UI.buildMobile,oldChip=UI.updateChip,oldLayout=UI.placeLayout,oldBattle=UI.battleChanged;
 const oldOpenDrawer=UI.openDrawer,oldCloseDrawer=UI.closeDrawer;
 UI.openSignatureHouse=function(){this.houseTab='court';this.openDrawer();};
 UI.signatureLeader=function(){this.fromHouse(()=>this.showChar(ch(G.mcId)))();};
 UI.openDrawer=function(){oldOpenDrawer.call(this);this.updateChip();};
 UI.closeDrawer=function(){oldCloseDrawer.call(this);this.updateChip();};
 // Resolve the open surface at click time so flanks never retain a stale travel action.
 UI.signatureContext=function(){
  const top=this.modalStack[this.modalStack.length-1];
  if(top){
   const primary=[...top.el.querySelectorAll('button.act,button.w-go,button.fd-btn')].find(b=>b.getClientRects().length&&!b.disabled&&!b.classList.contains('danger')&&/^Make camp$/i.test(b.firstChild?.textContent||''));
   return {key:top.el,left:'Close Menu',closeLabel:'Close menu',locked:top.locked,close:()=>this.closeModal(),right:primary?'Make Camp':'House',rightLabel:primary?'Make Camp':'Open House',sub:primary?'REST WITH YOUR PARTY':'YOUR HOUSE',primary:()=>primary?primary.click():this.openSignatureHouse()};
  }
  if(document.body.classList.contains('drawer-open'))return {key:this.mob.drawer,left:'Close',closeLabel:'Close house menu',close:()=>this.closeDrawer(),right:'Leader',rightLabel:'View Leader',sub:'HEAD OF HOUSE',primary:()=>this.signatureLeader()};
  if(Campfire.open&&Campfire.el)return {key:Campfire.el,camp:true,left:Campfire.menuCollapsed?'Camp Menu':'Hide Menu',closeLabel:Campfire.menuCollapsed?'Show camp menu':'Hide camp menu',close:()=>{Campfire.menuCollapsed=!Campfire.menuCollapsed;Campfire.el.classList.toggle('camp-menu-collapsed',Campfire.menuCollapsed);this.updateChip();},right:'Break Camp',rightLabel:'Break camp',sub:'RETURN TO THE ROAD',primary:()=>Campfire.close()};
  return null;
 };
 for(const name of ['modal','closeAll','closeModalQuiet']){
  const original=UI[name];UI[name]=function(...args){const result=original.apply(this,args);this.updateChip();return result;};
 }
 const startCamp=Campfire.start;
 Campfire.start=function(...args){this.menuCollapsed=false;const result=startCamp.apply(this,args);if(this.el){const menu=this.el.querySelector('.camp-ui');if(menu)menu.id='camp-action-tray';}UI.updateChip();return result;};
 const label=(eyebrow,title)=>[h('small',{class:'sig-eyebrow'},eyebrow),h('strong',{},title)];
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
   if(Living.moving)return Living.cancel('You halt on the road.');
   if(Escort.active().length)return Escort.navigate(Escort.active()[0]);
   if(G.world.doom.quest?.x!=null)return Game.goQuest();
   this.showWorld('prophecy');
  }});
  this.mob.sigCenter=h('div',{class:'signature-center'});
  this.mob.signature=h('nav',{class:'signature-tray world-signature','aria-label':'Signature travel tray'},here,this.mob.sigCenter,this.mob.sigRight);
  this.mob.sigCaption=h('div',{class:'signature-caption','aria-live':'polite'});
  document.body.append(this.mob.signature,this.mob.sigCaption);
  this.battleBanner=h('div',{class:'signature-battle-banner'});document.body.append(this.battleBanner);
 };
 UI.updateChip=function(){
  oldChip.call(this);if(!this.mob?.signature||!G?.mcId)return;
  const mc=ch(G.mcId);const here=$('#hereBtn');here.replaceChildren(...label('LOCATION',this.placeName()));
  const key=`${mc.id}:${mc.cls}`;
  if(this.mob.sigCenter.dataset.key!==key){this.mob.sigCenter.dataset.key=key;this.mob.sigCenter.replaceChildren(this.signatureMedallion(null,()=>this.openSignatureHouse()));}
  let target=Living.dest;
  const q=G.world.doom.quest,escort=Escort.active()[0];
  const title=Living.moving?'Stop':escort?'Escort':q?'Quest':'Chronicle';
  let sub=Living.moving?'Travelling':escort?escort.townName:q?'Follow the beacon':'Your legacy';
  if(target){const t=tileAt(Math.round(target.x),Math.round(target.y));sub=t.feature?LocationPrompt.name(t):'Following your marker';}
  this.mob.sigRight.replaceChildren(...label(sub,title));
  this.mob.sigRight.setAttribute('aria-label',Living.moving?'Stop travelling':escort?`Continue escort to ${escort.townName}`:'Travel to quest');
  const context=this.signatureContext();
  here.disabled=!!context?.locked;
  if(context?.camp){here.setAttribute('aria-expanded',String(!Campfire.menuCollapsed));here.setAttribute('aria-controls','camp-action-tray');}else{here.removeAttribute('aria-expanded');here.removeAttribute('aria-controls');}
  here.setAttribute('aria-label',context?context.closeLabel:'Actions here');
  if(context){here.replaceChildren(...label('RETURN',context.left));this.mob.sigRight.replaceChildren(...label(context.sub,context.right));this.mob.sigRight.setAttribute('aria-label',context.rightLabel);}
  const combat=document.querySelector('.battle-signature');
  if(combat){
   if(context){
    if(!combat.houseWings)combat.houseWings=[combat.firstElementChild,combat.lastElementChild];
    combat.firstElementChild.replaceWith(h('button',{class:'signature-wing signature-left','aria-label':context.closeLabel,disabled:!!context.locked,onclick:()=>{const ctx=this.signatureContext();if(ctx&&!ctx.locked)ctx.close();}},...label('RETURN',context.left)));
    combat.lastElementChild.replaceWith(h('button',{class:'signature-wing signature-right','aria-label':context.rightLabel,onclick:()=>this.signatureContext()?.primary()},...label(context.sub,context.right)));
   }else if(combat.houseWings){combat.firstElementChild.replaceWith(combat.houseWings[0]);combat.lastElementChild.replaceWith(combat.houseWings[1]);delete combat.houseWings;}
  }
  this.mob.sigCaption.textContent=Living.moving?'ON THE ROAD · THE WORLD MOVES WITH YOU':`GENERATION ${G.house.generation} · ${mc.name.toUpperCase()}`;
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
  this.updateChip();
 };
 UI.battleChanged=function(){
  document.querySelector('.battle-signature')?.remove();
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
  const center=h('div',{class:'signature-center'},this.signatureMedallion(null,()=>this.openSignatureHouse()));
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
    if(skill)badge.append(h('span',{class:'signature-cost'},`${skill.cost} FOCUS`));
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
  dock.append(attack,center,defend);document.body.append(dock);
  Render.battleInset=this.mob.sheet.offsetHeight||0;this.updateChip();
 };
})();

const {test}=require('node:test'),assert=require('node:assert/strict'),{chromium}=require('playwright');
test('combat and menus reveal from the dock and never extend behind it to the screen edge',async()=>{
 const b=await chromium.launch({headless:true,executablePath:'/usr/bin/chromium',args:['--no-sandbox']});try{
 const p=await b.newPage({viewport:{width:390,height:844}}),errors=[];p.setDefaultTimeout(5000);p.on('pageerror',e=>errors.push(e.message));await p.goto(process.env.GAME_TEST_URL||'http://127.0.0.1:8778');
 await p.evaluate(()=>{UI.closeAll();newGame();const c=makeChar({name:'Alaric',house:G.house.name,status:'party',cls:'warrior'});G.mcId=G.founderId=c.id;G.party=[c.id];G.house.heroes=[c.id];G.house.heirloom=makeHeirloom();Game.enterWorld(false);UI.openSignatureHouse();});
 const drawer=await p.evaluate(()=>({transform:getComputedStyle(UI.mob.drawer).transform,animation:getComputedStyle(UI.mob.drawer).animationName,frames:UI.mob.drawer.getAnimations().flatMap(a=>a.effect.getKeyframes()).map(f=>f.transform||'none')}));assert.equal(drawer.transform,'none');assert.equal(drawer.animation,'signature-tray-reveal');assert.ok(drawer.frames.every(f=>f==='none'));
 await p.evaluate(()=>{UI.closeDrawer();UI.openHere();});assert.equal(await p.evaluate(()=>getComputedStyle(document.querySelector('.modal')).animationName),'signature-tray-reveal');await p.evaluate(()=>{UI.closeAll();Battle.start({enemies:[{type:'bandit',lvl:3},{type:'wolf',lvl:2}],hold:true,noResolve:true});Battle.cur=Battle.units.find(u=>u.charId===G.mcId);Battle.waiting=true;UI.battleChanged();});
 for(const size of [{width:390,height:844},{width:320,height:740},{width:844,height:390},{width:1280,height:900}]){
  await p.setViewportSize(size);await p.waitForTimeout(240);
  const r=await p.evaluate(()=>{const sheet=UI.mob.sheet,rect=sheet.getBoundingClientRect(),seal=document.querySelector('.battle-signature .signature-medallion').getBoundingClientRect(),canvas=document.querySelector('#view').getBoundingClientRect(),last=[...sheet.querySelectorAll('.signature-card:not([hidden])')].at(-1)?.getBoundingClientRect();return {bottom:rect.bottom,sealTop:seal.top,top:rect.top,inset:Render.battleInset,expectedInset:canvas.bottom-rect.top,edge:innerHeight,transform:getComputedStyle(sheet).transform,animation:getComputedStyle(sheet).animationName,actionsAboveSeal:!last||last.bottom<seal.top};});
  assert.ok(r.bottom<=r.sealTop+12&&r.bottom>=r.sealTop-12,JSON.stringify(r));assert.ok(r.bottom<r.edge-70);assert.ok(r.top>=0);assert.ok(Math.abs(r.inset-r.expectedInset)<2);assert.equal(r.actionsAboveSeal,true);assert.equal(r.transform,'none');assert.equal(r.animation,'signature-tray-reveal');await p.screenshot({path:`/tmp/tray-origin-${size.width}.png`});
 }
 await p.emulateMedia({reducedMotion:'reduce'});assert.equal(await p.evaluate(()=>getComputedStyle(UI.mob.sheet).animationName),'none');assert.deepEqual(errors,[]);
 }finally{await b.close();}
});

const {test}=require('node:test');const assert=require('node:assert/strict');const {chromium}=require('playwright');
test('Signature trays preserve world navigation and combat targeting at phone and desktop sizes',async()=>{
 const b=await chromium.launch({headless:true,executablePath:'/usr/bin/chromium',args:['--no-sandbox']});try{
 for(const width of [320,390,1280]){
 const p=await b.newPage({viewport:{width,height:844}}),errors=[];p.setDefaultTimeout(4000);p.on('pageerror',e=>errors.push(e.message));await p.goto(process.env.GAME_TEST_URL||'http://127.0.0.1:8778');
 await p.evaluate(()=>{UI.closeAll();newGame();const c=makeChar({name:'Alaric',race:'human',house:G.house.name,status:'party',cls:'warrior'});G.mcId=G.founderId=c.id;G.party=[c.id];G.house.heroes=[c.id];G.house.heirloom=makeHeirloom();Game.enterWorld(false);});
 await p.locator('.world-signature .signature-medallion').click();
 assert.equal(await p.evaluate(()=>document.body.classList.contains('drawer-open')&&UI.houseTab==='court'),true);
 await p.locator('.world-signature').getByRole('button',{name:'View Leader',exact:true}).click();
 assert.equal(await p.locator('.modal-wrap').count(),1);
 await p.getByRole('button',{name:'Back to previous menu',exact:true}).click();
 assert.equal(await p.evaluate(()=>document.body.classList.contains('drawer-open')),true);
 await p.locator('.world-signature').getByRole('button',{name:'Close house menu',exact:true}).click();
 assert.equal(await p.evaluate(()=>document.body.classList.contains('drawer-open')),false);
 await p.getByRole('button',{name:'Open party',exact:true}).click();assert.equal(await p.evaluate(()=>UI.houseTab==='guard'&&document.body.classList.contains('drawer-open')),true);await p.evaluate(()=>{UI.closeDrawer();UI.closeAll();});
 await p.locator('.world-signature .signature-left').click();assert.equal(await p.locator('.signature-context').count(),1);await p.waitForTimeout(300);assert.equal(await p.evaluate(()=>{const tray=document.querySelector('.world-signature'),fab=tray.querySelector('button.signature-medallion'),r=fab.getBoundingClientRect(),m=document.querySelector('.signature-context .modal').getBoundingClientRect();return m.bottom<=r.top+12&&m.bottom>=r.top-12&&fab.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));}),true);await p.evaluate(()=>{document.body.classList.add('scene-open');});assert.equal(await p.locator('.world-signature').isVisible(),true);await p.evaluate(()=>{document.body.classList.remove('scene-open');UI.closeAll();});
 await p.evaluate(()=>{UI.closeAll();Living.stop();const t=G.world.map.tiles.find(t=>!isWater(t)&&!t.feature&&!G.world.map.tiles.some(f=>f.feature&&Math.hypot(f.x-t.x,f.y-t.y)<3));G.pos={x:t.x,y:t.y};G.ppos={...G.pos};UI.refresh();UI.openHere();});
 await p.locator('.world-signature').getByRole('button',{name:'Make Camp',exact:true}).click();
 assert.equal(await p.evaluate(()=>Campfire.open&&UI.modalStack.length===0),true);await p.evaluate(()=>Campfire.close());
 await p.evaluate(()=>UI.openHere());await p.locator('.world-signature').getByRole('button',{name:'Close menu',exact:true}).click();assert.equal(await p.locator('.modal-wrap').count(),0);
 await p.getByLabel('Map controls',{exact:true}).click();assert.equal(await p.locator('.hud-camera').getAttribute('open'),'');await p.getByLabel('Map controls',{exact:true}).click();
 await p.evaluate(()=>{Battle.start({enemies:[{type:'bandit',lvl:3},{type:'wolf',lvl:2}],hold:true,noResolve:true});Battle.cur=Battle.units.find(u=>u.charId===G.mcId);Battle.waiting=true;UI.battleChanged();});
 assert.equal(await p.locator('.battle-signature').count(),1);
 await p.locator('.battle-signature .signature-medallion').click();assert.equal(await p.evaluate(()=>document.body.classList.contains('drawer-open')),true);
 await p.locator('.battle-signature').getByRole('button',{name:'View Leader',exact:true}).click();await p.getByRole('button',{name:'Back to previous menu',exact:true}).click();
 await p.locator('.battle-signature').getByRole('button',{name:'Close house menu',exact:true}).click();
 await p.locator('.battle-signature .signature-left').click();assert.equal(await p.evaluate(()=>UI.targeting),'attack');
 await p.locator('.battle-signature .signature-left').click();assert.equal(await p.evaluate(()=>UI.targeting),null);
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);assert.deepEqual(errors,[]);await p.close();
 }
 }finally{await b.close();}
});

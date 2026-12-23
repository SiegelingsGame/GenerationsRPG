const {test}=require('node:test'),assert=require('node:assert/strict'),{chromium}=require('playwright');
test('city, church, nested pages and caves own the FAB until their activity ends',async()=>{
 const chrome=require('fs').existsSync('/usr/bin/chromium')?'/usr/bin/chromium':(require('fs').existsSync('/usr/local/bin/google-chrome')?'/usr/local/bin/google-chrome':undefined);
 const b=await chromium.launch({headless:true,...(chrome?{executablePath:chrome}:{}),args:['--no-sandbox']});try{
 for(const width of [390,1280]){
 const p=await b.newPage({viewport:{width,height:844}});p.setDefaultTimeout(5000);const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(process.env.GAME_TEST_URL||'http://127.0.0.1:8778');
 await p.evaluate(()=>{UI.closeAll();newGame();const c=makeChar({name:'Leader',house:G.house.name,status:'party'});G.mcId=G.founderId=c.id;G.party=[c.id];G.house.heroes=[c.id];G.house.heirloom=makeHeirloom();Game.enterWorld(false);const t=G.world.towns[0];G.pos={x:t.x,y:t.y};G.ppos={...G.pos};TownView.start(tileAt(t.x,t.y));});
 const tray=p.locator('.world-signature');
 assert.equal(await p.evaluate(()=>UI.signatureContext().kind),'city');assert.equal(await p.locator('.town-ui').isVisible(),false);await tray.locator('.signature-medallion').click();assert.equal(await p.locator('.town-ui').isVisible(),true);
 await p.getByRole('button',{name:'Market',exact:true}).click();assert.equal(await tray.getByRole('button',{name:'Buy · 25g',exact:true}).isEnabled(),true);
 const before=await p.evaluate(()=>G.house.potions);await tray.getByRole('button',{name:'Buy · 25g',exact:true}).click();assert.equal(await p.evaluate(()=>G.house.potions),before+1);
 await tray.getByRole('button',{name:'Back',exact:true}).click();assert.equal(await p.locator('.town-ui').isVisible(),true);
 await tray.getByRole('button',{name:'Leave city',exact:true}).click();assert.equal(await p.evaluate(()=>TownView.open),false);
 await p.evaluate(()=>{const t=Church.all()[0];G.pos={x:t.x,y:t.y};G.ppos={...G.pos};ChurchView.start(t);});assert.equal(await p.evaluate(()=>UI.signatureContext().kind),'church');await tray.locator('.signature-medallion').click();assert.equal(await p.locator('.churchview .camp-ui').isVisible(),false);await tray.locator('.signature-medallion').click();await tray.getByRole('button',{name:'Leave church',exact:true}).click();
 await p.evaluate(()=>{const t=G.world.map.tiles.find(t=>isLand(t)&&!t.feature);t.feature='cave';t.depth=3;Crawl.start(t);Crawl.rooms=['treasure','spring','boss'];UI.closeAll();Crawl.room();});
 assert.equal(await p.evaluate(()=>UI.signatureContext().kind),'cave');const entry=await p.evaluate(()=>({i:Crawl.i,gold:G.house.gold,loot:Crawl.loot}));await tray.getByRole('button',{name:'Hide cave menu',exact:true}).click();
 assert.equal(await p.locator('.modal-wrap .modal').isVisible(),false);assert.deepEqual(await p.evaluate(()=>({i:Crawl.i,gold:G.house.gold,loot:Crawl.loot})),entry);
 await tray.locator('.signature-medallion').click();assert.equal(await p.locator('.modal-wrap .modal').isVisible(),true);
 // House is still accessible without throwing away the current room.
 await p.evaluate(()=>UI.openSignatureHouse());await tray.getByRole('button',{name:'View Leader',exact:true}).click();await tray.getByRole('button',{name:'Back',exact:true}).click();await tray.getByRole('button',{name:'Close house menu',exact:true}).click();assert.equal(await p.evaluate(()=>UI.signatureContext().kind),'cave');
 await tray.getByRole('button',{name:'Open it',exact:true}).click();assert.equal(await p.evaluate(()=>Crawl.i),1);assert.equal(await p.evaluate(()=>UI.signatureContext().kind),'cave');
 await p.screenshot({path:`/tmp/cave-context-${width}.png`});await p.locator('.modal-wrap').getByRole('button',{name:'Turn back',exact:true}).click();assert.equal(await p.evaluate(()=>Crawl.active),false);assert.equal(await p.evaluate(()=>UI.signatureContext()),null);
 const handoff=await p.evaluate(()=>{
  const t=G.world.map.tiles.find(t=>isLand(t)&&!t.feature);t.feature='cave';Crawl.start(t);UI.closeAll();Crawl.rooms=['fight','spring'];Crawl.i=0;Crawl.room();
  const original=Game.battle;let callback;Game.battle=(enemies,opts)=>callback=opts.after;
  try{UI.signatureContext().primary();callback({outcome:'victory'});}finally{Game.battle=original;}
  UI.modal(h('p',{},'A reward'),{title:'Reward'});const held=!Crawl.resume()&&Crawl.i===0;
  UI.closeAll();const continued=Crawl.resume()&&Crawl.i===1;
  const once=!Crawl.resume()&&Crawl.i===1;Crawl.leave();
  UI.showMarket();G.house.gold=0;UI.closeAll();UI.showMarket();UI.updateChip();const disabled=UI.mob.sigRight.disabled;
  UI.closeAll();return {held,continued,once,disabled};
 });assert.deepEqual(handoff,{held:true,continued:true,once:true,disabled:true});assert.deepEqual(errors,[]);await p.close();
 }
 }finally{await b.close();}
});

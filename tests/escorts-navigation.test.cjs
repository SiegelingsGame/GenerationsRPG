const {test}=require('node:test');const assert=require('node:assert/strict');const {chromium}=require('playwright');
test('escorts change destination, persist, and only pay once at physical town arrival; Back restores the Guard menu',async()=>{
 const b=await chromium.launch({headless:true,executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
 try{
 const p=await b.newPage({viewport:{width:390,height:844}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(process.env.GAME_TEST_URL||'http://127.0.0.1:8777');
 const initial=await p.evaluate(()=>{
  UI.closeAll();newGame();const mc=makeChar({name:'Captain',house:G.house.name,status:'party'});G.mcId=G.founderId=mc.id;G.party=[mc.id];G.house.heroes=[mc.id];G.house.heirloom=makeHeirloom();Game.enterWorld(false);LS.ensure();Living.ensure();
  for(let i=0;i<3;i++)G.party.push(makeChar({status:'party',house:G.house.name}).id);
  const town=Escort.destination();if(!town)throw Error('No reachable destination');const gold=G.house.gold;
  const accepted=Escort.accept({town,label:'Pilgrims',count:2,reward:{gold:45,prestige:2,xp:20}});
  const m=Escort.active()[0];return {accepted,gold,now:G.house.gold,slots:G.party.length,guests:Escort.guests().length,dest:Living.pendingResume.dest,town:{x:town.x,y:town.y},id:m.id};
 });
 assert.equal(initial.accepted,true);assert.equal(initial.now,initial.gold);assert.equal(initial.slots,4);assert.equal(initial.guests,2);assert.deepEqual(initial.dest,initial.town);
 const r=await p.evaluate(()=>{
  Living.stop();const id=Escort.active()[0].id;saveGame();loadGame();Game.enterWorld(false);
  const restored=Living.pendingResume?.dest.x===Escort.active()[0].x;
  const m=Escort.active()[0],town=G.world.towns[m.townIdx];const gold=G.house.gold;const tile=tileAt(town.x,town.y);
  Escort.arrive(tile);const noTeleport=G.house.gold===gold;
  Living.stop();G.pos={x:town.x,y:town.y};G.ppos={...G.pos};Escort.arrive(tile);
  const delivered=G.escorts.find(x=>x.id===id),guestsLeft=Escort.guests().length===0,npcs=delivered.npcs.every(id=>ch(id).status==='npc'&&ch(id).town===delivered.townIdx&&!ch(id).escortId);
  const reward=G.house.gold-gold;Escort.arrive(tile);const once=G.house.gold-gold===reward;UI.closeAll();
  saveGame();loadGame();Escort.arrive(tile);const reloadOnce=G.house.gold-gold===reward;
  UI.closeAll();UI.houseTab='guard';UI.openDrawer();return {restored,noTeleport,guestsLeft,npcs,reward,once,reloadOnce};
 });
 for(const key of ['restored','noTeleport','guestsLeft','npcs','once','reloadOnce'])assert.equal(r[key],true,key);assert.equal(r.reward,45);
 await p.locator('.hv-slot').first().click();
 await p.getByRole('button',{name:'Back to previous menu',exact:true}).click();
 assert.equal(await p.evaluate(()=>document.body.classList.contains('drawer-open')&&UI.houseTab==='guard'),true);
 await p.locator('.hv-slot').first().click();await p.locator('.modal-wrap').last().locator('button.close').click();
 assert.equal(await p.evaluate(()=>document.body.classList.contains('drawer-open')&&UI.houseTab==='guard'),true);
 assert.deepEqual(errors,[]);
 }finally{await b.close();}
});

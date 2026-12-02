const {test}=require('node:test');const assert=require('node:assert/strict');const {chromium}=require('playwright');
test('road events vary and interrupted interactions keep the original marker',async()=>{
 const b=await chromium.launch({headless:true,executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
 try{
  const p=await b.newPage({viewport:{width:390,height:844}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(process.env.GAME_TEST_URL||'http://127.0.0.1:8776');
  const variety=await p.evaluate(()=>{
   UI.closeAll();newGame();const mc=makeChar({house:G.house.name,status:'party'});G.mcId=G.founderId=mc.id;G.party=[mc.id];G.house.heroes=[mc.id];G.house.heirloom=makeHeirloom();Game.enterWorld(false);LS.ensure();Living.ensure();
   const tile=G.world.map.tiles.find(t=>t.type==='grass');G.world.roadHistory=[];const w=Events.weights(tile),total=Object.values(w).reduce((a,b)=>a+b,0);
   G.world.roadHistory=['trader','trader'];const repeated=Events.weights(tile).trader<w.trader*.1;G.world.roadHistory=[];
   const counts={};for(let i=0;i<4000;i++){const kind=Events.roll(tile).kind;counts[kind]=(counts[kind]||0)+1;}
   const all=['stranded','healer','pilgrims','waystone','herbs','courier','celebration','tracks'];
   for(const kind of all){Events.show({kind,tile});if(!UI.modalStack.length)throw Error('No event UI: '+kind);UI.closeAll();}
   Living.stop();return {merchantShare:w.trader/total,sampled:(counts.trader||0)/4000,all:all.every(k=>counts[k]>0),repeated};
  });
  assert.ok(variety.merchantShare<.05);assert.ok(variety.sampled<.08);assert.ok(variety.all&&variety.repeated);
  await p.evaluate(()=>{
   const dest=G.world.map.tiles.find(t=>Math.hypot(t.x-G.ppos.x,t.y-G.ppos.y)>4&&LS.path(G.ppos,t));Living.goPoint(dest);window.expectedGoal={...Living.dest};Events.show({kind:'herbs',tile:tileAt(G.pos.x,G.pos.y)});
  });
  await p.getByRole('button',{name:'Leave the plants undisturbed',exact:true}).click();
  await p.waitForFunction(()=>Living.moving);
  assert.equal(await p.evaluate(()=>Math.hypot(Living.dest.x-window.expectedGoal.x,Living.dest.y-window.expectedGoal.y)<.1),true);
  await p.evaluate(()=>{const town=G.world.towns.find(t=>!t.fallen&&LS.path(t,window.expectedGoal));if(!town)throw Error('No reachable town');G.pos={x:town.x,y:town.y};G.ppos={...G.pos};LocationPrompt.choose(tileAt(town.x,town.y),'pass');});
  await p.getByRole('button',{name:/^Keep travelling/}).click();await p.waitForFunction(()=>Living.moving);
  assert.equal(await p.evaluate(()=>Math.hypot(Living.dest.x-window.expectedGoal.x,Living.dest.y-window.expectedGoal.y)<.1),true);
  const choices=await p.evaluate(()=>{
    const kinds=['stranded','healer','pilgrims','waystone','herbs','courier','celebration'];
    const oldChance=R.chance;R.chance=()=>true;G.house.gold=10000;G.house.potions=10;
    for(const kind of kinds){Events.show({kind,tile:tileAt(G.pos.x,G.pos.y)});const buttons=document.querySelectorAll('.event .ev-opts button');buttons[['pilgrims','courier'].includes(kind)?1:0].click();UI.closeAll();}
    R.chance=oldChance;return {potions:G.house.potions,positiveGold:G.house.gold>=0};
  });
  assert.ok(choices.potions>=10&&choices.positiveGold);
  await p.waitForFunction(()=>Living.moving);
  await p.evaluate(()=>UI.openDrawer());
  assert.equal(await p.evaluate(()=>!Living.moving),true);
  await p.evaluate(()=>UI.closeDrawer());await p.waitForFunction(()=>Living.moving);
  await p.evaluate(()=>{Living.pauseForEncounter();Living.cancel();});
  assert.equal(await p.evaluate(()=>!Living.pendingResume&&!Living.suspended&&!Living.moving),true);
  assert.deepEqual(errors,[]);
 }finally{await b.close();}
});

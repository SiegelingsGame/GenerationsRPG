const {test}=require('node:test'),assert=require('node:assert/strict'),{chromium}=require('playwright');
test('selecting a scene interaction reveals its tray and the dock stays inside measured bounds',async()=>{
 const b=await chromium.launch({headless:true,executablePath:'/usr/bin/chromium',args:['--no-sandbox']});try{
 const p=await b.newPage({viewport:{width:390,height:844}}),errors=[];p.setDefaultTimeout(5000);p.on('pageerror',e=>errors.push(e.message));await p.goto(process.env.GAME_TEST_URL||'http://127.0.0.1:8778');
 await p.evaluate(()=>{UI.closeAll();newGame();const c=makeChar({name:'Leader',house:G.house.name,status:'party'}),comp=makeChar({name:'Companion',house:G.house.name,status:'party'});G.mcId=G.founderId=c.id;G.party=[c.id,comp.id];G.house.heroes=[c.id];G.house.heirloom=makeHeirloom();Game.enterWorld(false);Campfire.start();});
 const dock=p.locator('.world-signature');
 await dock.getByRole('button',{name:'Hide camp menu',exact:true}).click();await p.evaluate(()=>{Campfire.hit=()=>ch(G.party[1]);});await p.locator('.camp-canvas').click({position:{x:160,y:220}});assert.equal(await p.locator('.camp-ui').isVisible(),true);
 // Talking to someone a second time must also reopen the menu.
 await dock.getByRole('button',{name:'Hide camp menu',exact:true}).click();await p.locator('.camp-canvas').click({position:{x:160,y:220}});assert.equal(await p.locator('.camp-ui').isVisible(),true);await dock.getByRole('button',{name:'Break camp',exact:true}).click();
 await p.evaluate(()=>{const t=G.world.towns[0];G.pos={x:t.x,y:t.y};G.ppos={...G.pos};TownView.start(tileAt(t.x,t.y));window.scenePerson=makeChar({name:'Resident',town:0,status:'npc'});TownView.hit=()=>({person:window.scenePerson});});
 await dock.getByRole('button',{name:'Hide city menu',exact:true}).click();await p.locator('.town-canvas').click({position:{x:160,y:220}});assert.equal(await p.evaluate(()=>TownView.selected.name),'Resident');assert.equal(await p.locator('.town-ui').isVisible(),true);
 await dock.getByRole('button',{name:'Hide city menu',exact:true}).click();await p.evaluate(()=>{TownView.hit=()=>({kind:'market'});});await p.locator('.town-canvas').click({position:{x:160,y:220}});assert.equal(await p.locator('.modal-wrap .modal').isVisible(),true);await dock.getByRole('button',{name:'Back',exact:true}).click();assert.equal(await p.locator('.town-ui').isVisible(),true);
 await p.evaluate(()=>{UI.openSignatureHouse();UI.showChar(ch(G.mcId));});assert.equal(await p.locator('.modal-wrap .modal').isVisible(),true);assert.equal(await p.evaluate(()=>document.body.classList.contains('drawer-open')),false);await dock.getByRole('button',{name:'Back',exact:true}).click();assert.equal(await p.evaluate(()=>document.body.classList.contains('drawer-open')),true);await dock.getByRole('button',{name:'Close house menu',exact:true}).click();
 for(const viewport of [{width:320,height:740},{width:390,height:844},{width:844,height:390},{width:1280,height:900}]){
  await p.setViewportSize(viewport);await p.waitForTimeout(280);
  const r=await p.evaluate(()=>{const dock=document.querySelector('.world-signature'),svg=dock.querySelector('svg.signature-frame'),seal=dock.querySelector('button.signature-medallion'),s=seal.getBoundingClientRect(),d=dock.getBoundingClientRect(),left=dock.querySelector('.signature-left').getBoundingClientRect(),right=dock.querySelector('.signature-right').getBoundingClientRect();return {frames:dock.querySelectorAll('.signature-frame').length,frameWidth:svg.viewBox.baseVal.width,width:dock.clientWidth,inside:d.left>=0&&d.right<=innerWidth&&d.bottom<=innerHeight,centered:Math.abs(s.x+s.width/2-(d.x+d.width/2))<1,touch:left.height>=44&&right.height>=44&&left.width>=44&&right.width>=44,hit:seal.contains(document.elementFromPoint(s.x+s.width/2,s.y+s.height/2)),overflow:document.documentElement.scrollWidth>innerWidth};});
  assert.equal(r.frames,1);assert.equal(r.frameWidth,r.width);for(const k of ['inside','centered','touch','hit'])assert.equal(r[k],true,`${k} at ${viewport.width}`);assert.equal(r.overflow,false);await p.screenshot({path:`/tmp/polished-dock-${viewport.width}.png`});
 }
 assert.deepEqual(errors,[]);
 }finally{await b.close();}
});

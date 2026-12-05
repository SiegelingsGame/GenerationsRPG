const {test}=require('node:test');const assert=require('node:assert/strict');const {chromium}=require('playwright');
test('camp, town, shop and House trays remain above and attached to the FAB',async()=>{
 const b=await chromium.launch({headless:true,executablePath:'/usr/bin/chromium',args:['--no-sandbox']});try{
 for(const size of [{width:390,height:844},{width:1280,height:900},{width:844,height:390}]){
 const p=await b.newPage({viewport:size});p.setDefaultTimeout(5000);const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(process.env.GAME_TEST_URL||'http://127.0.0.1:8778');await p.evaluate(()=>{UI.closeAll();newGame();const c=makeChar({name:'Leader',house:G.house.name,status:'party'});G.mcId=G.founderId=c.id;G.party=[c.id];G.house.heroes=[c.id];G.house.heirloom=makeHeirloom();Game.enterWorld(false);Campfire.start();});
 const check=async(selector)=>{await p.waitForTimeout(260);const r=await p.evaluate(s=>{const panel=document.querySelector(s).getBoundingClientRect(),fab=document.querySelector('.world-signature .signature-medallion').getBoundingClientRect();return {above:panel.bottom<=fab.top+12&&panel.bottom>=fab.top-12,onscreen:panel.top>=0&&panel.bottom<innerHeight,centered:Math.abs(panel.x+panel.width/2-(fab.x+fab.width/2))<2};},selector);assert.deepEqual(r,{above:true,onscreen:true,centered:true},`${selector} ${size.width}`);};
 assert.equal(await p.locator('.camp-ui').isVisible(),false);await p.locator('.world-signature .signature-medallion').click();await check('.camp-ui');
 await p.locator('.world-signature').getByRole('button',{name:'Hide camp menu',exact:true}).click();
 assert.equal(await p.locator('.camp-ui').isVisible(),false);assert.equal(await p.evaluate(()=>Campfire.open),true);
 assert.equal(await p.locator('.world-signature .signature-left').getAttribute('aria-expanded'),'false');
 await p.screenshot({path:`/tmp/camp-collapsed-${size.width}.png`});
 await p.locator('.world-signature').getByRole('button',{name:'Show camp menu',exact:true}).click();assert.equal(await p.locator('.camp-ui').isVisible(),true);
 await p.screenshot({path:`/tmp/camp-tray-${size.width}.png`});await p.locator('.camp-ui').getByRole('button',{name:'House',exact:true}).click();await check('#drawer');assert.equal(await p.locator('.camp-ui').isVisible(),false);
 await p.locator('.world-signature').getByRole('button',{name:'Close house menu',exact:true}).click();assert.equal(await p.locator('.camp-ui').isVisible(),true);
 await p.locator('.world-signature').getByRole('button',{name:'Break camp',exact:true}).click();assert.equal(await p.evaluate(()=>Campfire.open),false);
 await p.evaluate(()=>{const t=G.world.towns[0];TownView.start(tileAt(t.x,t.y));});assert.equal(await p.locator('.town-ui').isVisible(),false);await p.locator('.world-signature .signature-medallion').click();await check('.town-ui');
 await p.getByRole('button',{name:'Market',exact:true}).click();await check('.modal-wrap .modal');assert.equal(await p.locator('.town-ui').isVisible(),false);
 await p.screenshot({path:`/tmp/scene-tray-${size.width}.png`});assert.deepEqual(errors,[]);await p.close();
 }
 }finally{await b.close();}
});

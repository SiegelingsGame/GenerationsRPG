const {test}=require('node:test'),assert=require('node:assert/strict'),{chromium}=require('playwright');
test('camp camera keeps companions above the rest tray and their click targets follow it',async()=>{
 const b=await chromium.launch({headless:true,executablePath:'/usr/bin/chromium',args:['--no-sandbox']});try{
 const p=await b.newPage({viewport:{width:390,height:844}}),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(process.env.GAME_TEST_URL||'http://127.0.0.1:8778');
 await p.evaluate(()=>{UI.closeAll();newGame();const c=makeChar({name:'Leader',house:G.house.name,status:'party'});G.mcId=G.founderId=c.id;G.party=[c.id];G.house.heroes=[c.id];G.house.heirloom=makeHeirloom();for(let i=0;i<3;i++)G.party.push(makeChar({name:'Ally '+i,house:G.house.name,status:'party'}).id);Game.enterWorld(false);Campfire.start();});
 const dock=p.locator('.world-signature');await dock.locator('.signature-medallion').click();
 for(const size of [{width:390,height:844},{width:844,height:390},{width:1280,height:900}]){
  await p.setViewportSize(size);await p.waitForTimeout(1000);
  const r=await p.evaluate(()=>{const rect=Campfire.cv.getBoundingClientRect(),top=Campfire.el.querySelector('.camp-ui').getBoundingClientRect().top-rect.top;return {offset:Campfire.cameraOffset,top,seats:Campfire.screenLayout().map(s=>({head:s.y-60*s.scY,feet:s.y+6,hit:Campfire.hit({clientX:s.x+rect.left,clientY:s.y-25*s.scY+rect.top})?.id===s.c.id}))};});
  assert.ok(r.offset<0);for(const s of r.seats){assert.ok(s.head>=20,JSON.stringify(r));assert.ok(s.feet<r.top,JSON.stringify(r));assert.equal(s.hit,true);}await p.screenshot({path:`/tmp/camp-camera-${size.width}.png`});
 }
 await dock.getByRole('button',{name:'Hide camp menu',exact:true}).click();await p.waitForTimeout(1000);assert.ok(Math.abs(await p.evaluate(()=>Campfire.cameraOffset))<1);
 await p.emulateMedia({reducedMotion:'reduce'});await dock.locator('.signature-medallion').click();await p.waitForTimeout(100);assert.ok(await p.evaluate(()=>Campfire.cameraOffset<0));assert.deepEqual(errors,[]);
 }finally{await b.close();}
});

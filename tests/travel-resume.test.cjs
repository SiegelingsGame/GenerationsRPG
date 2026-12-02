const {test}=require('node:test');const assert=require('node:assert/strict');const {chromium}=require('playwright');
test('combat preserves travel intent and resumes only after results; cancellation and defeat clear it',async()=>{
 const b=await chromium.launch({headless:true,executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
 try{
 const p=await b.newPage({viewport:{width:390,height:844}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(process.env.GAME_TEST_URL||'http://127.0.0.1:8775');
 const r=await p.evaluate(()=>{
  UI.closeAll();newGame();const c=makeChar({house:G.house.name,status:'party'});G.mcId=G.founderId=c.id;G.party=[c.id];G.house.heroes=[c.id];G.house.heirloom=makeHeirloom();Game.enterWorld(false);LS.ensure();Living.ensure();
  const start={...G.ppos};const dest=G.world.map.tiles.find(t=>Math.hypot(t.x-start.x,t.y-start.y)>3&&Math.hypot(t.x-start.x,t.y-start.y)<8&&LS.path(start,t));
  if(!dest)throw Error('No test route');
  Living.goPoint(dest);const goal={...Living.dest};LocationPrompt.pending={x:dest.x,y:dest.y,mode:'enter'};
  const chance=R.chance,roll=Events.roll,show=Events.show;let roadCaptured=false;
  const field=G.world.map.tiles.find(t=>!t.feature&&!isWater(t)&&!(G.world.doom.quest?.x===t.x&&G.world.doom.quest?.y===t.y));
  R.chance=()=>true;Events.roll=()=>({kind:'ambush',tile:field});Events.show=()=>{roadCaptured=!!Living.suspended&&!Living.moving;};Living.enterTile(field);R.chance=chance;Events.roll=roll;Events.show=show;
  const captured=roadCaptured&&!!Living.suspended&&!Living.moving;
  const originalStart=Battle.start,originalResults=UI.battleResults,originalTransition=FxLayer.playTransition,originalBegin=Battle.begin;
  let end,dismiss;Battle.start=opts=>{Battle.active=true;end=opts.onEnd;};Battle.begin=()=>{};FxLayer.playTransition=()=>{};UI.battleResults=(res,done)=>{dismiss=done;};
  Game.battle([],{kind:'wild',title:'Test ambush'});Battle.active=false;end({outcome:'victory'});
  const waitsForResults=!Living.moving&&!Living.pendingResume;dismiss();
  UI.modal('News');Living.resumeJourney();const waitsForNews=!!Living.pendingResume&&!Living.moving;UI.closeAll();
  let replanned=false;const oldPath=LS.path;LS.path=function(from,to){replanned=true;return oldPath.call(this,from,to);};Living.resumeJourney();LS.path=oldPath;
  const resumed=Living.moving&&Math.hypot(Living.dest.x-goal.x,Living.dest.y-goal.y)<.1&&LocationPrompt.pending?.mode==='enter'&&replanned;
  Living.pauseForEncounter();Game.battle([],{kind:'wild',title:'Defeat'});Battle.active=false;end({outcome:'defeat'});dismiss();const noDefeatResume=!Living.pendingResume&&!Living.moving;
  Living.goPoint(dest);const journey=Living.captureJourney();Living.stop();Living.pendingResume=journey;Living.cancel();const cancelled=!Living.pendingResume;
  Living.pendingResume=journey;Living.stop();const stopped=!Living.pendingResume;
  Living.pendingResume={...journey,leader:-1};Living.resumeJourney();const successionSafe=!Living.pendingResume&&!Living.moving;
  // Pursuit must not chase an enemy that was removed by the battle.
  Living.pendingResume={...journey,targetId:'gone'};Living.resumeJourney();const goneSafe=!Living.pendingResume;
  Battle.start=originalStart;UI.battleResults=originalResults;FxLayer.playTransition=originalTransition;Battle.begin=originalBegin;Battle.over=true;
  return {captured,waitsForResults,waitsForNews,resumed,noDefeatResume,cancelled,stopped,successionSafe,goneSafe};
 });
 for(const [name,value]of Object.entries(r))assert.equal(value,true,name);assert.deepEqual(errors,[]);
 }finally{await b.close();}
});

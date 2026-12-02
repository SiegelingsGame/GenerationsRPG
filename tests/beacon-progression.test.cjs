const {test}=require('node:test');const assert=require('node:assert/strict');const {chromium}=require('playwright');
test('seven escalating beacon trials persist across heirs, allow early attempts and never grant a free ward',async()=>{
 const b=await chromium.launch({headless:true,executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
 try{
 const p=await b.newPage({viewport:{width:390,height:844}}),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(process.env.GAME_TEST_URL||'http://127.0.0.1:8777');
 const r=await p.evaluate(()=>{
  UI.closeAll();newGame();const c=makeChar({house:G.house.name,status:'party'});G.mcId=G.founderId=c.id;G.party=[c.id];G.house.heroes=[c.id];G.house.heirloom=makeHeirloom();Game.enterWorld(false);const d=G.world.doom;d.wards=0;d.quest=null;newQuest();
  const levels=[],wardTypes=[];let complete;
  const oldBattle=Game.battle;let battles=0;
  Game.battle=(enemies,opts)=>{battles++;complete=opts.after;if(enemies.length<3)throw Error('No guardians');};
  for(let i=0;i<7;i++){
   const q=d.quest;wardTypes.push(q.type);const threat=beaconThreat(q);levels.push(threat.level);G.pos={x:q.x,y:q.y};G.ppos={...G.pos};Game.arrive();
   if(d.wards!==i)throw Error('Free ward');complete({outcome:'defeat'});if(d.wards!==i)throw Error('Defeat awarded ward');
   complete({outcome:'victory'});complete({outcome:'victory'});if(d.wards!==i+1)throw Error('Duplicate reward');
  }
  const seven=d.wards===7&&d.quest===null&&battles===7&&levels.every((l,i)=>!i||l>levels[i-1]);
  d.wards=6;const q={type:'beacon',place:'a test shrine'};G.house.generation=1;const early=beaconThreat(q);G.house.generation=3;const heir=beaconThreat(q);const stable=heir.baseLevel===early.baseLevel&&heir.level>=heir.baseLevel;
  const prep=heir.earlyPenalty<early.earlyPenalty;const sites=ensureBeaconSites().length>=1;
  Game.battle=oldBattle;return {seven,types:wardTypes.every(t=>t==='beacon'),stable,prep,sites,early:early.earlyPenalty>0};
 });for(const [k,v]of Object.entries(r))assert.equal(v,true,k);assert.deepEqual(errors,[]);
 }finally{await b.close();}
});

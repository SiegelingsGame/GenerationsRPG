const {test}=require('node:test');const assert=require('node:assert/strict');const {chromium}=require('playwright');
test('squires deploy, assist before their liege, remain targetable and share battle XP',async()=>{
 const b=await chromium.launch({headless:true,executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
 try{
  const p=await b.newPage({viewport:{width:390,height:844}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(process.env.GAME_TEST_URL||'http://127.0.0.1:8772');
  const setup=await p.evaluate(()=>{
   UI.closeAll();newGame();const mc=makeChar({name:'Liege',house:G.house.name,status:'party',cls:'warrior'});G.mcId=G.founderId=mc.id;G.house.heroes=[mc.id];G.house.heirloom=makeHeirloom();G.party=[mc.id];
   for(let i=0;i<3;i++)G.party.push(makeChar({status:'party',house:G.house.name}).id);
   const s=makeChar({name:'Squire',race:'human',status:'household',house:G.house.name,cls:'warrior',born:G.day-20*DAYS_PER_YEAR});s.squireOf=mc.id;s.hp=maxHp(s);mc.hp=maxHp(mc);Game.enterWorld(false);
   Battle.start({enemies:[{type:'troll',lvl:40}],hold:true});const sq=Battle.units.find(u=>u.charId===s.id),master=Battle.units.find(u=>u.charId===mc.id);
   // no manual controls or free-standing turn for an attached squire
   Battle.queue=[master];Battle.next();
   return {count:G.party.length,deployed:!!sq,linked:sq.masterUid===master.uid,position:sq.gx!==master.gx||sq.gy!==master.gy,waiting:Battle.waiting};
  });
  assert.deepEqual(setup,{count:4,deployed:true,linked:true,position:true,waiting:false});
  await p.waitForFunction(()=>Battle.waiting);
  const result=await p.evaluate(()=>{
   const master=Battle.cur,s=Battle.units.find(u=>u.squire),enemy=Battle.units.find(u=>u.side==='enemy');
   const assisted=Battle.log.some(x=>x.includes('Squire assists Liege')),hurt=enemy.hp<enemy.maxHp;
   s.hp=s.maxHp=1000;enemy.canTargetSquires=true;Battle.damage(enemy,s,100,false);const protectedDamage=1000-s.hp;
   master.alive=false;Battle.damage(enemy,s,100,false);const unprotectedDamage=1000-protectedDamage-s.hp;
   master.alive=true;Battle.cur=enemy;UI.targeting='attack';const targetable=UI.validTarget(s);UI.targeting=null;Battle.cur=master;
   Render.frame();const p=Render.unitScreen(s),v=Render.bview;const pick=Render.pickUnit({x:v.cx+(p.x-v.fx)*v.s,y:v.cy+(p.y-Render.unitAimLift(s)-v.fy)*v.s});
   const visible=Number.isFinite(p.x)&&Number.isFinite(p.y)&&!!pick;
   const c=ch(s.charId),before={xp:c.xp,level:c.level};const res=resolveBattle('victory',Battle);
   const xp=res.levels.some(x=>x.c.id===c.id)&&(c.xp!==before.xp||c.level>before.level);
   Battle.over=true;return {assisted,hurt,protectedDamage,unprotectedDamage,targetable,visible,xp};
  });
  assert.equal(result.assisted,true);assert.equal(result.hurt,true);assert.equal(result.protectedDamage,65);assert.equal(result.unprotectedDamage,100);assert.equal(result.targetable,true);assert.equal(result.visible,true);assert.equal(result.xp,true);
  await p.screenshot({path:'/tmp/squires-battle.png'});
  // Legacy party entries deploy only once; special cinematic parties stay explicit.
  const legacy=await p.evaluate(()=>{const s=Object.values(G.chars).find(c=>c.name==='Squire');G.party.push(s.id);s.status='party';Battle.start({enemies:[{type:'wolf',lvl:5}],hold:true});const units=Battle.units.filter(u=>u.charId===s.id);Battle.over=true;return {count:units.length,support:units[0]?.squire};});
  assert.deepEqual(legacy,{count:1,support:true});
  const healing=await p.evaluate(async()=>{
    Battle.over=false;const master=Battle.units.find(u=>u.charId===G.mcId),s=Battle.units.find(u=>u.squire);
    master.hp=Math.max(1,Math.round(master.maxHp*.3));const hp=master.hp;s.hp=s.maxHp;s.abilities=['mend'];s.focus=3;
    await new Promise(done=>Battle.assistSquires(master,done));
    const healed=master.hp>hp;
    master.alive=false;Battle.queue=[];G.house.retinue=0;Battle.next();
    const unbound=[Battle.cur,...Battle.queue].some(u=>u===s);Battle.over=true;
    return {healed,unbound};
  });
  assert.deepEqual(healing,{healed:true,unbound:true});
  const recruitment=await p.evaluate(()=>{
    Battle.active=false;UI.closeAll();const s=Object.values(G.chars).find(c=>c.name==='Squire');s.squireOf=null;s.status='household';G.party=G.party.filter(id=>id!==s.id);G.house.gold=10000;const count=G.party.length;Game.takeSquire(s);return {sameSlots:G.party.length===count,attached:s.squireOf===G.mcId,status:s.status};
  });
  assert.deepEqual(recruitment,{sameSlots:true,attached:true,status:'household'});
  await p.evaluate(()=>{UI.closeAll();Battle.start({enemies:[{type:'wolf',lvl:1}],hold:true,noResolve:true});const master=Battle.units.find(u=>u.charId===G.mcId),s=Battle.units.find(u=>u.squire),foe=Battle.units.find(u=>u.side==='enemy');master.alive=true;master.hp=master.maxHp;s.abilities=[];s.atk=100000;foe.hp=1;G.house.retinue=0;Battle.queue=[master];Battle.next();});
  await p.waitForFunction(()=>Battle.over);
  assert.equal(await p.evaluate(()=>Battle.waiting),false);
  assert.deepEqual(errors,[]);
 }finally{await b.close();}
});

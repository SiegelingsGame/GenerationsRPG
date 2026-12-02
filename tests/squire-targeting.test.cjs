const {test}=require('node:test');const assert=require('node:assert/strict');const {chromium}=require('playwright');
test('leader screens squires from ordinary enemies, assassins bypass, allies can support',async()=>{
 const b=await chromium.launch({headless:true,executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
 try{
  const p=await b.newPage({viewport:{width:390,height:844}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(process.env.GAME_TEST_URL||'http://127.0.0.1:8773');
  const r=await p.evaluate(()=>{
   UI.closeAll();newGame();const mc=makeChar({house:G.house.name,status:'party',cls:'warrior'});G.mcId=G.founderId=mc.id;G.house.heroes=[mc.id];G.house.heirloom=makeHeirloom();G.party=[mc.id];
   const child=makeChar({house:G.house.name,status:'household',race:'human',born:G.day-20*DAYS_PER_YEAR});child.squireOf=mc.id;
   Game.enterWorld(false);Battle.start({enemies:[{type:'bandit',lvl:1},{type:'assassin',lvl:1}],hold:true,noResolve:true});
   const master=Battle.units.find(u=>u.charId===mc.id),s=Battle.units.find(u=>u.squire),ordinary=Battle.units.find(u=>u.type==='bandit'),assassin=Battle.units.find(u=>u.type==='assassin');
   s.hp=s.maxHp=10000;master.hp=master.maxHp=10000;
   const ordinaryBlocked=!Battle.foesFor(ordinary).includes(s),assassinAllowed=Battle.foesFor(assassin).includes(s)&&assassin.canTargetSquires;
   Battle.damage(ordinary,s,100,false);const noDamage=s.hp===10000;
   ordinary.focus=3;Battle.useAbility(ordinary,'frostNova',s);const aoeBlocked=s.hp===10000;
   ordinary.focus=3;Battle.useAbility(ordinary,'firebolt',s);const spellRetargeted=s.hp===10000&&master.hp<10000;
   Battle.addTrap(ordinary,'caltrops',1);Battle.triggerTraps();const trapBlocked=s.hp===10000;
   Battle.cur=master;UI.targeting='potion';const allyPotion=UI.validTarget(s);UI.targeting='skill';UI.targetSkill='arcaneShield';const allyShield=UI.validTarget(s);
   Battle.cur=ordinary;UI.targeting='attack';const uiBlocked=!UI.validTarget(s);Battle.cur=assassin;const uiAssassin=UI.validTarget(s);UI.targeting=null;
   Battle.damage(assassin,s,100,false);const bypassDamaged=s.hp<10000;
   const before=s.hp;master.alive=false;const exposed=Battle.foesFor(ordinary).includes(s);Battle.damage(ordinary,s,100,false);const exposedDamage=before-s.hp===100;
   Battle.over=true;return {ordinaryBlocked,assassinAllowed,noDamage,aoeBlocked,spellRetargeted,trapBlocked,allyPotion,allyShield,uiBlocked,uiAssassin,bypassDamaged,exposed,exposedDamage};
  });
  for(const [name,value]of Object.entries(r))assert.equal(value,true,name);assert.deepEqual(errors,[]);
 }finally{await b.close();}
});

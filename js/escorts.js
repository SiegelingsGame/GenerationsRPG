// Temporary travelling guests. They never consume Guard slots or become combat units.
'use strict';
const Escort = {
 active(){return (G.escorts||[]).filter(m=>m.state==='active');},
 guests(){return this.active().flatMap(m=>m.npcs.map(ch).filter(c=>c?.alive));},
 destination(tile=G.ppos||G.pos,preferred){
  if(!LS.ensure())return null;
  return liveTowns().filter(t=>Math.hypot(t.x-(G.ppos||G.pos).x,t.y-(G.ppos||G.pos).y)>.75)
   .sort((a,b)=>(b.name===preferred)-(a.name===preferred)||Math.hypot(a.x-tile.x,a.y-tile.y)-Math.hypot(b.x-tile.x,b.y-tile.y))
   .find(t=>!!LS.path(G.ppos||G.pos,t))||null;
 },
 accept({town,label='Travellers',count=1,reward={gold:35,prestige:2,xp:20,prosperity:.3},agent=null}){
  if(!town||town.fallen||!LS.path(G.ppos||G.pos,town)){UI.toast('No safe route to that town is available.');return false;}
  if(this.active().length>=3){UI.toast('Deliver your current travelling guests before accepting more.');return false;}
  const id=`escort-${G.escortSeq=(G.escortSeq||0)+1}`;
  const npcs=Array.from({length:count},()=>{const c=makeChar({status:'escort',town:-1,house:null});c.escortId=id;return c.id;});
  const m={id,label,npcs,townIdx:G.world.towns.indexOf(town),townName:town.name,x:town.x,y:town.y,reward:{...reward},state:'active'};
  (G.escorts||(G.escorts=[])).push(m);
  if(agent){agent.dead=true;G.world.parties=G.world.parties.filter(a=>a!==agent);}
  UI.closeAll();UI.closeDrawer();Living.stop();
  this.navigate(m);
  Log.add(`${npcs.map(id=>ch(id).name).join(' and ')} join as travelling guests. Escort them to ${town.name}; rewards are paid on arrival.`,'good');
  UI.toast(`Escort accepted: travel to ${town.name}.`);saveGame();UI.refresh();return true;
 },
 navigate(m){
  if(!m||m.state!=='active')return;
  if(G.world.towns[m.townIdx]?.fallen){
    const next=this.destination();if(!next){UI.toast('No reachable town is available yet.');return;}
    m.townIdx=G.world.towns.indexOf(next);m.townName=next.name;m.x=next.x;m.y=next.y;
    Log.add(`Your guests need new shelter. Escort them to ${next.name}.`,'dim');
  }
  Living.stop();LocationPrompt.pending=null;
  Living.pendingResume={dest:{x:m.x,y:m.y},targetId:null,location:null,world:G.world,leader:G.mcId};
 },
 restore(){if(this.active().length&&!Living.moving&&(!Living.pendingResume||Living.pendingResume.world!==G.world))this.navigate(this.active()[0]);},
 arrive(t){
  if(t.feature!=='town'||Math.hypot((G.ppos||G.pos).x-t.x,(G.ppos||G.pos).y-t.y)>.75)return;
  const delivered=[];
  for(const m of this.active()){
   if(m.townIdx!==t.townIdx)continue;
   const town=G.world.towns[m.townIdx];if(!town||town.fallen){this.navigate(m);continue;}
   const people=m.npcs.map(ch).filter(c=>c?.alive);
   if(people.length!==m.npcs.length){m.state='failed';Log.add(`${m.label} did not all reach ${town.name}. The escort ends without a reward.`,'dim');for(const c of people){c.status='npc';c.town=t.townIdx;delete c.escortId;}continue;}
   // Mark complete before awarding anything: revisits and reloads cannot pay twice.
   m.state='delivered';m.deliveredDay=G.day;
   for(const c of people){c.status='npc';c.town=t.townIdx;delete c.escortId;G.party=G.party.filter(id=>id!==c.id);}
   G.house.gold+=m.reward.gold||0;G.house.prestige+=m.reward.prestige||0;addProsperity(m.reward.prosperity||0);
   if(m.reward.xp)for(const c of G.party.map(ch).filter(c=>c?.alive))gainXp(c,m.reward.xp);
   const thanks=`${people.map(c=>c.name).join(' and ')}: “Thank you for bringing us safely to ${town.name}!”`;
   Log.add(thanks,'good');
   const pay=m.noticeId?null:h('p',{class:'good'},`Reward: ${m.reward.gold||0} gold · ${m.reward.prestige||0} prestige · ${m.reward.xp||0} party XP`);
   delivered.push(h('p',{},thanks),pay);
   if(typeof Notices!=='undefined'&&m.noticeId)Notices.onEscortDelivered(m);
  }
  if(delivered.length){if(this.active().length)this.navigate(this.active()[0]);saveGame();UI.refresh();UI.modal([...delivered.filter(Boolean),act('Continue',()=>UI.closeModal())],{title:'Escort delivered'});}
 },
 panel(){
  const missions=this.active();if(!missions.length)return null;
  return h('section',{class:'escort-panel'},h('h4',{},'Travelling guests'),...missions.map(m=>h('div',{},
   h('b',{},`${m.npcs.map(ch).filter(Boolean).map(c=>c.name).join(', ')} → ${m.townName}`),
   h('small',{},`${m.reward.gold||0} gold · ${m.reward.prestige||0} prestige on delivery`),
   act(`Continue escort to ${m.townName}`,()=>{UI.closeAll();UI.closeDrawer();this.navigate(m);}),
   act('Release these guests',()=>{for(const c of m.npcs.map(ch).filter(Boolean)){c.status='npc';c.town=randomTownIdx();delete c.escortId;}m.state='cancelled';const route=Living.captureJourney();if(route&&Math.hypot(route.dest.x-m.x,route.dest.y-m.y)<.5)Living.stop();saveGame();UI.refresh();UI.toast('The escort ends without a reward.');}))));
 },
};

// Short road encounters: several choices, bounded costs, and an option to keep going.
'use strict';
Events.roadLesson = function (xp = 12) {
  for(const c of G.party.map(ch).filter(c=>c?.alive))gainXp(c,xp);
};
Events.roadFinish = function (text, days = 1) {
  if(days)advanceDays(days);
  this.done(text);
};
Events.ev_stranded = function(ev) {
  this.frame('stranded',ev.tile,'A Cart in the Mud','A wheel has sunk to its axle. A family struggles to free its cart before nightfall.',[
    act('Help lift the cart',()=>{const r=check('str',7+partyLevel());if(r.ok){G.house.prestige+=2;this.roadLesson(18);this.roadFinish(`${r.c.name} frees the cart. The family spreads word of your kindness.`,2);}else this.roadFinish('The wheel is freed after a long struggle. You lose three days, but no one is left behind.',3);},{sub:'Strength check · 2–3 days'}),
    act('Pay for repairs',()=>{G.house.gold-=15;G.house.prestige++;this.roadFinish('A grateful family can finish its journey.',1);},{sub:'15 gold · 1 day',disabled:G.house.gold<15}),
    act('Leave them with directions',()=>this.roadFinish('You point the family toward the nearest settlement.',0))]);
};
Events.ev_healer = function(ev) {
  this.frame('healer',ev.tile,'A Wayside Healer','A travelling herbalist tends an injured patrol. A few clean bandages could make all the difference.',[
    act('Offer a potion',()=>{G.house.potions--;G.house.prestige+=2;this.roadLesson(16);this.roadFinish('The patrol recovers. Your House earns their gratitude.');},{sub:'1 potion · 1 day',disabled:G.house.potions<1}),
    act('Learn field medicine',()=>{const r=check('wil',7+partyLevel());this.roadLesson(r.ok?24:8);if(r.ok)for(const c of G.party.map(ch).filter(c=>c?.alive))c.hp=Math.min(maxHp(c),c.hp+maxHp(c)*.12);this.roadFinish(r.ok?`${r.c.name} learns a useful dressing. The party tends its wounds.`:'You help gather supplies and learn a little from the healer.',2);},{sub:'Will check · 2 days'}),
    act('Wish them well',()=>this.roadFinish('You leave the healer to their work.',0))]);
};
Events.ev_pilgrims = function(ev) {
  const escortTown=Escort.destination(ev.tile);
  this.frame('pilgrims',ev.tile,'Pilgrims at a Crossroads','A small procession asks which road is safest. They offer a quiet prayer beneath your banner.',[
    act(escortTown?`Escort them to ${escortTown.name}`:'No reachable town for an escort',()=>Escort.accept({town:escortTown,label:'Pilgrims',count:2,reward:{gold:25,prestige:2,xp:20,prosperity:.3}}),{sub:'Travel there together · rewards on arrival',disabled:!escortTown}),
    act('Share a meal',()=>{G.house.gold-=8;for(const c of G.party.map(ch).filter(c=>c?.alive))c.hp=Math.min(maxHp(c),c.hp+maxHp(c)*.08);this.roadFinish('Food and conversation restore a little of the party’s strength.');},{sub:'8 gold · 1 day',disabled:G.house.gold<8}),
    act('Offer directions and continue',()=>this.roadFinish('The procession takes the safer fork.',0))]);
};
Events.ev_waystone = function(ev) {
  this.frame('waystone',ev.tile,'The Weathered Waystone','Old names and worn route markings cover a stone half hidden beside the path.',[
    act('Decipher the markings',()=>{const r=check('int',8+partyLevel());this.roadLesson(r.ok?28:10);if(r.ok)this.revealNearby(ev.tile);this.roadFinish(r.ok?`${r.c.name} uncovers an old route and marks a nearby discovery.`:'Most of the marks are lost, but studying them teaches you something.',2);},{sub:'Intelligence check · 2 days'}),
    act('Leave your House’s mark',()=>{this.roadLesson(8);this.roadFinish(`House ${G.house.name} leaves a sign for the next traveller.`);},{sub:'1 day · party experience'}),
    act('Keep walking',()=>this.roadFinish('The old waystone fades behind you.',0))]);
};
Events.ev_herbs = function(ev) {
  this.frame('herbs',ev.tile,'Wild Remedies','Bright medicinal plants grow where the road meets the wild. Some look dangerously similar to poisonous weeds.',[
    act('Gather carefully',()=>{const r=check('int',7+partyLevel());this.roadLesson(r.ok?18:8);if(r.ok)G.house.potions+=2;this.roadFinish(r.ok?`${r.c.name} prepares two useful remedies.`:'You discard the doubtful plants rather than risk poisoning anyone.',2);},{sub:'Intelligence check · 2 days · chance of 2 potions'}),
    act('Take only familiar plants',()=>{G.house.potions++;this.roadFinish('A slow, cautious search yields one potion.',3);},{sub:'3 days · 1 potion'}),
    act('Leave the plants undisturbed',()=>this.roadFinish('You continue along the road.',0))]);
};
Events.ev_courier = function(ev) {
  const escortTown=Escort.destination(ev.tile);
  this.frame('courier',ev.tile,'An Exhausted Courier','A messenger has lost the trail and fears missing an important meeting. Your scouts might find the missing route.',[
    act(escortTown?`Guide the courier to ${escortTown.name}`:'No reachable town for an escort',()=>Escort.accept({town:escortTown,label:'Courier',reward:{gold:45,prestige:1,xp:20}}),{sub:'Travels with you · paid on arrival',disabled:!escortTown}),
    act('Scout a route',()=>{const r=check('agi',8+partyLevel());this.roadLesson(r.ok?24:10);if(r.ok){G.house.gold+=35;G.house.prestige++;}this.roadFinish(r.ok?`${r.c.name} finds the trail. The courier pays 35 gold in thanks.`:'The trail proves difficult. You lose time but help the courier find their bearings.',2);},{sub:'Agility check · 2 days'}),
    act('Give them supplies',()=>{G.house.gold-=10;G.house.prestige++;this.roadFinish('The courier presses on with fresh supplies.');},{sub:'10 gold · 1 day',disabled:G.house.gold<10}),
    act('Point toward the nearest town',()=>this.roadFinish('The courier thanks you and hurries on.',0))]);
};
Events.ev_celebration = function(ev) {
  this.frame('celebration',ev.tile,'A Village Celebration','Fiddle music carries across the fields. Neighbours invite your dusty travellers to share their harvest table.',[
    act('Join the celebration',()=>{G.house.gold-=5;this.roadLesson(12);const party=G.party.map(ch).filter(c=>c?.alive);for(let i=1;i<party.length;i++)addBond(party[0],party[i],3);this.roadFinish('Stories and music bring your companions closer together.');},{sub:'5 gold · 1 day · stronger bonds',disabled:G.house.gold<5}),
    act('Sponsor the feast',()=>{G.house.gold-=30;G.house.prestige+=2;addProsperity(.4);this.roadFinish('The village raises a toast beneath your banner.');},{sub:'30 gold · 1 day · prestige',disabled:G.house.gold<30}),
    act('Salute them and continue',()=>this.roadFinish('The music follows you for a little while.',0))]);
};
Events.ev_tracks = function(ev) {
  this.frame('tracks',ev.tile,'Tracks beside the Road','Fresh claw marks cross the path. Something large dragged its prey into cover.',[
    act('Follow the tracks',()=>{UI.closeAll();Game.battle(buildEncounter(ev.tile,{count:2}),{kind:'wild',title:'A Hunt off the Road',after:res=>{if(res.outcome==='victory'){G.house.gold+=25;G.house.prestige++;Log.add('The hunt yields 25 gold in trophies.','good');}}});},{sub:'Optional battle · trophies',cls:'danger'}),
    act('Study them from a distance',()=>{this.roadLesson(15);this.roadFinish('Your scouts learn the signs and lead the party safely past.');},{sub:'1 day · party experience'}),
    act('Give them a wide berth',()=>this.roadFinish('You leave whatever made those tracks alone.',0))]);
};

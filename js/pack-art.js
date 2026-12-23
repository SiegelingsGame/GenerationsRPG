// Game-integrated art from the supplied packs; no runtime CDN dependency.
'use strict';
const PackArt = {
  images: {}, effects: [], reduced: window.matchMedia('(prefers-reduced-motion: reduce)'),
  load(key,path) { const image=new Image();image.src=path;this.images[key]=image;return image; },
  ready(key) { const im=this.images[key];return im?.complete && im.naturalWidth>0; },
  aimLift(u) {
    if (!u) return 30;
    const live=this.liveUnit(u)||u;
    if (typeof Render !== 'undefined' && Render.unitAimLift) return Render.unitAimLift(live);
    return Math.round(24 * (1.25 * (live.scale || 1)));
  },
  // Resolve the Battle unit that actually has gx/gy (cinematics may hold a stale ref).
  liveUnit(u) {
    if (!u) return null;
    if (typeof Battle !== 'undefined' && Battle.find && u.uid) {
      const found=Battle.find(u.uid);
      if (found && found.gx != null && found.gy != null) return found;
    }
    if (u.gx != null && u.gy != null) return u;
    if (typeof Battle !== 'undefined' && Battle.units && u.type) {
      const byType=Battle.units.find((x)=>x.type===u.type && x.gx!=null);
      if (byType) return byType;
    }
    return u;
  },
  gridPos(u) {
    const live=this.liveUnit(u);
    if (!live || live.gx == null || live.gy == null) return null;
    return { x: +live.gx, y: +live.gy };
  },
  emit(key,target,source=null,projectile=null) {
    const forgeKey={heal:'heal',shield:'shield-bubble',buff:'enhance'}[key];
    if(forgeKey&&ForgeFX.emit(forgeKey,target,source))return;
    if (!target || !PACK_EFFECTS[key]) return;
    const to=this.gridPos(target); if (!to || !Number.isFinite(to.x) || !Number.isFinite(to.y)) return;
    const from=source?this.gridPos(source):null;
    const t0=performance.now();
    this.effects.push({key,to,from:(from&&Number.isFinite(from.x))?from:null,projectile,t0,delay:projectile?240:0,toAim:this.aimLift(target),fromAim:source?this.aimLift(source):35});
    if(this.effects.length>40)this.effects.splice(0,this.effects.length-40);
  },
  damage(src,target,crit) {
    if(ForgeFX.attack(src,target,crit))return;
    const id=src?.vfxSkill;
    const spell={firebolt:['explosion','fire_proj'],frostNova:['sparkle','ice_proj'],smite:['critical','holy_proj'],dissonance:['music','wind_proj'],hexbolt:['sparkle','dark_proj'],soulfire:['explosion','dark_proj'],obliterate:['critical','dark_proj']}[id];
    if(spell)this.emit(spell[0],target,src,spell[1]);
    else if((src?.cls==='sorcerer'||src?.cls==='warlock')&&!id)this.emit('sparkle',target,src,'dark_proj');
    else this.emit(crit?'critical':'hit',target);
    if (typeof FxLayer !== 'undefined') FxLayer.emitAttack(src, target, crit);
  },
  frame(ctx,key,x,y,elapsed,size=90,loop=false,angle=0) {
    const info=PACK_EFFECTS[key];if(!info||!this.ready(key)||elapsed<0)return;
    const frame=this.reduced.matches?Math.floor(info.frames/2):Math.floor(elapsed*info.fps/1000);
    if(!loop&&frame>=info.frames)return;
    ctx.save();ctx.imageSmoothingEnabled=false;ctx.translate(x,y);ctx.rotate(angle);
    const w=size,h=size*info.h/info.w;
    ctx.drawImage(this.images[key],(frame%info.frames)*info.w,0,info.w,info.h,-w/2,-h/2,w,h);ctx.restore();
  },
  drawBattle(render) {
    const now=render.t,ctx=render.ctx;
    this.effects=this.effects.filter(f=>now-f.t0<f.delay+PACK_EFFECTS[f.key].frames/PACK_EFFECTS[f.key].fps*1000+80);
    for(const f of this.effects) {
      if (!f.to || !Number.isFinite(f.to.x) || !Number.isFinite(f.to.y)) continue;
      const elapsed=now-f.t0,to=render.biso(f.to.x,f.to.y);to.y-=(f.toAim||30);
      if (!Number.isFinite(to.x) || !Number.isFinite(to.y)) continue;
      if(f.projectile&&f.from&&elapsed>=0&&elapsed<f.delay&&!this.reduced.matches) {
        const from=render.biso(f.from.x,f.from.y);from.y-=(f.fromAim||35);
        if (Number.isFinite(from.x) && Number.isFinite(from.y)) {
          const k=elapsed/f.delay;this.frame(ctx,f.projectile,from.x+(to.x-from.x)*k,from.y+(to.y-from.y)*k,elapsed,65,true,Math.atan2(to.y-from.y,to.x-from.x));
        }
      }
      const size=f.size||(f.key==='explosion'?140:f.key==='lightning'?130:95);
      this.frame(ctx,f.key,to.x+(f.ox||0),to.y+(f.oy||0),elapsed-f.delay, size, !!f.loop);
    }
  },
  // Chained PackArt bursts for cinematic "god spells" — reuses the existing sprite sheet aggressively.
  godSpell(name, target, source=null) {
    const t=this.liveUnit(target)||target,s=source?this.liveUnit(source)||source:null;
    const toAim=this.aimLift(t),fromAim=s?this.aimLift(s):35;
    const giantBoost=(t&&(t.giant||(t.scale||1)>1.4))?1.35:1;
    const burst=(key,delay,extra={})=>{
      setTimeout(()=>{
        const liveT=this.liveUnit(t)||t;
        if(!liveT)return;
        const info=PACK_EFFECTS[key];if(!info)return;
        const base=this.gridPos(liveT); if(!base)return;
        const liveS=s?(this.liveUnit(s)||s):null;
        const from=liveS?this.gridPos(liveS):null;
        const t0=performance.now();
        this.effects.push({key,to:{x:base.x+(extra.dx||0),y:base.y+(extra.dy||0)},from,projectile:extra.projectile||null,t0,delay:extra.projectile?220:0,size:(extra.size||95)*giantBoost,ox:extra.ox,oy:extra.oy,loop:!!extra.loop,toAim,fromAim});
        if(this.effects.length>48)this.effects.splice(0,this.effects.length-48);
      },delay);
    };
    const shake=(ms,power)=>{if(typeof Render!=='undefined'&&Render.shake)Render.shake(ms,power);};
    const later=(ms,fn)=>setTimeout(fn,ms);
    // a short glow on the caster before the spell leaves their hands
    const charge=(key,size=70)=>{ if(!s)return; const from=this.gridPos(s); if(!from)return;
      this.effects.push({key,to:from,from:null,projectile:null,t0:performance.now(),delay:0,size,toAim:fromAim,charge:true}); };
    // Each spell reads as wind-up → travel → one big impact → (at most) one echo. Captions name the spell.
    if(name==='starfall'){
      charge('sparkle',60);
      burst('fire_proj',260,{projectile:'fire_proj',size:80});
      burst('explosion',500,{size:170}); later(500,()=>shake(380,7));
      burst('flame',760,{size:100});
    }else if(name==='solarSmite'){
      charge('sparkle',60);
      burst('lightning',320,{size:170}); later(340,()=>shake(320,6));
      burst('holy_proj',360,{size:110});
    }else if(name==='worldsong'){
      charge('music',90);
      burst('wind_proj',300,{projectile:'wind_proj',size:80});
      burst('sparkle',520,{size:120});
    }else if(name==='oathblade'){
      burst('critical',140,{size:150}); later(150,()=>shake(260,9));
    }else if(name==='voidCascade'){
      charge('dark_proj',90);
      burst('dark_proj',420,{projectile:'dark_proj',size:100});
      burst('explosion',640,{size:190}); later(640,()=>shake(600,11));
      burst('sparkle',900,{size:110});
    }else if(name==='unmaking'){
      // the one moment allowed to be loud: a long wind-up, then everything at once
      charge('dark_proj',130);
      later(500,()=>charge('lightning',150));
      burst('explosion',1100,{size:230}); later(1100,()=>shake(900,16));
      burst('explosion',1250,{dx:.6,size:150}); burst('explosion',1250,{dx:-.6,size:150});
    }else if(name==='timelineBreak'){
      burst('lightning',0,{size:170}); later(0,()=>shake(500,8));
      burst('shield',380,{size:150});
      burst('heal',760,{size:130});
    }else{
      burst('explosion',0,{size:140});
    }
  },
};
for(const key of Object.keys(PACK_EFFECTS))PackArt.load(key,`assets/packs/${key}.png`);
PackArt.load('props','assets/packs/props.png');PackArt.load('floor','assets/packs/wood-floor.png');

const WorldArt = {
  // Hash-based layouts never consume the simulation's RNG, and stay stable in saved worlds.
  hash(seed,n) {let h=Math.imul(seed^n,0x45d9f3b);h=Math.imul(h^(h>>>16),0x45d9f3b);return (h^(h>>>16))>>>0;},
  ensure() {
    if(!G?.world?.map)return;
    const world=G.world;
    if(world.seed==null)world.seed=R.int(1,2e9);
    if(!world.assetSites)world.assetSites={};
    for(const t of world.map.tiles) {
      if(!['town','estate','ruins','camp'].includes(t.feature))continue;
      const key=`${t.x},${t.y}`,seed=this.hash(world.seed||812,t.x*8191+t.y*131);
      if(!world.assetSites[key]) {
        const theme=['market','garden','scholars','homestead'][seed%4];
        const pool=t.feature==='ruins'?[5,6,7]:t.feature==='camp'?[0,1,7]:theme==='garden'?[4,7,4]:theme==='scholars'?[2,0,6]:[0,1,7,4];
        world.assetSites[key]={seed,theme,props:Array.from({length:3+seed%3},(_,i)=>({id:pool[this.hash(seed,i+1)%pool.length],dx:(i%2?1:-1)*(.48+(i%3)*.19),dy:-.3+Math.floor(i/2)*.35}))};
      }
    }
  },
  prop(ctx,id,x,y,size=24) {
    if(!PackArt.ready('props'))return;
    ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(PackArt.images.props,id*64,0,64,64,x-size/2,y-size,size,size);ctx.restore();
  },
  drawSite(render,t) {
    if(t.feature==='camp'||(t.feature==='shrine'&&t.lit)) {
      const p=render.iso(t.x,t.y,render.flat?0:t.h);
      PackArt.frame(render.ctx,'flame',p.x,p.y-(t.feature==='shrine'?30:9),render.t,30,true);
    }
    const plan=G.world.assetSites?.[`${t.x},${t.y}`];if(!plan)return;
    for(const prop of plan.props) {
      const p=render.iso(t.x+prop.dx,t.y+prop.dy,render.flat?0:t.h);
      this.prop(render.ctx,prop.id,p.x,p.y,28);
    }
  },
  roomPlan(kind,seed) {
    const layout=kind==='market'?[[6,40,100],[6,344,100],[7,112,64],[7,272,64],[0,84,156],[0,300,156],[4,40,216],[4,344,216]]:
      kind==='estate'?[[2,40,64],[2,112,64],[2,272,64],[2,344,64],[0,84,148],[1,104,184],[4,344,216],[6,40,216]]:
      [[0,84,98],[0,300,98],[1,60,136],[1,110,136],[1,276,136],[1,326,136],[6,56,56],[7,328,56],[4,344,216]];
    return layout.map(([id,x,y],i)=>({id,x:x+(this.hash(seed,i)%3-1)*5,y:y+(this.hash(seed,i+20)%3-1)*4}));
  },
  room(kind,seed) {
    const cv=h('canvas',{width:384,height:240,class:'generated-room',role:'img','aria-label':`Generated ${kind} interior`});
    const draw=()=>{
      const c=cv.getContext('2d');c.imageSmoothingEnabled=false;
      if(kind==='market') this.drawMarketRoom(c,seed);
      else if(kind==='estate') this.drawEstateRoom(c,seed);
      else this.drawTavernRoom(c,seed);
    };
    draw();return cv;
  },
  drawTavernRoom(c,seed) {
    c.fillStyle='#3a2418';c.fillRect(0,0,384,240);
    c.fillStyle='#5a3824';c.fillRect(12,28,360,200);
    c.fillStyle='#2a1c14';c.fillRect(0,0,384,28);c.fillRect(0,0,12,240);c.fillRect(372,0,12,240);
    c.fillStyle='rgba(255,170,70,0.18)';c.beginPath();c.ellipse(192,150,120,70,0,0,Math.PI*2);c.fill();
    const tables=[[78,150],[192,168],[300,150]];
    for(const [x,y] of tables){
      c.fillStyle='#6b4228';c.fillRect(x-36,y-10,72,22);
      c.fillStyle='#c9a15a';c.fillRect(x-28,y-16,10,8);c.fillRect(x+16,y-16,10,8);
      c.fillStyle='#8a5a32';c.fillRect(x-30,y+12,8,16);c.fillRect(x+22,y+12,8,16);
    }
    c.fillStyle='#4a2818';c.fillRect(150,196,84,28);
    c.fillStyle='#f2ead8';c.font='12px Georgia';c.textAlign='center';c.fillText('Tavern common room',192,18);
  },
  drawMarketRoom(c,seed) {
    c.fillStyle='#2c3328';c.fillRect(0,0,384,240);
    c.fillStyle='#3e4a38';c.fillRect(12,28,360,200);
    c.fillStyle='#243028';c.fillRect(0,0,384,28);c.fillRect(0,0,12,240);c.fillRect(372,0,12,240);
    c.fillStyle='#6b4a2a';c.fillRect(36,118,312,54);
    c.fillStyle='#8a6238';c.fillRect(36,108,312,14);
    const bottles=['#7ec8a0','#d8c06a','#c45a4a','#7aa0d8','#e8e0c8','#b07ad0'];
    for(let i=0;i<6;i++){
      const x=58+i*48;
      c.fillStyle=bottles[i];c.fillRect(x,78,16,30);
      c.fillStyle='#f2ead8';c.fillRect(x+4,70,8,10);
    }
    c.fillStyle='#c4a46a';c.fillRect(70,132,40,22);c.fillRect(170,136,52,18);c.fillRect(270,130,46,24);
    c.fillStyle='#f2ead8';c.font='12px Georgia';c.textAlign='center';c.fillText('Potion stall',192,18);
  },
  drawEstateRoom(c,seed) {
    c.fillStyle='#2a2430';c.fillRect(0,0,384,240);
    c.fillStyle='#3a3344';c.fillRect(12,28,360,200);
    c.fillStyle='#1c1822';c.fillRect(0,0,384,28);c.fillRect(0,0,12,240);c.fillRect(372,0,12,240);
    c.fillStyle='#5a4630';c.fillRect(28,70,70,120);
    c.fillStyle=(G.house&&G.house.color)||'#8b1e2d';c.fillRect(42,82,42,54);
    c.fillStyle='#6a5040';c.fillRect(250,150,90,28);
    c.fillStyle='#8a6a48';c.fillRect(262,128,66,24);
    c.fillStyle='#3a2a22';c.fillRect(168,168,48,40);
    c.fillStyle='rgba(255,140,60,0.55)';c.fillRect(176,176,32,22);
    c.fillStyle='#f2ead8';c.font='12px Georgia';c.textAlign='center';c.fillText('House hall',192,18);
  },
  seedHere() {const t=tileAt(G.pos.x,G.pos.y);return this.hash(G.world.seed||812,t.x*8191+t.y*131);},
};

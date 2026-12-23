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
    const tall=kind==='estate';
    const cv=h('canvas',{width:384,height:tall?460:240,class:'generated-room'+(tall?' estate-hall':''),role:'img','aria-label':`Generated ${kind} interior`});
    const draw=()=>{
      const c=cv.getContext('2d');c.imageSmoothingEnabled=false;
      if(kind==='market') this.drawMarketRoom(c,seed);
      else if(kind==='estate') this.drawEstateRoom(c,seed);
      else this.drawTavernRoom(c,seed);
    };
    draw();return cv;
  },
  drawTavernRoom(c,seed) {
    const wall=c.createLinearGradient(0,28,0,228);
    wall.addColorStop(0,'#4a2e1c');wall.addColorStop(1,'#2a1a12');
    c.fillStyle='#1a100c';c.fillRect(0,0,384,240);
    c.fillStyle=wall;c.fillRect(18,36,348,176);
    c.fillStyle='#3a2418';c.beginPath();c.moveTo(18,212);c.lineTo(366,212);c.lineTo(384,240);c.lineTo(0,240);c.closePath();c.fill();
    c.strokeStyle='rgba(90,58,32,0.55)';c.lineWidth=1;
    for(let y=46;y<208;y+=14){c.beginPath();c.moveTo(22,y);c.lineTo(362,y);c.stroke();}
    c.fillStyle='#24160f';c.fillRect(0,0,384,32);c.fillRect(0,0,18,240);c.fillRect(366,0,18,240);
    c.fillStyle='#5a3820';c.fillRect(28,40,8,168);c.fillRect(348,40,8,168);
    const lamp=(x,y)=>{
      const g=c.createRadialGradient(x,y,4,x,y,54);
      g.addColorStop(0,'rgba(255,196,96,0.55)');g.addColorStop(1,'rgba(255,150,40,0)');
      c.fillStyle=g;c.beginPath();c.arc(x,y,54,0,Math.PI*2);c.fill();
      c.fillStyle='#c9a15a';c.fillRect(x-3,y-18,6,12);
      c.fillStyle='#f0c56a';c.beginPath();c.ellipse(x,y,7,9,0,0,Math.PI*2);c.fill();
    };
    lamp(92,62);lamp(192,54);lamp(292,62);
    const table=(x,y,w)=>{
      c.fillStyle='rgba(0,0,0,0.28)';c.beginPath();c.ellipse(x,y+18,w*0.48,8,0,0,Math.PI*2);c.fill();
      c.fillStyle='#7a4a28';c.beginPath();c.ellipse(x,y,w/2,12,0,0,Math.PI*2);c.fill();
      c.fillStyle='#9a6234';c.beginPath();c.ellipse(x,y-3,w/2-4,9,0,0,Math.PI*2);c.fill();
      c.fillStyle='#5a341c';c.fillRect(x-w/2+8,y+8,7,16);c.fillRect(x+w/2-15,y+8,7,16);
      c.fillStyle='#d8b56a';c.fillRect(x-16,y-10,9,7);c.fillRect(x+8,y-9,9,7);
    };
    table(86,158,78);table(192,176,92);table(300,156,78);
    c.fillStyle='#3a2416';c.fillRect(156,196,72,28);
    c.fillStyle='#6b4224';c.fillRect(160,200,64,8);
    c.fillStyle='#4a2c18';c.fillRect(42,168,28,36);c.fillRect(314,170,26,34);
    c.fillStyle='#f2ead8';c.font='12px Georgia';c.textAlign='center';c.fillText('Tavern common room',192,20);
  },
  drawMarketRoom(c,seed) {
    c.fillStyle='#1a2218';c.fillRect(0,0,384,240);
    const wall=c.createLinearGradient(0,32,0,220);
    wall.addColorStop(0,'#3a4a34');wall.addColorStop(1,'#243028');
    c.fillStyle=wall;c.fillRect(16,34,352,178);
    c.fillStyle='#2c3828';c.beginPath();c.moveTo(16,212);c.lineTo(368,212);c.lineTo(384,240);c.lineTo(0,240);c.closePath();c.fill();
    c.fillStyle='#1c2418';c.fillRect(0,0,384,30);c.fillRect(0,0,16,240);c.fillRect(368,0,16,240);
    c.fillStyle='#8c2f2a';c.beginPath();c.moveTo(28,48);c.lineTo(356,48);c.lineTo(340,78);c.lineTo(44,78);c.closePath();c.fill();
    c.fillStyle='#c45a4a';c.fillRect(36,48,312,8);
    for(let i=0;i<7;i++){c.fillStyle=i%2?'#a33b32':'#8c2f2a';c.fillRect(44+i*44,56,22,18);}
    const glow=c.createRadialGradient(192,120,10,192,130,120);
    glow.addColorStop(0,'rgba(180,220,170,0.18)');glow.addColorStop(1,'rgba(0,0,0,0)');
    c.fillStyle=glow;c.fillRect(16,34,352,178);
    c.fillStyle='#6b4a2a';c.fillRect(40,128,304,58);
    c.fillStyle='#8a6238';c.fillRect(40,118,304,16);
    c.fillStyle='#5a3c22';c.fillRect(48,186,16,22);c.fillRect(320,186,16,22);
    const bottles=['#7ec8a0','#d8c06a','#c45a4a','#7aa0d8','#e8e0c8','#b07ad0'];
    for(let i=0;i<6;i++){
      const x=62+i*46;
      c.fillStyle='rgba(255,255,255,0.12)';c.fillRect(x-2,72,20,40);
      c.fillStyle=bottles[i];c.fillRect(x,80,16,30);
      c.fillStyle='rgba(255,255,255,0.45)';c.fillRect(x+3,84,4,16);
      c.fillStyle='#efe6d0';c.fillRect(x+4,72,8,10);
      c.fillStyle='#d8c8a0';c.fillRect(x+2,70,12,4);
    }
    c.fillStyle='#c4a46a';c.fillRect(64,142,46,24);c.fillRect(168,146,56,20);c.fillRect(262,140,50,26);
    c.fillStyle='#8a9a62';c.fillRect(70,136,18,8);c.fillRect(278,134,16,8);
    c.fillStyle='#f2ead8';c.font='12px Georgia';c.textAlign='center';c.fillText('Potion stall',192,20);
  },
  drawEstateRoom(c,seed) {
    const W=c.canvas.width,H=c.canvas.height;
    const sx=W/384,sy=H/460;
    c.save();c.scale(sx,sy);
    this.drawEstateHall(c,384,460,seed);
    c.restore();
  },
  drawEstateHall(c,W,H,seed) {
    const rng=(k)=>{const v=Math.sin((seed||812)*12.9898+k*78.233)*43758.5453;return v-Math.floor(v);};
    c.fillStyle='#0c0a10';c.fillRect(0,0,W,H);
    const hz=Math.round(H*0.38);
    const near=Math.round(W*0.18),far=Math.round(W*0.82);
    c.fillStyle='#161218';
    c.beginPath();c.moveTo(0,0);c.lineTo(W,0);c.lineTo(far,hz-Math.round(H*0.06));c.lineTo(near,hz-Math.round(H*0.06));c.closePath();c.fill();
    const back=c.createLinearGradient(0,hz-H*0.08,0,hz+H*0.05);
    back.addColorStop(0,'#3a3038');back.addColorStop(1,'#241c22');
    c.fillStyle=back;
    c.beginPath();c.moveTo(near,hz-Math.round(H*0.06));c.lineTo(far,hz-Math.round(H*0.06));c.lineTo(far,hz+Math.round(H*0.04));c.lineTo(near,hz+Math.round(H*0.04));c.closePath();c.fill();
    c.strokeStyle='rgba(18,12,14,0.45)';c.lineWidth=1;
    for(let row=0;row<7;row++){
      const y=hz-H*0.05+row*H*0.012;
      c.beginPath();c.moveTo(near+6,y);c.lineTo(far-6,y);c.stroke();
      for(let col=0;col<8;col++){
        const x=near+10+col*((far-near-16)/8)+(row%2)*8;
        c.beginPath();c.moveTo(x,y);c.lineTo(x,y+H*0.012);c.stroke();
      }
    }
    for(let i=0;i<6;i++){
      const y=H*0.028+i*H*0.016;
      c.fillStyle=i%2?'#3a2a1c':'#2c2016';
      c.beginPath();
      c.moveTo(W*0.05+i*W*0.016,y);c.lineTo(W*0.95-i*W*0.016,y);
      c.lineTo(W*0.93-i*W*0.016,y+Math.max(5,H*0.012));c.lineTo(W*0.07+i*W*0.016,y+Math.max(5,H*0.012));
      c.closePath();c.fill();
      c.strokeStyle='rgba(90,64,36,0.55)';c.lineWidth=1;
      c.beginPath();c.moveTo(W*0.08,y+2);c.lineTo(W*0.92,y+2);c.stroke();
    }
    const wall=(left)=>{
      c.fillStyle=left?'#3a3238':'#2c262c';
      c.beginPath();
      if(left){c.moveTo(0,H*0.07);c.lineTo(near,hz-Math.round(H*0.06));c.lineTo(near,H-H*0.04);c.lineTo(0,H);}
      else{c.moveTo(W,H*0.07);c.lineTo(far,hz-Math.round(H*0.06));c.lineTo(far,H-H*0.04);c.lineTo(W,H);}
      c.closePath();c.fill();
      c.strokeStyle='rgba(12,8,10,0.4)';c.lineWidth=1;
      for(let i=0;i<11;i++){
        const y=H*0.12+i*H*0.07;
        c.beginPath();c.moveTo(left?0:far,y);c.lineTo(left?near:W,y+H*0.01);c.stroke();
      }
    };
    wall(true);wall(false);
    const floor=c.createLinearGradient(0,hz+H*0.04,0,H);
    floor.addColorStop(0,'#4a3c32');floor.addColorStop(1,'#1a1410');
    c.fillStyle=floor;
    c.beginPath();c.moveTo(near,hz+H*0.04);c.lineTo(far,hz+H*0.04);c.lineTo(W,H);c.lineTo(0,H);c.closePath();c.fill();
    for(let row=0;row<9;row++){
      const y=hz+H*0.06+row*H*0.055;
      for(let col=0;col<8;col++){
        const x=W*0.04+col*W*0.12+(row%2)*W*0.04;
        c.fillStyle=rng(row*11+col)>0.5?'rgba(90,70,52,0.28)':'rgba(40,30,24,0.22)';
        c.fillRect(x,y,W*0.1,H*0.028);
      }
    }
    c.strokeStyle='rgba(90,74,58,0.4)';c.lineWidth=1;
    for(let i=0;i<13;i++){c.beginPath();c.moveTo(near+i*((far-near)/12),hz+H*0.04);c.lineTo(-W*0.08+i*(W*1.16/12),H);c.stroke();}
    const glass=(x,y,w,hgt,tint)=>{
      c.fillStyle='#2a2420';
      c.beginPath();c.moveTo(x-6,y+hgt+6);c.lineTo(x-6,y+w*0.42);c.arc(x+w/2,y+w*0.42,w/2+6,Math.PI,0);c.lineTo(x+w+6,y+hgt+6);c.closePath();c.fill();
      c.save();
      c.beginPath();c.moveTo(x,y+hgt);c.lineTo(x,y+w/2);c.arc(x+w/2,y+w/2,w/2,Math.PI,0);c.lineTo(x+w,y+hgt);c.closePath();c.clip();
      const cols=4,rows=6,cw=w/cols,rh=hgt/rows;
      const panes=['#c45a3a','#d4a24a','#3d6a8a','#6a3a58','#efe0b0'];
      for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
        c.fillStyle=panes[Math.floor(rng(i*9+j*5+tint)*panes.length)];
        c.globalAlpha=0.78+rng(i+j)*0.18;
        c.fillRect(x+i*cw,y+j*rh,cw,rh);
        c.globalAlpha=1;
        c.strokeStyle='#1a1410';c.lineWidth=1.2;c.strokeRect(x+i*cw,y+j*rh,cw,rh);
      }
      c.restore();
      c.strokeStyle='#c9a15a';c.lineWidth=2;
      c.beginPath();c.moveTo(x,y+hgt);c.lineTo(x,y+w/2);c.arc(x+w/2,y+w/2,w/2,Math.PI,0);c.lineTo(x+w,y+hgt);c.closePath();c.stroke();
      c.save();c.globalCompositeOperation='lighter';
      const shaft=c.createLinearGradient(x+w/2,y+hgt,x+w/2-10,H*0.72);
      shaft.addColorStop(0,'rgba(255,196,110,0.34)');shaft.addColorStop(1,'rgba(255,180,80,0)');
      c.fillStyle=shaft;c.beginPath();c.moveTo(x,y+hgt);c.lineTo(x+w,y+hgt);c.lineTo(x+w+W*0.08,H*0.7);c.lineTo(x-W*0.04,H*0.7);c.closePath();c.fill();
      c.restore();
    };
    glass(W*0.28,H*0.11,W*0.15,H*0.18,1);glass(W*0.57,H*0.11,W*0.15,H*0.18,4);
    const sideGlass=(x,y,w,hgt)=>{
      c.fillStyle='#241c18';c.fillRect(x-3,y-3,w+6,hgt+6);
      c.fillStyle='rgba(196,90,58,0.7)';c.fillRect(x,y,w*0.48,hgt*0.48);
      c.fillStyle='rgba(212,162,74,0.7)';c.fillRect(x+w*0.52,y,w*0.48,hgt*0.48);
      c.fillStyle='rgba(61,106,138,0.7)';c.fillRect(x,y+hgt*0.52,w*0.48,hgt*0.48);
      c.fillStyle='rgba(106,58,88,0.7)';c.fillRect(x+w*0.52,y+hgt*0.52,w*0.48,hgt*0.48);
      c.strokeStyle='#c9a15a';c.lineWidth=1.4;c.strokeRect(x,y,w,hgt);
    };
    sideGlass(W*0.05,H*0.26,W*0.09,H*0.14);sideGlass(W*0.86,H*0.26,W*0.09,H*0.14);
    const glow=c.createRadialGradient(W/2,H*0.52,16,W/2,H*0.56,W*0.42);
    glow.addColorStop(0,'rgba(255,150,60,0.38)');glow.addColorStop(1,'rgba(0,0,0,0)');
    c.fillStyle=glow;c.fillRect(W*0.1,H*0.30,W*0.8,H*0.52);
    const hearthX=W/2,hearthY=H*0.36;
    c.fillStyle='#5a5048';
    c.beginPath();c.moveTo(hearthX-W*0.15,hearthY+H*0.08);c.lineTo(hearthX-W*0.13,hearthY-H*0.08);c.lineTo(hearthX+W*0.13,hearthY-H*0.08);c.lineTo(hearthX+W*0.15,hearthY+H*0.08);c.closePath();c.fill();
    c.fillStyle='#2a2018';c.fillRect(hearthX-W*0.09,hearthY-H*0.05,W*0.18,H*0.12);
    c.fillStyle='#6a5848';c.fillRect(hearthX-W*0.16,hearthY-H*0.10,W*0.32,H*0.028);
    c.fillStyle='#3a2a1c';
    c.beginPath();c.ellipse(hearthX-W*0.03,hearthY+H*0.05,W*0.045,H*0.012, -0.3,0,Math.PI*2);c.fill();
    c.beginPath();c.ellipse(hearthX+W*0.03,hearthY+H*0.052,W*0.04,H*0.011,0.25,0,Math.PI*2);c.fill();
    const flame=(ox,oy,rw,rh,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(hearthX+ox-rw,hearthY+oy);c.quadraticCurveTo(hearthX+ox-rw*0.2,hearthY+oy-rh*0.55,hearthX+ox,hearthY+oy-rh);c.quadraticCurveTo(hearthX+ox+rw*0.3,hearthY+oy-rh*0.5,hearthX+ox+rw,hearthY+oy);c.closePath();c.fill();};
    flame(-W*0.02,H*0.055,W*0.045,H*0.09,'#d4541c');
    flame(W*0.015,H*0.055,W*0.035,H*0.075,'#ff9a3d');
    flame(0,H*0.05,W*0.02,H*0.055,'#ffe08a');
    const hearth=c.createRadialGradient(hearthX,hearthY+H*0.02,6,hearthX,hearthY+H*0.04,W*0.24);
    hearth.addColorStop(0,'rgba(255,170,70,0.55)');hearth.addColorStop(1,'rgba(255,120,40,0)');
    c.fillStyle=hearth;c.fillRect(hearthX-W*0.24,hearthY-H*0.12,W*0.48,H*0.28);
    c.fillStyle='#c9a15a';
    for(let i=0;i<7;i++){c.beginPath();c.arc(hearthX-W*0.06+i*W*0.02,hearthY+H*0.07,1.3,0,Math.PI*2);c.fill();}
    c.fillStyle='#5a4630';c.fillRect(W*0.475,H*0.075,W*0.018,H*0.13);
    c.fillStyle=(G.house&&G.house.color)||'#8b1e2d';
    c.beginPath();c.moveTo(W*0.50,H*0.09);c.quadraticCurveTo(W*0.60,H*0.11,W*0.68,H*0.125);c.quadraticCurveTo(W*0.60,H*0.16,W*0.50,H*0.20);c.closePath();c.fill();
    c.fillStyle='rgba(0,0,0,0.22)';
    c.beginPath();c.moveTo(W*0.50,H*0.12);c.quadraticCurveTo(W*0.58,H*0.14,W*0.64,H*0.15);c.lineTo(W*0.50,H*0.18);c.closePath();c.fill();
    c.fillStyle='#c9a15a';c.fillRect(W*0.50,H*0.098,W*0.16,H*0.012);
    c.fillStyle='#3a2c24';
    c.beginPath();c.moveTo(W*0.10,H*0.54);c.lineTo(W*0.24,H*0.51);c.lineTo(W*0.24,H*0.68);c.lineTo(W*0.08,H*0.72);c.closePath();c.fill();
    c.fillStyle='#6a4a30';c.fillRect(W*0.12,H*0.53,W*0.09,H*0.018);
    c.fillStyle='#6a5040';
    c.beginPath();c.moveTo(W*0.74,H*0.62);c.lineTo(W*0.92,H*0.66);c.lineTo(W*0.94,H*0.73);c.lineTo(W*0.72,H*0.70);c.closePath();c.fill();
    c.fillStyle='#8a6a48';
    c.beginPath();c.moveTo(W*0.76,H*0.57);c.lineTo(W*0.90,H*0.60);c.lineTo(W*0.90,H*0.65);c.lineTo(W*0.76,H*0.62);c.closePath();c.fill();
    c.fillStyle='#2a2218';
    c.beginPath();c.moveTo(W*0.38,H*0.74);c.lineTo(W*0.62,H*0.74);c.lineTo(W*0.66,H*0.80);c.lineTo(W*0.34,H*0.80);c.closePath();c.fill();
    const v=c.createRadialGradient(W/2,H*0.5,W*0.12,W/2,H*0.52,W*0.62);
    v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,0.42)');
    c.fillStyle=v;c.fillRect(0,0,W,H);
    c.fillStyle='#f2ead8';c.font=`${Math.max(13,Math.round(W/28))}px Georgia`;c.textAlign='center';c.fillText('House hall',W/2,H*0.055);
  },
  seedHere() {const t=tileAt(G.pos.x,G.pos.y);return this.hash(G.world.seed||812,t.x*8191+t.y*131);},
};

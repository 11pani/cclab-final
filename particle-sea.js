// An interactive point-cloud sea. Height waves are projected into a perspective grid.
// Clicks add expanding disturbances; short-lived ballistic particles make the splash.
(() => {
  const canvas=document.querySelector('#particle-sea');if(!canvas)return;
  const context=canvas.getContext('2d'),section=canvas.closest('section');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width=1000,height=440,running=!reduced,visible=false,frameHandle=0;
  let waves=[],splashes=[],lastDrag=0,dragging=false,hits=0,phase=0,lastTime=0;
  const pause=document.querySelector('#sea-pause');
  function resize(){const rect=canvas.getBoundingClientRect();width=Math.max(280,Math.min(1500,Math.round(rect.width)));height=Math.max(240,Math.round(rect.height));canvas.width=width;canvas.height=height;draw(performance.now(),true);}
  function hit(event,strength=1){
    const rect=canvas.getBoundingClientRect();
    const x=(event.clientX-rect.left)/rect.width*width,y=(event.clientY-rect.top)/rect.height*height;
    // The sea starts below the horizon; empty sky clicks create a wave at its edge.
    const surfaceY=Math.max(height*.23,Math.min(height*.95,y));
    waves.push({x,y:surfaceY,born:performance.now(),strength});if(waves.length>10)waves.shift();
    for(let i=0;i<48*strength;i++){const a=Math.random()*Math.PI*2,speed=25+Math.random()*100;splashes.push({x,y:surfaceY,vx:Math.cos(a)*speed,vy:-40-Math.random()*110,age:0,life:.6+Math.random()*.9,size:.7+Math.random()*1.6});}
    if(splashes.length>400)splashes.splice(0,splashes.length-400);
    hits++;canvas.dataset.impacts=String(hits);document.querySelector('.sea-interaction')?.classList.add('is-used');
    if(!running)draw(performance.now(),true);
  }
  function draw(now,single=false){
    const dt=Math.min(.04,lastTime?(now-lastTime)/1000:0);lastTime=now;
    if(running&&!single)phase+=dt;
    context.clearRect(0,0,width,height);
    const bg=context.createLinearGradient(0,0,0,height);bg.addColorStop(0,'#100d1a');bg.addColorStop(.42,'#171126');bg.addColorStop(1,'#0b111e');context.fillStyle=bg;context.fillRect(0,0,width,height);
    const horizon=height*.24;
    const halo=context.createRadialGradient(width*.52,horizon,0,width*.52,horizon,width*.49);halo.addColorStop(0,'#b2679a25');halo.addColorStop(.5,'#60416f12');halo.addColorStop(1,'#100d1a00');context.fillStyle=halo;context.fillRect(0,0,width,height);
    waves=waves.filter(w=>now-w.born<3400);
    const rows=52,columns=130;
    for(let row=0;row<rows;row++){
      const depth=row/(rows-1),perspective=.12+depth*1.3;
      const baseY=horizon+Math.pow(depth,1.9)*(height-horizon+25);
      for(let col=0;col<columns;col++){
        const u=col/(columns-1),x=width/2+(u-.5)*width*(.58+depth*.75);
        const worldX=(u-.5)*18,worldZ=depth*11;
        let lift=Math.sin(worldX*1.2+worldZ*1.7-phase*1.1)*7+Math.sin(worldX*2.3-worldZ*.8+phase*.75)*4;
        let energy=0;
        for(const wave of waves){const age=(now-wave.born)/1000;const dx=x-wave.x,dy=(baseY-wave.y)*1.35;const distance=Math.sqrt(dx*dx+dy*dy);const ring=distance-age*125;const envelope=Math.exp(-ring*ring/1600)*Math.exp(-age*.8);lift+=Math.sin(ring*.065)*envelope*30*wave.strength;energy+=envelope;}
        const y=baseY+lift*perspective;
        const gleam=.5+.5*Math.sin(worldX*.9+worldZ*1.4-phase*.5);
        const alpha=Math.min(1,.17+depth*.48+energy*.5);
        const isSilver=gleam>.8||energy>.3;
        context.fillStyle=isSilver?`rgba(203,210,232,${alpha})`:`rgba(${Math.round(139+gleam*58)},${Math.round(91+gleam*32)},${Math.round(162+gleam*39)},${alpha})`;
        const size=(.55+depth*1.35)*(energy>.25?1.25:1);
        context.fillRect(Math.round(x),Math.round(y),size,size);
      }
    }
    for(const splash of splashes){if(running&&!single){splash.age+=dt;splash.x+=splash.vx*dt;splash.y+=splash.vy*dt;splash.vy+=200*dt;}context.globalAlpha=Math.max(0,1-splash.age/splash.life);context.fillStyle='#e4b8d7';context.fillRect(splash.x,splash.y,splash.size,splash.size);}
    splashes=splashes.filter(s=>s.age<s.life);context.globalAlpha=1;
    if(running&&visible&&!single)frameHandle=requestAnimationFrame(draw);
  }
  function start(){cancelAnimationFrame(frameHandle);lastTime=0;if(running&&visible)frameHandle=requestAnimationFrame(draw);}
  canvas.addEventListener('pointerdown',event=>{dragging=true;hit(event);});
  canvas.addEventListener('pointermove',event=>{if(dragging&&performance.now()-lastDrag>110){lastDrag=performance.now();hit(event,.5);}});
  window.addEventListener('pointerup',()=>dragging=false);canvas.addEventListener('pointerleave',()=>dragging=false);
  canvas.addEventListener('keydown',event=>{if(event.code==='Space'||event.key==='Enter'){event.preventDefault();const r=canvas.getBoundingClientRect();hit({clientX:r.left+r.width/2,clientY:r.top+r.height*.65});}});
  pause.onclick=()=>{running=!running;pause.textContent=running?'PAUSE SEA':'RESUME SEA';pause.setAttribute('aria-pressed',String(!running));start();};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(frameHandle);else start();});
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;start();},{threshold:.05}).observe(section);
  new ResizeObserver(resize).observe(canvas);resize();
  if(reduced){pause.textContent='ANIMATE SEA';pause.setAttribute('aria-pressed','true');}
})();

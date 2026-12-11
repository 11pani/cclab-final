// Perspective projection of a point cloud: model coordinates -> rotated space -> screen.
// This renderer needs no external library or downloaded textures.
window.startParticleEye = function(overlay) {
  const stage=overlay.querySelector('.intro-stage');
  const canvas=document.createElement('canvas');
  canvas.className='particle-eye';canvas.setAttribute('aria-hidden','true');stage.prepend(canvas);
  const ctx=canvas.getContext('2d');
  let width=900,height=600,frame=0,stopped=false;
  canvas.width=width;canvas.height=height;
  const points=[],dust=[];
  let seed=812;
  const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  // The upper and lower eye surfaces curve in depth, like an open sculpted shell.
  for(let i=0;i<4300;i++){
    const u=random()*2-1,v=random()*2-1;
    const envelope=Math.pow(Math.max(0,1-u*u),.75);
    const x=u*285,y=v*envelope*108;
    const z=Math.sqrt(Math.max(0,1-u*u-v*v*.55))*48+(random()-.5)*12;
    const isIris=Math.hypot(x/88,y/102)<1;
    const isPupil=Math.hypot(x/30,y/68)<1;
    if(isPupil)continue;
    points.push({x,y,z:z+(isIris?38:0),iris:isIris,edge:Math.abs(v)>.88,size:.55+random()*1.8,phase:random()*6.28,scatterX:(random()-.5)*1300,scatterY:(random()-.5)*850,scatterZ:(random()-.5)*800});
  }
  // Concentric iris rings make the centre read as an eye rather than a sphere.
  for(let ring=0;ring<8;ring++)for(let j=0;j<125;j++){
    const angle=j/125*Math.PI*2,radius=33+ring*7;
    points.push({x:Math.cos(angle)*radius,y:Math.sin(angle)*radius*1.06,z:92-ring*3,iris:true,edge:ring===7,size:1+random(),phase:angle,scatterX:(random()-.5)*1200,scatterY:(random()-.5)*800,scatterZ:(random()-.5)*700});
  }
  for(let i=0;i<180;i++)dust.push({x:(random()-.5)*1300,y:(random()-.5)*800,z:random()*850,phase:random()*6.28});
  const started=performance.now();
  let pointerX=0,pointerY=0;
  const pointer=event=>{pointerX=(event.clientX/innerWidth-.5);pointerY=event.clientY/innerHeight-.5;};
  document.addEventListener('pointermove',pointer);
  function project(x,y,z,yaw,pitch){
    const rx=x*Math.cos(yaw)+z*Math.sin(yaw),rz=-x*Math.sin(yaw)+z*Math.cos(yaw);
    const ry=y*Math.cos(pitch)-rz*Math.sin(pitch),depth=y*Math.sin(pitch)+rz*Math.cos(pitch);
    const scale=650/(730-depth);
    return{x:width/2+rx*scale,y:height/2+ry*scale,scale,depth};
  }
  function draw(now){
    if(stopped||!overlay.isConnected||overlay.classList.contains('exit-phase')){stop();return;}
    const t=(now-started)/1000;
    ctx.clearRect(0,0,width,height);
    const glow=ctx.createRadialGradient(450,300,15,450,300,370);
    glow.addColorStop(0,'rgba(114,39,117,.16)');glow.addColorStop(1,'rgba(6,4,13,0)');
    ctx.fillStyle=glow;ctx.fillRect(0,0,width,height);
    const assemble=Math.max(0,1-Math.min(1,t/1.3));
    const burst=Math.max(0,Math.min(1,(t-3.05)/1.05));
    const spread=assemble*assemble+burst*burst;
    const yaw=Math.sin(t*.8)*.24+pointerX*.55+assemble*1.9;
    const pitch=Math.sin(t*.6)*.10+pointerY*.3;
    const blink=t>2.5&&t<2.85?Math.max(.05,Math.abs((t-2.675)/.175)):1;
    const rendered=[];
    for(const point of points){
      const x=point.x+point.scatterX*spread;
      const y=point.y*blink+point.scatterY*spread;
      const z=point.z+point.scatterZ*spread+Math.sin(t*1.8+point.phase)*3;
      const p=project(x,y,z,yaw,pitch);
      rendered.push({...p,point});
    }
    rendered.sort((a,b)=>a.depth-b.depth);
    ctx.globalCompositeOperation='lighter';
    const fade=Math.max(0,1-Math.max(0,t-3.6)*1.6);
    for(const p of rendered){
      const point=p.point,twinkle=.7+.3*Math.sin(t*2+point.phase);
      ctx.globalAlpha=(point.edge ? 1 : point.iris ? .95 : .65)*twinkle*fade;
      ctx.fillStyle=point.edge?'#f7c5e4':point.iris?(Math.sin(point.phase*4)>.3?'#d7efad':'#c576d7'):'#f293c7';
      const size=point.size*p.scale*(point.edge?1.8:1.5);
      ctx.fillRect(Math.round(p.x),Math.round(p.y),size,size);
    }
    for(const d of dust){const p=project(d.x, d.y+Math.sin(t*.3+d.phase)*12,d.z-450,yaw*.2,0);ctx.globalAlpha=.18*fade;ctx.fillStyle='#b993cf';ctx.fillRect(p.x,p.y,1.3*p.scale,1.3*p.scale);}
    ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
    // Sparse film grain changes slowly, without covering the eye in scanlines.
    if(frame%2===0){ctx.fillStyle='#f1d0ef';ctx.globalAlpha=.06;for(let i=0;i<160;i++)ctx.fillRect(random()*width,random()*height,1,1);ctx.globalAlpha=1;}
    frame++;requestAnimationFrame(draw);
  }
  function stop(){if(stopped)return;stopped=true;document.removeEventListener('pointermove',pointer);}
  requestAnimationFrame(draw);return stop;
};

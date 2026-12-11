// A silent introduction on every homepage load. SVG/CSS and projected particles.
(() => {
  let overlay=null,timers=[],previousFocus=null;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function end(){
    if(!overlay)return;
    timers.forEach(clearTimeout);timers=[];
    const closing=overlay;overlay=null;
    closing.classList.add('exit-phase');
    document.documentElement.classList.remove('pani-booting');
    previousFocus?.focus();
    setTimeout(()=>closing.remove(),550);
  }
  function start(){
    if(overlay)return;
    previousFocus=document.activeElement;
    document.documentElement.classList.add('pani-booting');
    overlay=document.createElement('section');
    overlay.className='pani-intro';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label','PANI PLAY opening animation');
    overlay.innerHTML=`<button class="intro-skip" type="button">SKIP INTRO ↗</button><div class="intro-stage"><svg class="intro-eye" viewBox="0 0 640 320" aria-hidden="true"><g class="eye-open"><path class="eye-lashes" d="M150 100 L132 71 M211 74 L201 40 M270 62 L268 25 M370 62 L372 25 M429 74 L439 40 M490 100 L508 71"/><path class="eye-shape" d="M44 160 L74 160 L74 137 L104 137 L104 114 L140 114 L140 92 L180 92 L180 75 L225 75 L225 62 L415 62 L415 75 L460 75 L460 92 L500 92 L500 114 L536 114 L536 137 L566 137 L566 160 L596 160 L566 160 L566 183 L536 183 L536 206 L500 206 L500 228 L460 228 L460 245 L415 245 L415 258 L225 258 L225 245 L180 245 L180 228 L140 228 L140 206 L104 206 L104 183 L74 183 L74 160 Z"/><g class="iris-track"><path class="iris" d="M280 76 L360 76 L360 92 L386 92 L386 119 L402 119 L402 201 L386 201 L386 228 L360 228 L360 244 L280 244 L280 228 L254 228 L254 201 L238 201 L238 119 L254 119 L254 92 L280 92 Z"/><path class="pupil" d="M303 97 L337 97 L337 117 L350 117 L350 203 L337 203 L337 223 L303 223 L303 203 L290 203 L290 117 L303 117 Z"/><path class="eye-spark" d="M270 105 H295 V130 H270 Z M352 186 H366 V200 H352 Z"/></g></g></svg><svg class="intro-wave" viewBox="0 0 640 180" aria-hidden="true"><path d="M0 90 H95 L118 90 L133 55 L150 125 L168 35 L190 145 L215 70 L235 108 L255 90 H288 L303 47 L320 135 L337 18 L355 163 L372 60 L390 108 L410 90 H445 L464 56 L484 123 L503 75 L518 90 H640"/></svg><div class="intro-particles" aria-hidden="true"></div><div class="intro-title">PANI<span>PLAY</span><small>EXPERIMENTS IN IMAGE & SOUND</small></div><span class="intro-under">SOMETHING IS WAKING UP.</span></div><span class="intro-counter">BOOT SEQUENCE / 001</span><span class="intro-corner">IMAGE → SOUND → PLAY</span>`;
    const particles=overlay.querySelector('.intro-particles');
    for(let i=0;i<28;i++){const p=document.createElement('i');const angle=i/28*Math.PI*2;const radius=120+(i%5)*26;p.style.cssText=`--dx:${Math.cos(angle)*radius}px;--dy:${Math.sin(angle)*radius*.65}px;--size:${4+(i%3)*4}px;--color:${i%3===0?'#dceda5':'#d87fb8'}`;particles.append(p);}
    document.body.append(overlay);
    const stopParticles=window.startParticleEye?.(overlay);
    if(stopParticles)timers.push(setTimeout(stopParticles,5500));
    const skip=overlay.querySelector('button');skip.onclick=end;skip.focus({preventScroll:true});
    timers.push(setTimeout(()=>overlay?.classList.add('wave-phase'),3100));
    timers.push(setTimeout(()=>overlay?.classList.add('title-phase'),4100));
    timers.push(setTimeout(end,5200));
  }
  document.addEventListener('pointermove',event=>{if(!overlay)return;overlay.style.setProperty('--eye-x',`${(event.clientX/innerWidth-.5)*30}px`);overlay.style.setProperty('--eye-y',`${(event.clientY/innerHeight-.5)*18}px`);});
  document.addEventListener('keydown',event=>{if(!overlay)return;if(event.key==='Escape'){event.preventDefault();end();}else if(event.key==='Tab'){event.preventDefault();overlay.querySelector('button').focus();}});
  const replay=document.createElement('button');replay.type='button';replay.className='intro-replay';replay.textContent='REPLAY INTRO';replay.onclick=start;document.querySelector('.preview-note')?.append(replay);
  if(!reduced)start();else document.documentElement.classList.remove('pani-booting');
})();

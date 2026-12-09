/* Interface demo only. Original coursework is not imported in this prototype. */
(() => {
  const canvas = document.querySelector('#screen');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: false });
  const W = canvas.width, H = canvas.height;
  const metallic = document.body.classList.contains('metallic');
  const names = ['WAVE GARDEN', 'ORBITAL', 'SOFT GRID', 'GHOST RADIO', 'PIXEL RAIN', 'MOON TIDE', 'STAR PORT', 'ODD SIGNAL'];
  const shortNames = ['WAVE', 'ORBIT', 'GRID', 'GHOST', 'RAIN', 'TIDE', 'STARS', 'ODD'];
  const keys = ['a','s','d','f','j','k','l',';'];
  const notes = [48, 50, 53, 55, 57, 60, 62, 65];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduced.matches, sound = false, patch = 0, seed = 42, time = 0;
  let tone = .45, motion = .4, chance = .25, impulse = 0;
  let pointer = { x: .5, y: .5, down: false };
  let audio, master, filter;
  const voices = new Set();
  const buttons = [];
  const status = text => { document.querySelector('#message').textContent = text; };
  function noise(n) { const x = Math.sin(n * 127.1 + seed * 17.17) * 43758.5453; return x - Math.floor(x); }
  function audioInit() {
    if (audio) return;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) throw new Error('Web Audio is unavailable');
    audio = new Audio();
    filter = audio.createBiquadFilter(); filter.type = 'lowpass';
    master = audio.createGain(); master.gain.value = .19;
    filter.connect(master); master.connect(audio.destination);
  }
  async function setSound() {
    try {
      audioInit();
      sound = !sound;
      if (sound) { await audio.resume(); master.gain.setTargetAtTime(.19, audio.currentTime, .03); }
      else { master.gain.setTargetAtTime(0, audio.currentTime, .03); for (const v of voices) release(v); }
      document.querySelector('#sound').setAttribute('aria-pressed', String(sound));
      document.querySelector('#sound').innerHTML = `<span class="power-icon">◉</span> SOUND ${sound ? 'ON' : 'OFF'}`;
      status(sound ? 'Touch a plate or play A S D F J K L ;' : 'Sound off. Keep playing the image.');
      if (sound) play(patch);
    } catch (e) { sound = false; status('Audio unavailable in this browser. Visuals still work.'); }
  }
  function play(index) {
    impulse = 1;
    if (!sound || !audio || document.hidden || voices.size >= 12) return;
    const now = audio.currentTime;
    const osc = audio.createOscillator(), gain = audio.createGain();
    osc.type = ['triangle','sine','square','sawtooth'][index % 4];
    const variation = Math.round((noise(index + time) - .5) * chance * 7);
    osc.frequency.value = 440 * 2 ** ((notes[index] + variation + Math.round(tone * 12) - 69) / 12);
    filter.frequency.setTargetAtTime(350 + tone * 6000, now, .03);
    gain.gain.setValueAtTime(0, now); gain.gain.linearRampToValueAtTime(.28, now + .012);
    gain.gain.exponentialRampToValueAtTime(.001, now + .6);
    osc.connect(gain); gain.connect(filter); osc.start(now); osc.stop(now + .65);
    const voice = { osc, gain, stopped: false }; voices.add(voice);
    osc.onended = () => { osc.disconnect(); gain.disconnect(); voices.delete(voice); };
  }
  function release(v) { if (v.stopped || !audio) return; v.stopped = true; const n = audio.currentTime; v.gain.gain.cancelScheduledValues(n); v.gain.gain.setTargetAtTime(.0001, n, .015); try { v.osc.stop(n + .08); } catch {} }
  function select(index, trigger = true) {
    patch = index;
    buttons.forEach((b, i) => { b.classList.toggle('active', i === patch); b.setAttribute('aria-pressed', String(i === patch)); });
    document.querySelector('#patch-label').textContent = `P${String(index + 1).padStart(2,'0')} / ${names[index]}`;
    document.querySelector('#mode-title').textContent = names[index];
    if (trigger) play(index);
    if (!trigger || paused) draw();
  }
  for (let i = 0; i < 35; i++) document.querySelector('.matrix').append(document.createElement('i'));
  names.forEach((name, i) => {
    const b = document.createElement('button'); b.className = 'plate';
    b.setAttribute('aria-label', `Play demo patch ${i+1}: ${name}`);
    b.innerHTML = `<span class="key-number">${String(i+1).padStart(2,'0')}</span><span class="key-name">${shortNames[i]}</span>`;
    b.addEventListener('click', () => select(i)); document.querySelector('#keys').append(b); buttons.push(b);
  });
  function updateControl(id, value) {
    const input = document.getElementById(id); input.value = Math.round(value * 100);
    input.closest('label').querySelector('.dial').style.setProperty('--angle', `${value * 270 - 135}deg`);
    document.getElementById(`${id}-value`).value = Math.round(value * 100);
    if (id === 'tone') { tone = value; if(audio) filter.frequency.setTargetAtTime(350 + tone * 6000, audio.currentTime, .03); }
    if (id === 'motion') motion = value;
    if (id === 'chance') chance = value;
    if (paused) draw();
  }
  ['tone','motion','chance'].forEach(id => {
    const input = document.getElementById(id);
    input.addEventListener('input', () => updateControl(id, Number(input.value) / 100));
    const dial = input.closest('label').querySelector('.dial'); let startY, startValue;
    dial.style.touchAction = 'none';
    dial.addEventListener('pointerdown', e => { e.preventDefault(); startY = e.clientY; startValue = Number(input.value); dial.setPointerCapture(e.pointerId); });
    dial.addEventListener('pointermove', e => { if (dial.hasPointerCapture(e.pointerId)) updateControl(id, Math.max(0, Math.min(1, (startValue + (startY-e.clientY) * .7) / 100))); });
    updateControl(id, Number(input.value)/100);
  });
  function pauseUI() { const b = document.querySelector('#pause'); b.textContent = paused ? 'RESUME' : 'PAUSE'; b.setAttribute('aria-pressed', String(paused)); }
  document.querySelector('#pause').onclick = () => { paused = !paused; pauseUI(); };
  document.querySelector('#sound').onclick = setSound;
  document.querySelector('#dice').onclick = () => { seed = crypto.getRandomValues(new Uint32Array(1))[0] % 10000; time = 0; updateControl('tone',noise(10)); updateControl('chance',noise(20)); updateControl('motion',.2+noise(30)*.6); select(Math.floor(noise(50)*8)); document.querySelector('#seed-label').textContent=`SEED ${String(seed).padStart(4,'0')}`; status(`New patch · Seed ${seed}. Reset returns to the original.`); draw(); };
  document.querySelector('#reset').onclick = () => { seed=42;time=0;pointer={x:.5,y:.5,down:false};updateControl('tone',.45);updateControl('motion',.4);updateControl('chance',.25);select(0);document.querySelector('#seed-label').textContent='SEED 0042';status('Original patch restored.');draw(); };
  addEventListener('keydown', e => { if(e.repeat || e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;const i=keys.indexOf(e.key.toLowerCase()); if(i>=0){e.preventDefault();select(i);buttons[i].classList.add('pressed');} });
  addEventListener('keyup', e => {const i=keys.indexOf(e.key.toLowerCase());if(i>=0)buttons[i].classList.remove('pressed');});
  addEventListener('blur',()=>buttons.forEach(b=>b.classList.remove('pressed')));
  document.addEventListener('visibilitychange',()=>{if(document.hidden) for(const v of voices)release(v);});
  reduced.addEventListener('change',()=>{paused=reduced.matches;pauseUI();});
  function point(e){const r=canvas.getBoundingClientRect();pointer.x=(e.clientX-r.left)/r.width;pointer.y=(e.clientY-r.top)/r.height;}
  canvas.addEventListener('pointerdown',e=>{point(e);pointer.down=true;canvas.setPointerCapture(e.pointerId);play(patch);document.querySelector('#screen-status').textContent='SIGNAL DISTURBED';if(paused)draw();});
  canvas.addEventListener('pointermove',e=>{point(e);if(pointer.down){impulse=.8;if(paused)draw();}});
  canvas.addEventListener('pointerup',()=>{pointer.down=false;document.querySelector('#screen-status').textContent='TOUCH THE SCREEN';});
  canvas.addEventListener('pointercancel',()=>{pointer.down=false;});
  function pixel(x,y,size=1){ctx.fillRect(Math.round(x),Math.round(y),size,size);}
  function draw(){
    const ink = metallic ? ['#f19ccf','#c2df88','#b9a2e7','#e4adca','#83c9d2','#ef88ba','#d1e891','#bc8ede'][patch] : '#292e27';
    ctx.fillStyle=metallic?'#171120':'#d3d2c4';ctx.fillRect(0,0,W,H);ctx.fillStyle=ink;
    const t=time, cx=W*(.5+(pointer.x-.5)*.14),cy=H*(.48+(pointer.y-.5)*.14);
    const mod=1+chance*2, press=pointer.down?1.4:1;
    // Sparse dither texture, rather than blur or glow, gives the screen its 1-bit feel.
    for(let y=8;y<H-18;y+=4)for(let x=8;x<W-8;x+=4){if(noise(x+y*W)>.977)pixel(x,y);}
    if(patch===0||patch===5){
      for(let j=0;j<19;j++){ctx.beginPath();for(let x=12;x<W-12;x+=2){const dist=(x-cx)/70;const y=28+j*8+Math.sin(x*.025*mod+t+j*.24)*((patch===5?15:32)*Math.exp(-dist*dist*.45)+6)*press+Math.cos(x*.06-j*.3+t*.5)*5;if(x===12)ctx.moveTo(x,Math.round(y));else ctx.lineTo(x,Math.round(y));}ctx.lineWidth=1;ctx.strokeStyle=metallic?['#ee99c4','#b79bdf','#9acfc9','#b8d47d'][Math.floor(j/5)]:ink;ctx.stroke();}
    }else if(patch===1||patch===7){
      for(let j=0;j<28;j++){const phase=j*.1+t*.3;for(let a=0;a<Math.PI*2;a+=.02){let r=22+j*2.1+(patch===7?Math.sin(a*5+phase)*12*mod:0);const x=cx+Math.cos(a)*r*Math.cos(phase),y=cy+Math.sin(a)*r*.7+Math.sin(phase)*20;pixel(x,y,j%7===0?2:1);}}
    }else if(patch===2){
      for(let y=15;y<200;y+=6)for(let x=15;x<370;x+=6){const d=Math.hypot(x-cx,y-cy);const wave=Math.sin(d*.055-t*2);pixel(x+Math.cos(t+d*.01)*wave*9*mod,y+wave*8, wave>.7?3:1);}
    }else if(patch===3){
      for(let j=0;j<6;j++){const radius=22+j*8;for(let a=0;a<6.28;a+=.025){const r=radius+Math.sin(a*3+t+j)*8;pixel(cx+Math.cos(a)*r,cy+Math.sin(a)*r,2);}}pixel(cx-14,cy-5,4);pixel(cx+10,cy-5,4);ctx.fillRect(cx-6,cy+10,12,2);
    }else if(patch===4){
      for(let i=0;i<150;i++){const x=noise(i)*W,y=(noise(i+300)*H+t*(8+noise(i+500)*24))%H;ctx.fillRect(Math.round(x),Math.round(y),1,2+noise(i+9)*7);}for(let j=0;j<7;j++){const r=20+j*12;for(let a=0;a<6.28;a+=.05)pixel(cx+Math.cos(a)*r,160+Math.sin(a)*r*.2,1);}
    }else if(patch===6){
      for(let i=0;i<180;i++){const z=(noise(i+1)*4+t*.25)%4+.1;const x=cx+(noise(i+400)-.5)*250/z,y=cy+(noise(i+700)-.5)*160/z;pixel(x,y,z<1?2:1);}ctx.strokeStyle=ink;ctx.strokeRect(156,82,72,44);
    }
    if(metallic){
      const colors=['#ee70ae','#99d9da','#b9e574','#af84cf'];
      // Small ordered color fragments echo printed glitch textures, without flashes.
      for(let y=26;y<186;y+=8)for(let x=14;x<W-14;x+=8){const n=noise(x*3+y*W);if(n>.972-chance*.022){ctx.fillStyle=colors[Math.floor(n*400)%4];ctx.fillRect(x,y,3+Math.floor(noise(y+x)*3),2);}}
      for(let i=0;i<4;i++){ctx.fillStyle=colors[i];ctx.fillRect(10+i*6,10,4,4);}
    }
    if(impulse>.04){ctx.strokeStyle=ink;ctx.strokeRect(5+impulse*8,5+impulse*6,W-10-impulse*16,H-10-impulse*12);}
    ctx.fillStyle=ink;for(let x=8;x<W-8;x+=4)pixel(x,H-6,1);
  }
  let last=0;function frame(now){const dt=Math.min((now-last)/1000,.05);last=now;if(!paused&&!document.hidden){time+=dt*(.2+motion*2);impulse*=.93;draw();}requestAnimationFrame(frame);}
  select(0,false);pauseUI();draw();requestAnimationFrame(frame);
})();

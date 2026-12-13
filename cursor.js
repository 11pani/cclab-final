// Fine-pointer enhancement only; touch devices and reduced-motion users keep native cursors.
(() => {
  if(!matchMedia('(pointer:fine)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const style=document.createElement('style');
  style.textContent=`html.pani-cursor,html.pani-cursor *{cursor:none!important}
.pani-pointer{position:fixed;left:-100px;top:-100px;z-index:20000;pointer-events:none;width:25px;height:25px;border:1px solid #e6a8d6;transform:translate(-50%,-50%);transform-origin:center;mix-blend-mode:difference;transition:width .15s,height .15s,border-color .15s}
.pani-pointer:before,.pani-pointer:after{content:'';position:absolute;background:#e6efb5}
.pani-pointer:before{width:5px;height:5px;left:50%;top:50%;transform:translate(-50%,-50%)}
.pani-pointer:after{width:3px;height:3px;right:-7px;top:-7px}
.pani-pointer.over-control{width:37px;height:37px;border-color:#d7ed9e}
.pani-pointer.pressed{border-color:#fff;scale:.8}
.pani-cursor-dust{position:fixed;z-index:19999;width:3px;height:3px;background:#cb7cac;pointer-events:none;animation:cursor-dissolve .45s steps(5) forwards}@keyframes cursor-dissolve{to{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.3)}}`;
  document.head.append(style);
  document.documentElement.classList.add('pani-cursor');
  const pointer=document.createElement('div');
    pointer.className='pani-pointer';
    pointer.setAttribute('aria-hidden','true');
  document.body.append(pointer);
  let lastDust=0;
  document.addEventListener('pointermove',e=>{const control=!!e.target.closest('a,button,input,select');
    pointer.classList.toggle('over-control',control);
    pointer.style.left=e.clientX+'px';
    pointer.style.top=e.clientY+'px';
    pointer.style.opacity='1';if(performance.now()-lastDust>40){lastDust=performance.now();const dust=document.createElement('i');dust.className='pani-cursor-dust';dust.style.cssText=`left:${e.clientX}px;top:${e.clientY}px;--dx:${Math.random()*18-9}px;--dy:${Math.random()*18-9}px`;
  document.body.append(dust);setTimeout(()=>dust.remove(),500);}});

  // Position stays in left/top. Scaling only changes the centred decoration.
  document.addEventListener('pointerdown',e=>{pointer.style.left=e.clientX+'px';
    pointer.style.top=e.clientY+'px';
    pointer.classList.add('pressed');});
document.addEventListener('pointerup',()=>pointer.classList.remove('pressed'));
  document.documentElement.addEventListener('pointerleave',()=>pointer.style.opacity='0');
})();

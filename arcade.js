(() => {
  const frame=document.querySelector('#arcade-game'),cover=document.querySelector('#arcade-cover');
  const restart=document.querySelector('#arcade-restart'),expand=document.querySelector('#arcade-expand'),status=document.querySelector('#arcade-status');
  let started=false;
  function control(paused){frame.contentWindow?.postMessage({type:'pani-control',paused,muted:paused},location.origin);}
  function start(){started=true;cover.hidden=true;frame.hidden=false;status.textContent='Loading game…';restart.disabled=true;expand.disabled=true;frame.src='sketches/assignment-07/index.html';}
  document.querySelector('#arcade-start').onclick=start;
  restart.onclick=start;
  expand.onclick=async()=>{try{await frame.requestFullscreen();frame.focus();}catch{status.textContent='Full screen is unavailable. Use the game page instead.';}};
  window.addEventListener('message',event=>{if(event.origin!==location.origin||event.source!==frame.contentWindow)return;if(event.data?.type==='pani-ready'){restart.disabled=false;expand.disabled=false;status.textContent='Click the screen to play · WASD to move';control(false);frame.focus();}if(event.data?.type==='pani-error')status.textContent='The game could not load. Try restarting.';});
  new IntersectionObserver(entries=>{if(started)control(!entries[0].isIntersecting);},{threshold:.1}).observe(frame);
  document.addEventListener('visibilitychange',()=>{if(started)control(document.hidden);});
})();

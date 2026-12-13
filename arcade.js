(() => {
  const games={
    kowakawa:{title:'KOWAKAWA こわかわ',url:'https://11pani.itch.io/kowakawa',src:'https://itch.io/embed-upload/21182679?color=ff9fc8'},
    'human-museum':{title:'HUMAN MUSEUM',url:'https://11pani.itch.io/human-museum',src:'https://itch.io/embed-upload/20646124?color=00197e'}
  };
  const dialog=document.querySelector('#game-player'),frame=document.querySelector('#arcade-game'),status=document.querySelector('#game-status');
  let selected,loadTimer;
  function load(){
    clearTimeout(loadTimer);status.textContent='Loading from itch.io…';frame.src=games[selected].src;
    loadTimer=setTimeout(()=>{status.textContent='Still loading? Open on itch.io above.';},20000);
  }
  document.querySelectorAll('[data-launch]').forEach(button=>button.addEventListener('click',()=>{
    selected=button.dataset.launch;const game=games[selected];
    document.querySelector('#game-player-title').textContent=game.title;document.querySelector('#game-external').href=game.url;frame.title=game.title;
    dialog.showModal();load();
  }));
  frame.addEventListener('load',()=>{if(!dialog.open)return;clearTimeout(loadTimer);status.textContent='Click the game screen to begin · × closes the player';});
  document.querySelector('#game-close').onclick=()=>dialog.close();
  const expand=document.querySelector('#game-fullscreen');
  function expanded(value){dialog.classList.toggle('game-expanded',value);expand.textContent=value?'↙':'↗';expand.setAttribute('aria-label',value?'Exit full screen game':'Full screen game');expand.setAttribute('aria-pressed',String(value));}
  dialog.addEventListener('close',()=>{clearTimeout(loadTimer);frame.src='about:blank';expanded(false);if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});});
  document.querySelector('#game-restart').onclick=load;
  expand.onclick=async()=>{
    if(dialog.classList.contains('game-expanded')){expanded(false);if(document.fullscreenElement)await document.exitFullscreen().catch(()=>{});return;}
    expanded(true);
    try{await document.documentElement.requestFullscreen();}
    catch{status.textContent='Expanded to window · ↙ restores the player';}
  };
  document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&dialog.open)expanded(false);});
})();

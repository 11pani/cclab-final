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
  dialog.addEventListener('close',()=>{clearTimeout(loadTimer);frame.src='about:blank';});
  document.querySelector('#game-restart').onclick=load;
  document.querySelector('#game-fullscreen').onclick=async()=>{try{await frame.requestFullscreen();}catch{status.textContent='Use the game’s fullscreen control, or Open on itch.io.';}};
})();

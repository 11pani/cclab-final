const bar=document.createElement('div');bar.className='wall-toolbar';
bar.innerHTML='<span>CHROMATIC FIELD / 05</span><button id="wall-palette">PALETTE / 01</button><button id="wall-audio">SOUND OFF</button><button id="wall-full">FULL SCREEN ↗</button>';
document.body.append(bar);
document.querySelector('#wall-palette').onclick=()=>{paletteMode=(paletteMode+1)%3;document.querySelector('#wall-palette').textContent='PALETTE / 0'+(paletteMode+1);};
let enabled=false;
document.querySelector('#wall-audio').onclick=()=>{enabled=!enabled;window.postMessage({type:'pani-control',muted:!enabled},location.origin);if(enabled&&!soundStarted)mousePressed();soundOn=enabled;document.querySelector('#wall-audio').textContent=enabled?'SOUND ON':'SOUND OFF';};
document.querySelector('#wall-full').onclick=async()=>{try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen();else await document.exitFullscreen();}catch{window.open(location.href,'_blank','noopener');}};
document.addEventListener('fullscreenchange',()=>{document.querySelector('#wall-full').textContent=document.fullscreenElement?'EXIT FULL SCREEN':'FULL SCREEN ↗';});
// DOM controls must not trigger the p5 canvas click interaction.
bar.addEventListener('pointerdown',e=>e.stopPropagation());bar.addEventListener('mousedown',e=>e.stopPropagation());

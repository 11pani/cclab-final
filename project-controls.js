(() => {
  const frame=document.querySelector('#project-view'),button=document.querySelector('#project-audio'),status=document.querySelector('#runtime-status');let muted=true;
  const send=()=>frame.contentWindow.postMessage({type:'pani-control',muted},location.origin);
  button.onclick=()=>{muted=!muted;button.textContent=muted?'ENABLE ARTWORK AUDIO':'MUTE ARTWORK AUDIO';button.setAttribute('aria-pressed',String(!muted));send();};
  window.addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==frame.contentWindow)return;if(e.data?.type==='pani-ready'){status.textContent='Ready. Click inside the artwork to use its original controls.';send();}if(e.data?.type==='pani-error')status.textContent='Artwork error: '+e.data.message;});
})();

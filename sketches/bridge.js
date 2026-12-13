// Host controls live here so the original coursework source stays unchanged.
(() => {
  let muted=true, paused=false, originalLoop=true, ready=false;
  const contexts=[];
  const Native=window.AudioContext||window.webkitAudioContext;
  if(Native){
    class ManagedAudio extends Native{
      constructor(...args){super(...args);contexts.push(this);if(muted)this.suspend();}
      resume(){return muted?Promise.resolve():super.resume();}
    }
    window.AudioContext=ManagedAudio;
    if(window.webkitAudioContext)window.webkitAudioContext=ManagedAudio;
  }
  window.addEventListener('message',async event=>{
    if(event.origin!==location.origin||(event.source!==parent&&event.source!==window)||event.data?.type!=='pani-control')return;
    const m=event.data;
    if(typeof m.muted==='boolean'){muted=m.muted;for(const c of contexts){try{await(muted?c.suspend():c.resume());}catch{}}}
    if(typeof m.paused==='boolean'&&ready){paused=m.paused;if(paused)window.noLoop?.();else if(originalLoop)window.loop?.();}
    if(typeof m.fps==='number'&&ready)window.frameRate?.(m.fps);
  });
  const timer=setInterval(()=>{
    if(document.querySelector('canvas')&&window.frameCount>0){
      ready=true;originalLoop=window.isLooping?.()??true;
      document.body.dataset.ready='true';
      parent.postMessage({type:'pani-ready'},location.origin);clearInterval(timer);
    }
  },100);
  window.addEventListener('error',e=>parent.postMessage({type:'pani-error',message:e.message},location.origin));
})();

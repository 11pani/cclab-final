// Public guestbook backed by Supabase REST. Visitor text is always rendered as text.
(() => {
  const section=document.querySelector('#bottle-guestbook');if(!section)return;
  const config=window.BOTTLES_CONFIG||{},water=section.querySelector('.bottle-water');
  const state=section.querySelector('.bottle-state'),launch=section.querySelector('#write-bottle');
  const compose=document.querySelector('#bottle-compose'),reader=document.querySelector('#bottle-read');
  const form=compose.querySelector('form'),submit=form.querySelector('[type=submit]');
  const connected=!!(config.url&&config.publishableKey);
  const headers={'apikey':config.publishableKey,'Content-Type':'application/json'};
  if(config.publishableKey?.startsWith('eyJ'))headers.Authorization='Bearer '+config.publishableKey;
  const endpoint=String(config.url||'').replace(/\/$/,'')+'/rest/v1/bottles';
  function message(text){state.textContent=text;}
  function render(notes){
    water.replaceChildren();
    if(!notes.length)return;
    notes.forEach((note,index)=>{
      const button=document.createElement('button');button.type='button';button.className='floating-bottle';
      button.style.cssText=`--delay:${index%7*-.6}s;--tilt:${index%2?12:-15}deg;left:${12+(index*29)%74}%;top:${30+(index*17)%40}%`;
      button.setAttribute('aria-label','Read a bottle from '+(note.name||'Anonymous'));
      button.innerHTML='<span class="bottle-glass"><span class="bottle-letter"></span></span>';
      button.onclick=()=>{reader.querySelector('.bottle-note-body').textContent=note.message;reader.querySelector('.bottle-note-author').textContent='— '+(note.name||'Anonymous');reader.showModal();};water.append(button);
    });
  }
  async function load(){
    if(!connected){let notes=[];try{notes=JSON.parse(localStorage.getItem('pani-local-bottles')||'[]');if(!Array.isArray(notes))notes=[];}catch{}render(notes.slice(-12).reverse());launch.disabled=false;launch.textContent='Leave a bottle ↗';submit.disabled=false;form.querySelector('.bottle-form-hint').textContent='Local preview: saved in this browser only, not shared with other visitors.';message('Local preview · this browser only');return;}
    message('Looking for bottles…');
    try{const response=await fetch(endpoint+'?select=id,name,message,created_at&order=created_at.desc&limit=24',{headers,signal:AbortSignal.timeout(12000)});if(!response.ok)throw Error('unavailable');render(await response.json());launch.disabled=false;message('Public notes. Leave something kind.');}
    catch{launch.disabled=true;message('The sea is offline. Please try again later.');}
  }
  launch.onclick=()=>{compose.showModal();compose.querySelector('textarea').focus();};
  document.querySelectorAll('[data-bottle-close]').forEach(button=>button.onclick=()=>button.closest('dialog').close());
  form.onsubmit=async event=>{
    event.preventDefault();
    const name=form.querySelector('[name=name]').value.trim().slice(0,40)||'Anonymous';
    const note=form.querySelector('textarea').value.trim();if(!note){form.querySelector('.bottle-form-hint').textContent='Write a note before releasing your bottle.';return;}
    if(!connected){try{let notes=[];try{notes=JSON.parse(localStorage.getItem('pani-local-bottles')||'[]');}catch{}if(!Array.isArray(notes))notes=[];notes.push({name,message:note});localStorage.setItem('pani-local-bottles',JSON.stringify(notes.slice(-12)));form.reset();compose.close();render(notes.slice(-12).reverse());section.scrollIntoView({behavior:'smooth',block:'center'});message('Your bottle is out at sea · saved in this browser.');}catch{form.querySelector('.bottle-form-hint').textContent='Site storage is blocked. Your note is still here; enable storage and try again.';}return;}
    submit.disabled=true;submit.textContent='Releasing…';
    try{const response=await fetch(endpoint,{method:'POST',headers:{...headers,Prefer:'return=minimal'},body:JSON.stringify({name,message:note}),signal:AbortSignal.timeout(12000)});if(!response.ok)throw Error('save');form.reset();compose.close();await load();message('Your bottle is out at sea.');}
    catch{form.querySelector('.bottle-form-hint').textContent='Your note was not saved. Please try again.';}
    finally{submit.disabled=false;submit.textContent='Release bottle ↗';}
  };
  load();
})();

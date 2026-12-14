(() => {
  const buttons=[...document.querySelectorAll('#films [data-video]')];
  const descriptions=window.PANI_FILM_NOTES||{};
  function note(index){const b=buttons[index];document.querySelector('#film-note-number').textContent='CH / '+String(index+1).padStart(2,'0');document.querySelector('#film-note-title').textContent=b.dataset.title;document.querySelector('#film-note-description').textContent=descriptions[b.dataset.video]||'';document.querySelector('#film-note-link').href='https://www.youtube.com/watch?v='+b.dataset.video;}
  const links=[...document.querySelectorAll('.scroll-nav a')];
  const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){links.forEach(a=>a.setAttribute('aria-current',String(a.hash==='#'+e.target.id)));}},{rootMargin:'-15% 0px -60% 0px'});
  links.forEach(a=>{const section=document.querySelector(a.hash);if(section)observer.observe(section);});
  buttons.forEach((b,i)=>b.addEventListener('click',()=>note(i)));
  document.querySelector('#next-channel').addEventListener('click',()=>{const index=buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true');note(index<0?0:index);});note(0);
})();

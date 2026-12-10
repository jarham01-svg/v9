// play live clips only while on screen; one with sound at a time
const vids=[...document.querySelectorAll('.video-grid video, .hero video')];
const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){v.play().catch(()=>{})}else{v.pause()}}),{threshold:.4});
vids.filter(v=>!v.closest('.hero')).forEach(v=>io.observe(v));
document.querySelectorAll('.sound').forEach(b=>{
  b.addEventListener('click',()=>{
    const v=b.parentElement.querySelector('video');const on=v.muted;
    vids.forEach(o=>{o.muted=true});document.querySelectorAll('.sound').forEach(x=>{x.setAttribute('aria-pressed','false');x.textContent='play with sound'});
    if(on){v.muted=false;v.currentTime=0;v.play();b.setAttribute('aria-pressed','true');b.textContent='mute'}
  });
});

"use strict";
const clips=[...document.querySelectorAll('.clips details')];
function toggleClip(clip){
 const current=clip.querySelector('video');
 if(!clip.open){
  current.pause();
  if(location.hash==='#'+clip.id)history.replaceState(null,'',location.pathname);
  return
 }
 for(const other of clips)if(other!==clip)other.open=false;
 history.replaceState(null,'','#'+clip.id);
 const rect=clip.getBoundingClientRect();
 if(rect.top<0||rect.bottom>window.innerHeight)clip.scrollIntoView({block:'start'});
 current.play().catch(()=>{}); // Native controls remain available if autoplay is disabled.
}
for(const clip of clips)clip.addEventListener('toggle',()=>toggleClip(clip));
function showLinkedClip(){
 const selected=clips.find(clip=>'#'+clip.id===location.hash);
 if(selected)selected.open=true;
}
showLinkedClip();
window.addEventListener('hashchange',showLinkedClip);

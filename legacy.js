"use strict";
// Route incoming bookmarks from earlier versions of kram.bio.
async function followBookmark(){
 let [key,part]=location.hash.slice(1).split('/');
 const params=new URLSearchParams(location.search);
 const post=params.get('post')||(key==='read'&&part);
 if(post){
  try{
   const data=await (await fetch('/content.json')).json();
   const essay=data.essays.find(p=>p.slug===post);
   const video=data.videos.find(p=>p.slug===post);
   const artifact=[...data.games,...data.projects].find(p=>new URL(p.url).pathname.split('/')[1]===post);
   const extra={'x-second-brain':data.more[0]?.url,'x-social-network-features':data.more[1]?.url,'x-tech-founder-beer-matrix':data.tweets[0]?.url};
   const direct=Object.hasOwn(extra,post)?extra[post]:null;
   location.replace(essay?.source||artifact?.url||direct||(video?'/artifacts/#'+video.slug:'/writing/'));
  }catch{location.replace('/writing/')}
  return;
 }
 if(key==='watch'&&part){location.replace('/artifacts/#'+encodeURIComponent(part));return}
 if(key==='archive')key=part||'writing';
 const category=params.get('archive');
 if((key==='writing'||!key)&&category)key=category;
 const paths={
  writing:'writing/',essays:'writing/',personal:'writing/',tweets:'tweets/',
  artifacts:'artifacts/',games:'artifacts/#games',videos:'artifacts/#videos',video:'artifacts/#videos',
  projects:'artifacts/#other',media:'artifacts/',library:'writing/',
  about:'about/',inbox:'about/',work:'about/#past'
 };
 if(Object.hasOwn(paths,key))location.replace('/'+paths[key]);
}
followBookmark();
window.addEventListener('hashchange',followBookmark);

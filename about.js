"use strict";
function previousWork(){
 if(location.hash==='#past')document.getElementById('past').open=true;
}
previousWork();
window.addEventListener('hashchange',previousWork);

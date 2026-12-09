'use strict';
const $=s=>document.querySelector(s);
const money=c=>(c<0?'−':'')+'$'+(Math.abs(c)/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const pct=v=>(v>=0?'+':'−')+Math.abs(v).toFixed(2)+'%';
const color=v=>v>=0?'up':'down';
const rate=v=>`<b class="${color(v)}">${pct(v)}</b>`;
const pad=n=>String(n).padStart(2,'0');
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const params=new URLSearchParams(location.search);
const classroom=params.get('class')==='1';
const challenge=params.get('market');
const seed=/^[0-9]{1,10}$/.test(challenge)&&+challenge<=4294967295 ? +challenge : null;
const classic=seed===null;
const key='kram.stock.history.v3.'+(seed??'classic')+(classroom?'.class':'');
const fresh=()=>({picks:[],review:false});
const rounds=Market.deck(seed);
let state=read(key),rows;
try {
  if(!Array.isArray(state.picks)||state.picks.length>10||typeof state.review!=='boolean'||(state.review&&!state.picks.length))throw Error();
  Market.ledger(rounds,state.picks);
} catch {state=fresh()}
let sound=read('kram.stock.sound')===true, audio;
function chime(notes){
  if(!sound || !window.AudioContext)return;
  try {
    audio??=new AudioContext();
    if(audio.state==='suspended')audio.resume();
    notes.forEach((freq,i)=>{
      const t=audio.currentTime+i*.084, osc=audio.createOscillator(), gain=audio.createGain();
      osc.type='square'; osc.frequency.value=freq;
      gain.gain.setValueAtTime(.001,t);gain.gain.linearRampToValueAtTime(.034,t+.008);
      gain.gain.exponentialRampToValueAtTime(.001,t+.14);
      osc.connect(gain).connect(audio.destination);osc.start(t);osc.stop(t+.15);
    });
  }catch{}
}
function speaker(){
  $('#sound').innerHTML=icon(sound?'speaker':'mute',19)+'<span>Sound '+(sound?'on':'off')+'</span>';
  $('#sound').setAttribute('aria-pressed',String(sound));
}
const clock=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',hour:'numeric',minute:'2-digit'});
function tick(){$('#clock').textContent=clock.format(new Date())+' ET'}
tick();setInterval(tick,10000);speaker();
$('#home').insertAdjacentHTML('afterbegin',icon('computer',26));
$('#title').insertAdjacentHTML('afterbegin',icon('chart',26));
$('[data-action=close]').innerHTML=icon('close',15);
const favicon=document.createElement('link');
favicon.rel='icon';favicon.href='data:image/svg+xml,'+encodeURIComponent(icon('chart',32));
document.head.append(favicon);

function spark(s){
  const b=s.trail;
  if(!b?.length)return '<span class="annual">Annual return</span>';
  const lo=Math.min(...b), hi=Math.max(...b);
  const points=b.map((v,i)=>(3+i*192/(b.length-1)).toFixed(1)+','+(40-Math.round((v-lo)/(hi-lo)*36))).join(' ');
  return `<svg class="spark ${color(s.past)}" viewBox="0 0 198 45" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id="g${s.ticker}" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".22"/><stop offset="1" stop-color="currentColor" stop-opacity=".02"/></linearGradient></defs>
    <path d="M0 12H198M0 24H198M0 36H198" stroke="#dddce3" stroke-dasharray="2 4"/>
    <polygon points="3,45 ${points} 195,45" fill="url(#g${s.ticker})"/>
    <polyline points="${points}" stroke="currentColor" stroke-width="2.2" vector-effect="non-scaling-stroke" stroke-linejoin="round" fill="none"/></svg>`;
}
function card(s){
  const tip=classic?s.tip:'$1,000 invested at the start of '+(s.year-1)+' would now be worth '+money(Market.grow(100000,s.past))+'.';
  return `<button class="stock" data-pick="${s.ticker}" aria-label="Buy ${s.label}, ${s.name}. ${s.year-1} return ${pct(s.past)}. ${tip}">
    <span class="identity">${icon(s.ticker,48)}<span><strong>${s.label}</strong><small>${s.name}</small></span></span>
    <span class="quote">${spark(s)}<span class="past">${s.year-1} ${rate(s.past)}</span></span>
    <span class="tip">${tip}</span><span class="buy face">Buy ${s.label}</span>
  </button>`;
}
function scoreboard(last){
  return `<div class="board">
    <div><span>Your portfolio</span><strong>${money(last?.you??Market.start)}</strong></div>
    <div><span>S&amp;P 500 fund</span><strong>${money(last?.index??Market.start)}</strong></div>
  </div>`;
}
function choices(i,last){
  const year=rounds[i].year;
  const note=last?`<button class="recap" data-action="history"><span>${last.year} &middot; ${last.label} ${rate(last.rate)} &nbsp; / &nbsp; S&amp;P 500 fund ${rate(last.fund)}</span>${icon('next',16)}</button>`
    :`<p class="intro">It’s <b>January 2016.</b> You have <b>$10,000</b> and <b>10 years</b>. How much can you make?</p>`;
  return `${note}<div class="label"><h2>Pick one stock for ${year}</h2></div>
    <div class="cards">${rounds[i].offers.map(card).join('')}</div>
    <div class="or">OR</div>
    <button class="hold face" data-pick="INDEX">${icon('sleep',24)}Do nothing <span>Stay in the S&amp;P 500</span></button>`;
}
const prompts=[
  'Which headline sold you? What might other investors already have known?',
  'Would you make the same pick if the company names were hidden?',
  'Can you lose money and still beat the market? Use the numbers above.',
  'If you made money, how can you tell whether switching was worth it?',
  'What information did you have in January? What did you only learn later?',
  'What would it take to convince you to stop switching stocks?',
  'After a 50% loss, what gain gets you back to even? Try starting with $100.',
  'If two people earn the same percentage, who makes more dollars? Why?',
  'Who decided which three stocks you could buy? Why might that matter?',
  'What would you change about this experiment to make it fairer?'
];
const drawPrompts=[
  'Did you chase last year’s winner, buy a stock that fell, or stick with the fund?',
  'What changes when a computer draws the choices at random?',
  'Which choice lost the least or gained the most? Did you expect that?',
  'How much did your choice gain or lose compared with holding the fund?',
  'How would you tell luck from skill after five picks?',
  'Would you choose differently if this were your college savings?',
  'If $100 falls to $50, what percentage gain gets it back to $100?',
  'How would owning all three stocks change the range of outcomes?',
  'What kinds of companies are missing from this game?',
  'Would your strategy work in another decade? How could you test it?'
];
function review(i){
  const r=rows[i],year=r.year;
  const list=[...rounds[i].offers,{ticker:'INDEX',label:'SPY',name:'S&P 500 fund',rate:r.fund}].sort((a,b)=>b.rate-a.rate);
  const diff=r.you-Market.grow(r.before,r.fund);
  const change=r.you-r.before;
  const what=`You ${change<0?'lost':'made'} <b>${money(Math.abs(change))}</b> ${r.pick==='INDEX'?'in the fund':'on '+r.label}.`+
    (diff?` With the fund, you’d have ended the year with <b>${money(Math.abs(diff))} ${diff<0?'more':'less'}</b>.`:'');
  return `<section class="review">
    <h2>${year} results</h2><p>${what}</p>
    <div class="ranking">${list.map(s=>`<div class="${s.ticker===r.pick?'chosen':''}">
      ${icon(s.ticker==='INDEX'?'bank':s.ticker,30)}
      <span><strong>${s.label}</strong> ${s.ticker===r.pick?'<em>Your pick</em>':''}<small>${s.name}</small></span>
      ${rate(s.rate)}<span>${money(Market.grow(r.before,s.rate))}</span></div>`).join('')}</div>
    <small>Each row starts with your ${money(r.before)} at the beginning of ${year}.</small>
    ${classroom?'<p class="prompt"><b>Discuss</b> &nbsp;'+(classic?prompts[i]:drawPrompts[i])+'</p>':''}
    <button class="face primary wide" data-action="next">${i===9?'See final score':'Continue to '+(year+1)} ${icon('next',18)}</button></section>`;
}
function chart(win){
  const path=k=>[Market.start,...rows.map(r=>r[k])].map((v,i)=>`${4+49*i},${114-Math.round((v-min)/(max-min)*104)}`).join(' ');
  const all=[Market.start,...rows.flatMap(r=>[r.index,r.you])], min=Math.min(...all),max=Math.max(...all);
  return `<div class="plot"><svg viewBox="0 0 498 122" preserveAspectRatio="none" role="img" aria-label="Portfolio versus index over ten years. Full values in History.">
    <path d="M4 10H494M4 45H494M4 80H494M4 114H494" stroke="#d7d6df" stroke-dasharray="3 3"/>
    <polyline points="${path('index')}" stroke="#6353c4" stroke-width="${win?7:3}" fill="none"/>
    <polyline points="${path('you')}" stroke="#08734d" stroke-width="3" fill="none"/></svg>
    <div><span>Start</span><b class="up">━ You</b><b class="purple">━ Index${win?' (same return)':''}</b><span>Year 10</span></div></div>`;
}
function stats(){
  const last=rows[9],trades=rows.filter(r=>r.pick!=='INDEX').length;
  const stop=state.picks.reduce((n,p,i)=>p==='INDEX'?n:i+1,0);
  return {last,trades,stop,win:classic?trades===0:last.you>last.index,gap:last.index-last.you};
}
function link(mode=seed,group=classroom){
  const url=new URL(location.href);
  url.search='';url.hash='';
  if(mode!==null)url.searchParams.set('market',mode);
  if(group)url.searchParams.set('class','1');
  return url.href;
}
function results(){
  const {stop,win,gap}=stats();
  const when=!stop?'You held the fund for all ten years.':stop===10?'You were still picking stocks in 2025.':`Your last stock pick was in ${2015+stop}. You held the fund ${stop===9?'in 2025':'for the final '+(10-stop)+' years'}.`;
  const verdict=classic?(win?'You won by doing nothing.':'Doing nothing beat you.'):gap===0?'You tied the market.':win?'You beat the market.':'The market beat you.';
  const explanation=classic?`<b>The trick was in the menu.</b> I looked up the results first, then offered you 30 stocks that trailed the fund in the year you could buy them. That’s <b>selection bias</b>. Doing nothing was the only way to win. In 2016, I left out Nvidia. It returned ${rate(Returns.NVDA[2016])} while the fund returned ${rate(Returns.SPY[2016])}.`:
    `<b>This time the draw ignored returns.</b> You saw three random names each year from a small list of familiar companies. That list still leaves out most stocks, including many that disappeared. One decade can’t tell you how often a strategy will win.`;
  return `<section class="results">
    <div class="verdict">${icon(win?'trophy':'sleep',48)}<div><h2>${verdict}</h2>
    <p>${when} ${gap?'You finished <b>'+money(Math.abs(gap))+(gap>0?' behind':' ahead of')+'</b> the fund.':''}</p></div></div>
    ${chart(!gap)}
    <p class="reveal">${explanation}</p>
    <details class="lab"><summary>What if I’d stopped picking earlier?</summary>
      <label for="stop" id="cut"></label>
      <input type="range" min="0" max="10" value="0" id="stop"><output id="whatif" for="stop"></output>
      <p>Even after you stop trading, earlier gains and losses change how many dollars earn the next year’s return.</p>
    </details>
    <details class="lab"><summary>Test yourself · 3 questions</summary><div id="quiz"></div></details>
    <div class="actions"><button class="face" data-action="share">${icon('share',18)}Share score</button>
      <button class="face" data-action="again">${icon('reset',18)}Replay</button></div>
    <div id="share-status" role="status"></div>
    <button class="face primary wide" data-action="rematch">${classic?'Try a random draw':'Draw new stocks'} ${icon('next',18)}</button>
    <p class="fine">${classic?'Same decade. Three random companies each year. This time you can beat the fund.':'<a href="'+link(null)+'">Return to the original game</a>'}</p>
  </section>`;
}
const questions=[
  ['Amazon gained 10.95% in 2016. The fund gained 12%. What did picking Amazon cost on $10,000?', ['Nothing. Both made money.', '$105', '$1,095'],1,'Amazon earned $1,095. The fund earned $1,200. The $105 you gave up is an opportunity cost.'],
  ['Two students hold the same fund this year. Ana starts with $8,000 and Sam with $10,000. If it gains 10%, what happens to their $2,000 gap?', ['It stays at $2,000.', 'It shrinks to $1,800.', 'It grows to $2,200.'],2,'Ana earns $800 and Sam earns $1,000. Earlier choices keep affecting later dollar gains. That’s compounding.'],
  ['Someone shows you ten winning picks. What would help you judge their skill?', ['A dated record of all their picks, including losses, compared with the same years in a fund.', 'A longer explanation of their biggest win.', 'How many people follow their tips.'],0,'Picking examples after seeing the results can make anyone look brilliant. A full record helps you spot selection bias.']
];
let q=0,correct=0,answered=false;
function quiz(){
  const el=$('#quiz');
  if(q===questions.length){
    el.innerHTML='<p><b>'+correct+' of 3 correct on the first try.</b></p><p>Explain one choice you would change and how it affected your final balance.</p><button class="face wide" data-action="retry">Try again</button>';
    return;
  }
  answered=false;
  const [prompt,options]=questions[q];
  el.innerHTML='<p><b>'+(q+1)+'/3</b> &nbsp;'+prompt+'</p>'+options.map((o,i)=>'<button class="choice" data-action="answer" data-i="'+i+'">'+o+'</button>').join('')+'<p id="feedback" role="status"></p>';
}
function answer(b){
  if(answered)return;
  answered=true;
  const yes=+b.dataset.i===questions[q][2];
  if(yes)correct++;
  document.querySelectorAll('.choice').forEach((el,i)=>{
    el.disabled=true;
    if(i===questions[q][2])el.classList.add('right');
    else if(el===b)el.classList.add('wrong');
  });
  $('#feedback').innerHTML='<b>'+(yes?'Correct.':'Take another look.')+'</b> '+questions[q][3]+'<button class="face wide" data-action="quiz-next">'+(q===2?'See quiz score':'Next question')+'</button>';
  $('#feedback button').focus({preventScroll:true});
}
function whatIf(){
  const n=+$('#stop').value;
  const alt=Market.ledger(rounds,state.picks.map((p,i)=>i<n?p:'INDEX'))[9].you;
  const diff=alt-rows[9].you;
  $('#cut').textContent=n===0?'Hold the fund from day one.':n===10?'Keep all ten of my choices.':'Keep my choices through '+(2015+n)+', then hold the fund.';
  $('#whatif').textContent=money(alt)+(diff?' · '+money(Math.abs(diff))+(diff>0?' more':' less'):' · Same finish');
}
function draw(moved=false){
  rows=Market.ledger(rounds,state.picks);save(key,state);
  const i=rows.length,last=rows[i-1],done=i===10&&!state.review,turn=i+(state.review?0:1);
  $('#year').innerHTML=`<span>${done?'FINAL':'YEAR '+pad(turn)+' / 10'}</span><span class="segments" aria-hidden="true">${rounds.map((_,j)=>'<i class="'+(j<i?'full':j===i?'now':'')+'"></i>').join('')}</span>`;
  $('#status').innerHTML='<i></i>'+(classroom?'Classroom · ':'')+(classic?'2016–2025':'Random draw')+'<span> &nbsp;·&nbsp; Historical returns</span>';
  $('#screen').innerHTML=scoreboard(last)+(done?results():state.review?review(i-1):choices(i,last));
  if(done){q=correct=0;quiz();whatIf();$('#stop').oninput=whatIf}
  if(moved){
    $('#screen').focus({preventScroll:true});
    $('#announce').textContent=(done?$('.verdict h2').textContent:state.review?last.year+' results. '+last.label+' returned '+pct(last.rate)+'.':'Pick for '+(2016+i)+'.')+' Portfolio '+money(last?.you??Market.start)+'. Fund '+money(last?.index??Market.start);
    if(window.scrollY>0)window.scrollTo(0,0);
  }
}
const dialog=$('dialog');
function modal(title,body){
  $('#dialog-title').textContent=title;$('#detail').innerHTML=body;
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
}
const ok='<button class="face primary wide" data-action="close">Got it</button>';
const anchor=(url,text)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`;
function help(){
  modal('How to play',`<p>Start in January 2016 with <b>$10,000</b>. Finish 2025 with as much money as you can.</p>
    <p><b>Buy one stock.</b> Your entire balance goes into that company for a year. You get a fresh choice every January.</p>
    <p><b>Do nothing.</b> Leave the balance in SPY, a fund that follows the S&amp;P 500. You own small pieces of hundreds of large US companies. The second balance shows what you’d have if you stayed in SPY from day one.</p>
    <p>The charts show the previous year, each on its own scale. The percentages include reinvested dividends, the cash companies pay shareholders. Your balance can go down.</p>
    <p>Press 1–3 to buy, 4 to do nothing and Enter to advance after a result. Progress saves in this browser.</p>
    ${classroom?'':'<label class="check"><input id="quick" type="checkbox" '+(read('kram.stock.quick')?'checked':'')+'> Skip yearly results and play faster</label>'}
    <button class="face wide" data-action="sources">Data and sources</button>${ok}`);
  if($('#quick'))$('#quick').onchange=e=>save('kram.stock.quick',e.target.checked);
}
function sources(){
  const used=[...new Set(rounds.flatMap(r=>r.offers.map(s=>s.ticker)).concat('NVDA'))].sort();
  modal('Data and sources',`<p>All balances are hypothetical US dollars. The game uses historical calendar-year total returns from ${anchor('https://totalrealreturns.com/n/SPY','Total Real Returns')}, including reinvested dividends. SPY is the SPDR S&amp;P 500 ETF.</p>
    <p>Each choice covers the previous year-end close through the next year-end close. Returns use two decimal places. Balances round to cents each year. The game ignores taxes, trading costs and inflation. Charts sample roughly weekly. Each chart scales independently.</p>
    <p>The original game uses handpicked choices. The random draw starts with ${Object.keys(Returns).length-1} familiar companies. It draws three each year from those with two full years of data. Both menus are limited. This is a classroom exercise.</p>
    <details><summary>Check individual returns</summary><p>FB appears as META in the source. Links include future years.</p><p>${used.map(t=>anchor('https://totalrealreturns.com/n/'+t,t)).join(' · ')}</p></details>
    ${classic?'<details><summary>News behind each pitch</summary>'+rounds.map(r=>'<p>'+r.year+' &nbsp; '+r.offers.map(s=>anchor(s.source,s.label)).join(' · ')+'</p>').join('')+'</details>':''}
    <p>Built by ${anchor('https://kram.bio/','Kram')} from ${anchor('https://x.com/nateliason/status/2130756132327108785','Nat Eliason’s game idea')}.</p>${ok}`);
}
function teacher(){
  modal('Play in class',`<p><b>10–15 minutes · One screen or one device per student</b></p>
    <p>Classroom mode pauses after each year with a discussion question. Everyone using the same link gets the same choices. No accounts or names. Each device keeps its own score.</p>
    ${classroom?'<p><b>Classroom mode is on.</b></p>':'<button class="face primary wide" data-action="class">Open classroom mode</button>'}
    <button class="face wide" data-action="copy-class">Copy classroom link</button><p id="copied" role="status"></p>
    <details><summary>Teacher guide (spoilers)</summary>
    <h3>Before you play · 2 minutes</h3>
    <p>Ask each student to predict the value of $10,000 in ten years. Explain that one stock buys a piece of one business. The fund spreads the money across hundreds. Both can lose money.</p>
    <h3>Run the decade · 6 minutes</h3>
    <p>Have everyone vote with 1, 2 or 3 fingers for a stock, or 4 for the fund. Ask one student to defend the choice before you click. Record the last year the class picked a stock.</p>
    <h3>Reveal the trick · 3 minutes</h3>
    <p>In the original game every offered stock trailed SPY. The data is real, but the menu was selected with hindsight. Ask students to explain why that matters. Show the omitted Nvidia return and move the slider on the final screen to test an earlier stopping point. Have students complete the three questions under “Test yourself.”</p>
    <h3>Test it · 4 minutes</h3>
    <p>Use the random draw. Copy that classroom link so everyone plays the same draw. Students can now beat the fund. Discuss why even this list of familiar companies is a biased sample.</p>
    <p><b>Exit ticket</b> &nbsp; How can a stock make money and still cost you money compared with the fund? Give one example from History. What evidence would you need before trusting a stock picker?</p>
    <p><a href="${link(null,true)}">Original classroom game</a></p></details>${ok}`);
}
function historyView(){
  modal('Portfolio history',rows.length?`<p>Starting balance <b>$10,000.00</b>. Select a year to compare every option.</p>
    <table><thead><tr><th>Year</th><th>Pick</th><th>You</th><th>SPY</th></tr></thead>
    <tbody>${rows.map((r,i)=>`<tr><td><button data-action="look" data-i="${i}"><u>${r.year}</u></button></td><td>${r.label}</td><td>${money(r.you)}<br>${rate(r.rate)}</td><td>${money(r.index)}<br>${rate(r.fund)}</td></tr>`).join('')}</tbody></table>${ok}`:'<p>You haven’t finished a year yet. Your picks, balances and annual returns will appear here.</p>'+ok);
}
async function copy(text,target){
  try{await navigator.clipboard.writeText(text);if($(target))$(target).textContent='Copied to clipboard.'}
  catch{modal('Copy link','<textarea readonly rows="5"></textarea>'+ok);$('textarea').value=text;$('textarea').select()}
}
async function share(){
  const {last,trades}=stats(),url=link();
  const msg=`I turned $10,000 into ${money(last.you)} from 2016 to 2025. ${trades} stock pick${trades===1?'':'s'}. Can you beat me?`;
  if(navigator.share){
    try{await navigator.share({title:'Stock Picking Game',text:msg,url});return}
    catch(e){if(e.name==='AbortError')return}
  }
  await copy(msg+'\n'+url,'#share-status');
}
let previous=-Infinity;
function pick(which){
  if(dialog.open||state.review||rows.length===10||performance.now()-previous<240)return;
  previous=performance.now();state.picks.push(which);state.review=classroom||!read('kram.stock.quick');draw(true);
  const last=rows[rows.length-1];
  chime(last.rate>=0?[440,660]:[330,247]);
  if(!state.review&&rows.length===10&&stats().win)chime([392,494,587,784,988,1175]);
}
function next(){
  if(!state.review)return;
  state.review=false;draw(true);
  if(rows.length===10)chime(stats().win?[392,494,587,784,988,1175]:[494,392,330]);
}
function reset(){
  if(dialog.open)dialog.close();
  state=fresh();draw(true);chime([392,523]);
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b)return;
  if(b.dataset.pick)return pick(b.dataset.pick);
  switch(b.dataset.action){
    case 'answer':answer(b);break;
    case 'quiz-next':q++;quiz();$('#quiz button').focus();break;
    case 'retry':q=correct=0;quiz();$('#quiz button').focus();break;
    case 'sound':sound=!sound;save('kram.stock.sound',sound);speaker();chime([523,784]);break;
    case 'help':help();break;
    case 'sources':sources();break;
    case 'classroom':teacher();break;
    case 'class':location.href=link(seed,true);break;
    case 'copy-class':copy(link(seed,true),'#copied');break;
    case 'history':historyView();break;
    case 'look':
      modal('Year in review',review(+b.dataset.i));
      $('#detail [data-action=next]').outerHTML='<button class="face wide" data-action="history">Back to history</button>';break;
    case 'close':dialog.close();break;
    case 'restart':
      if(!rows.length)return reset();
      modal('Restart game?','<p>This clears your current score and starts again with $10,000.</p><div class="actions"><button class="face" data-action="close">Keep playing</button><button class="face primary" data-action="again">Restart</button></div>');break;
    case 'again':reset();break;
    case 'next':next();break;
    case 'rematch':location.href=link(crypto.getRandomValues(new Uint32Array(1))[0]);break;
    case 'share':share();break;
  }
});
dialog.addEventListener('click',e=>{
  const r=dialog.getBoundingClientRect();
  if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close();
});
document.addEventListener('keydown',e=>{
  if(e.repeat||e.ctrlKey||e.metaKey||e.altKey||dialog.open)return;
  if(e.key==='Enter'&&state.review&&!e.target.closest('button,a,summary')){e.preventDefault();next()}
  if(/^[1-4]$/.test(e.key)){
    const b=document.querySelectorAll('[data-pick]')[+e.key-1];
    if(b)pick(b.dataset.pick);
  }
});
draw();
